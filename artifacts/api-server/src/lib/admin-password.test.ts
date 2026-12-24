import assert from "node:assert/strict";
import test from "node:test";

import {
  hashAdminPassword, verifyAdminPassword, issueAdminSessionToken,
  verifyAdminSessionToken, readCookie, ADMIN_SESSION_COOKIE,
  issueAdminPasswordOnlyToken, ADMIN_PASSWORD_ONLY_SUBJECT,
} from "./admin-password";

test("scrypt hash verifies only the correct password and stores no plaintext", () => {
  const record = hashAdminPassword("correct horse battery", 1);
  assert.equal(record.algo, "scrypt");
  assert.ok(!JSON.stringify(record).includes("correct horse"));
  assert.equal(verifyAdminPassword("correct horse battery", record), true);
  assert.equal(verifyAdminPassword("wrong password", record), false);
  const second = hashAdminPassword("correct horse battery", 1);
  assert.notEqual(second.salt, record.salt);
  assert.notEqual(second.hash, record.hash);
});

test("session token is signed, bound to version, and expires after 12 hours", () => {
  const now = Date.now();
  const token = issueAdminSessionToken("user_1", "Admin@Example.com", 3, now);
  const payload = verifyAdminSessionToken(token, now + 1000);
  assert.equal(payload?.sub, "user_1");
  assert.equal(payload?.email, "admin@example.com");
  assert.equal(payload?.v, 3);
  assert.equal(verifyAdminSessionToken(token, now + 12 * 60 * 60 * 1000 + 1000), null);
  const [body, sig] = token.split(".");
  const tampered = `${Buffer.from(JSON.stringify({ sub: "user_1", email: "admin@example.com", v: 4, exp: payload!.exp })).toString("base64url")}.${sig}`;
  assert.equal(verifyAdminSessionToken(tampered, now), null);
  assert.equal(verifyAdminSessionToken(`${body}.invalid`, now), null);
  assert.equal(verifyAdminSessionToken(undefined, now), null);
});

test("cookie reader finds only the admin session cookie", () => {
  const req = { headers: { cookie: `other=1; ${ADMIN_SESSION_COOKIE}=abc.def; x=2` } } as any;
  assert.equal(readCookie(req, ADMIN_SESSION_COOKIE), "abc.def");
  assert.equal(readCookie({ headers: {} } as any, ADMIN_SESSION_COOKIE), undefined);
});

test("password-only token carries password mode and designated/synthetic identity", () => {
  process.env.CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY || "test-secret";
  const payload = verifyAdminSessionToken(issueAdminPasswordOnlyToken(7));
  assert.equal(payload?.mode, "password");
  assert.equal(payload?.sub, ADMIN_PASSWORD_ONLY_SUBJECT);
  assert.equal(payload?.v, 7);
  assert.ok(payload?.email.includes("@"));
});
