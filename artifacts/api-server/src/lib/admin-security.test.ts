import test from "node:test";
import assert from "node:assert/strict";
import { parseDesignatedAdminEmails } from "./admin-security";

test("parses designated admin emails robustly", () => {
  assert.deepEqual(parseDesignatedAdminEmails(" Admin@Example.com "), ["admin@example.com"]);
  assert.deepEqual(parseDesignatedAdminEmails('"admin@example.com"'), ["admin@example.com"]);
  assert.deepEqual(parseDesignatedAdminEmails("'admin@example.com'\r\n"), ["admin@example.com"]);
  assert.deepEqual(
    parseDesignatedAdminEmails("one@example.com, two@example.com;one@example.com"),
    ["one@example.com", "two@example.com"],
  );
  assert.deepEqual(parseDesignatedAdminEmails(""), []);
  assert.deepEqual(parseDesignatedAdminEmails(undefined), []);
  assert.deepEqual(parseDesignatedAdminEmails("not-an-email"), []);
});
