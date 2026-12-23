export const ADMIN_MFA_MAX_AGE_MINUTES = 5;
// Set DESIGNATED_ADMIN_EMAIL in the hosting environment to the admin email.
// Accepts one email or a comma/semicolon separated list, and tolerates
// surrounding quotes/whitespace that dashboards sometimes add.
export function parseDesignatedAdminEmails(raw: string | undefined | null): string[] {
  if (!raw) return [];
  const emails = raw
    .split(/[,;]/)
    .map((part) => part.trim().replace(/^["']+|["']+$/g, "").trim().toLowerCase())
    .filter((part) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(part));
  return [...new Set(emails)];
}

export const DESIGNATED_ADMIN_EMAILS = parseDesignatedAdminEmails(process.env.DESIGNATED_ADMIN_EMAIL);
export const DESIGNATED_ADMIN_EMAIL = DESIGNATED_ADMIN_EMAILS[0] ?? "";

export function isDesignatedAdminEmail(email: unknown): boolean {
  return typeof email === "string" && DESIGNATED_ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

/**
 * Pick the email that proves designated-admin identity from a Clerk user's
 * addresses. The designated email may be a secondary (non-primary) address,
 * so every verified address is considered, not only the primary one.
 * Returns the matched designated email, or null.
 */
export function matchDesignatedAdminEmail(
  addresses: Array<{ emailAddress?: string | null; verification?: { status?: string | null } | null }>,
): string | null {
  for (const address of addresses) {
    const status = address?.verification?.status;
    if (status && status !== "verified") continue;
    const email = address?.emailAddress?.trim().toLowerCase() ?? "";
    if (email && DESIGNATED_ADMIN_EMAILS.includes(email)) return email;
  }
  return null;
}

export function hasRecentVerifiedSecondFactor(
  sessionClaims: unknown,
  maxAgeMinutes = ADMIN_MFA_MAX_AGE_MINUTES,
): boolean {
  if (!Number.isFinite(maxAgeMinutes) || maxAgeMinutes < 0) return false;
  if (!sessionClaims || typeof sessionClaims !== "object") return false;
  const fva = (sessionClaims as { fva?: unknown }).fva;
  if (!Array.isArray(fva) || fva.length < 2) return false;
  const firstFactorAge = fva[0];
  const secondFactorAge = fva[1];
  if (typeof firstFactorAge !== "number" || typeof secondFactorAge !== "number") return false;
  if (!Number.isFinite(firstFactorAge) || !Number.isFinite(secondFactorAge)) return false;
  if (firstFactorAge < 0 || secondFactorAge < 0) return false;
  return secondFactorAge <= maxAgeMinutes;
}

export function hasServerAuthorizedAdminAccess(
  isAdmin: boolean,
  profileEmail: unknown,
  sessionClaims: unknown,
): boolean {
  if (!isAdmin) return false;
  if (isDesignatedAdminEmail(profileEmail)) return true;
  return hasRecentVerifiedSecondFactor(sessionClaims);
}
