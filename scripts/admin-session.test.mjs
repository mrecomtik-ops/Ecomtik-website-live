import assert from "node:assert/strict";
import { test } from "node:test";
import { issueAdminToken, verifyAdminToken, SESSION_TTL_SECONDS } from "../src/lib/admin-session-token.server.ts";

const secret = "test-only-session-secret-which-is-long-enough";
const now = 1796640000000;
test("valid token works until the server-side expiry", () => {
  const token = issueAdminToken(secret, now);
  assert.equal(verifyAdminToken(secret, token, now), true);
  assert.equal(verifyAdminToken(secret, token, now + SESSION_TTL_SECONDS * 1000 - 1000), true);
  assert.equal(verifyAdminToken(secret, token, now + SESSION_TTL_SECONDS * 1000), false);
});
test("invalid, tampered, and wrong-secret tokens are rejected", () => {
  const token = issueAdminToken(secret, now);
  assert.equal(verifyAdminToken(secret, "", now), false);
  assert.equal(verifyAdminToken(secret, token.replace(/^\d+/, "9999999999"), now), false);
  assert.equal(verifyAdminToken("another-long-test-only-secret", token, now), false);
  assert.equal(verifyAdminToken(secret, token + ".", now), false);
  assert.notEqual(issueAdminToken(secret, now), token);
});
