import crypto from "node:crypto";
import type { Request, Response } from "express";
import { eq, ilike } from "drizzle-orm";
import { db } from "@workspace/db";
import * as schema from "@workspace/db/schema";
import { DESIGNATED_ADMIN_EMAILS, isDesignatedAdminEmail } from "./admin-security";

/**
 * Extra password lock for the Super Admin / Company Panel.
 *
 * The password itself is never stored or logged. Only a salted scrypt hash
 * lives in admin_settings (key = ADMIN_PASSWORD_KEY). A successful unlock
 * sets a signed, httpOnly cookie bound to the admin account and to the
 * current password version, so changing the password invalidates every
 * earlier unlock session.
 */
export const ADMIN_PASSWORD_KEY = "admin_panel_password";
export const ADMIN_SESSION_COOKIE = "cmc_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours
export const ADMIN_PASSWORD_MIN_LENGTH = 8;
export const ADMIN_MAX_FAILED_ATTEMPTS = 5;
export const ADMIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 } as const;

export interface AdminPasswordRecord {
  algo: "scrypt";
  version: number;
  salt: string;
  hash: string;
  N: number;
  r: number;
  p: number;
  keylen: number;
  failedAttempts: number;
  lockedUntil: number | null;
  updatedAt: string;
}

export function hashAdminPassword(password: string, version: number): AdminPasswordRecord {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, SCRYPT.keylen, {
    N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p,
  });
  return {
    algo: "scrypt",
    version,
    salt: salt.toString("base64"),
    hash: hash.toString("base64"),
    N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p, keylen: SCRYPT.keylen,
    failedAttempts: 0,
    lockedUntil: null,
    updatedAt: new Date().toISOString(),
  };
}

export function verifyAdminPassword(password: string, record: AdminPasswordRecord): boolean {
  try {
    const expected = Buffer.from(record.hash, "base64");
    const actual = crypto.scryptSync(password, Buffer.from(record.salt, "base64"), record.keylen, {
      N: record.N, r: record.r, p: record.p,
    });
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

function sessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.CLERK_SECRET_KEY || "";
}

export const ADMIN_PASSWORD_ONLY_SUBJECT = "admin-password";
export const ADMIN_PASSWORD_ONLY_EMAIL = "admin@coinmarket-cap.local";

export interface AdminSessionPayload {
  sub: string;
  email: string;
  v: number;
  exp: number;
  /** "password" = unlocked with only the admin password (no Clerk/email). */
  mode?: "password" | "clerk";
}

export function issueAdminSessionToken(sub: string, email: string, version: number, now = Date.now(), mode: "password" | "clerk" = "clerk"): string {
  const payload: AdminSessionPayload = {
    sub, email: email.trim().toLowerCase(), v: version, mode,
    exp: Math.floor(now / 1000) + ADMIN_SESSION_TTL_SECONDS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", sessionSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined, now = Date.now()): AdminSessionPayload | null {
  if (!token || !sessionSecret()) return null;
  const [body, sig, extra] = token.split(".");
  if (!body || !sig || extra) return null;
  const expected = crypto.createHmac("sha256", sessionSecret()).update(body).digest();
  let given: Buffer;
  try { given = Buffer.from(sig, "base64url"); } catch { return null; }
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as AdminSessionPayload;
    if (!payload.sub || !payload.email || typeof payload.v !== "number") return null;
    if (payload.exp <= Math.floor(now / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function readCookie(req: Request, name: string): string | undefined {
  const header = req.headers.cookie;
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) {
      try { return decodeURIComponent(part.slice(idx + 1).trim()); } catch { return undefined; }
    }
  }
  return undefined;
}

export function setAdminSessionCookie(res: Response, token: string) {
  const secure = process.env.NODE_ENV === "production";
  res.setHeader("Set-Cookie",
    `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=${ADMIN_SESSION_TTL_SECONDS}${secure ? "; Secure" : ""}`);
}

export function clearAdminSessionCookie(res: Response) {
  const secure = process.env.NODE_ENV === "production";
  res.setHeader("Set-Cookie",
    `${ADMIN_SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0${secure ? "; Secure" : ""}`);
}

function parseRecord(value: unknown): AdminPasswordRecord | null {
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (!parsed || typeof parsed !== "object") return null;
    const r = parsed as Partial<AdminPasswordRecord>;
    if (r.algo !== "scrypt" || !r.salt || !r.hash || typeof r.version !== "number") return null;
    return {
      algo: "scrypt", version: r.version, salt: r.salt, hash: r.hash,
      N: r.N ?? SCRYPT.N, r: r.r ?? SCRYPT.r, p: r.p ?? SCRYPT.p, keylen: r.keylen ?? SCRYPT.keylen,
      failedAttempts: r.failedAttempts ?? 0,
      lockedUntil: r.lockedUntil ?? null,
      updatedAt: r.updatedAt ?? "",
    };
  } catch {
    return null;
  }
}

export async function loadAdminPasswordRecord(): Promise<{ rowId: string; record: AdminPasswordRecord } | null> {
  const rows = await db.select().from(schema.adminSettings)
    .where(eq(schema.adminSettings.key, ADMIN_PASSWORD_KEY)).limit(1);
  const row = rows[0] as any;
  if (!row) return null;
  const record = parseRecord(row.value);
  return record ? { rowId: row.id, record } : null;
}

export async function saveAdminPasswordRecord(rowId: string | null, record: AdminPasswordRecord): Promise<void> {
  const value = JSON.stringify(record);
  if (rowId) {
    await db.update(schema.adminSettings)
      .set({ value, updatedAt: new Date() } as any)
      .where(eq(schema.adminSettings.id, rowId));
  } else {
    await db.insert(schema.adminSettings).values({
      id: crypto.randomUUID(), key: ADMIN_PASSWORD_KEY, value,
    } as any);
  }
}

export type AdminPasswordGate =
  | { ok: true }
  | { ok: false; status: number; error: string; code: string };

/**
 * Backend gate used by every admin API. The actor must already be an
 * authorized admin (Clerk + designated email / MFA checks run first).
 */
export async function checkAdminPasswordSession(
  req: Request,
  actor: { userId: string | null; clerkUserId?: string | null; profileEmail: string | null },
): Promise<AdminPasswordGate> {
  const loaded = await loadAdminPasswordRecord();
  if (!loaded) {
    return {
      ok: false, status: 403,
      error: "Set an admin panel password to unlock company access.",
      code: "ADMIN_PASSWORD_SETUP_REQUIRED",
    };
  }
  const payload = verifyAdminSessionToken(readCookie(req, ADMIN_SESSION_COOKIE));
  if (payload?.mode === "password" && payload.v === loaded.record.version &&
      (isDesignatedAdminEmail(payload.email) ||
       (payload.sub === ADMIN_PASSWORD_ONLY_SUBJECT && payload.email === ADMIN_PASSWORD_ONLY_EMAIL))) {
    return { ok: true };
  }
  const email = (actor.profileEmail ?? "").trim().toLowerCase();
  const subjects = new Set([actor.userId, actor.clerkUserId].filter(Boolean));
  if (!payload || payload.v !== loaded.record.version || payload.email !== email || !subjects.has(payload.sub)) {
    return {
      ok: false, status: 403,
      error: "Enter the admin panel password to unlock company access.",
      code: "ADMIN_PASSWORD_REQUIRED",
    };
  }
  return { ok: true };
}

export interface AdminPasswordIdentity {
  userId: string;
  clerkUserId: null;
  isAdmin: true;
  profileEmail: string;
  profileStatus: "ACTIVE";
  claims: null;
  databaseUnavailable: false;
  passwordOnly: true;
}

/** Identity for a password-only unlock: designated Super Admin, no Clerk. */
export function adminPasswordOnlyIdentityTarget(): { sub: string; email: string } {
  return {
    sub: ADMIN_PASSWORD_ONLY_SUBJECT,
    email: DESIGNATED_ADMIN_EMAILS[0] ?? ADMIN_PASSWORD_ONLY_EMAIL,
  };
}

export function issueAdminPasswordOnlyToken(version: number): string {
  const target = adminPasswordOnlyIdentityTarget();
  return issueAdminSessionToken(target.sub, target.email, version, Date.now(), "password");
}

/**
 * Resolve a valid password-only session cookie to the designated Super
 * Admin identity (real profile id when that profile exists). Returns null
 * when there is no valid, current-version password session.
 */
export async function resolveAdminPasswordIdentity(req: Request): Promise<AdminPasswordIdentity | null> {
  const payload = verifyAdminSessionToken(readCookie(req, ADMIN_SESSION_COOKIE));
  if (!payload || payload.mode !== "password") return null;
  const designated = isDesignatedAdminEmail(payload.email);
  const synthetic = payload.sub === ADMIN_PASSWORD_ONLY_SUBJECT && payload.email === ADMIN_PASSWORD_ONLY_EMAIL;
  if (!designated && !synthetic) return null;
  const loaded = await loadAdminPasswordRecord();
  if (!loaded || payload.v !== loaded.record.version) return null;
  let userId = ADMIN_PASSWORD_ONLY_SUBJECT;
  if (designated) {
    const rows = await db.select().from(schema.profiles)
      .where(ilike(schema.profiles.email, payload.email)).limit(1);
    const profile = rows[0] as any;
    if (profile?.id) userId = profile.id;
  }
  return {
    userId, clerkUserId: null, isAdmin: true,
    profileEmail: payload.email, profileStatus: "ACTIVE",
    claims: null, databaseUnavailable: false, passwordOnly: true,
  };
}
