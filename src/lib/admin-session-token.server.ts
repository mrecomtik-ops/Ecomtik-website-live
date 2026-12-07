import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const SESSION_TTL_SECONDS = 8 * 60 * 60;

function signature(secret: string, payload: string): Buffer {
  return createHmac("sha256", secret).update("ecomtik-admin-v2:" + payload).digest();
}

// The token carries no customer data or password, only an expiry and random nonce.
export function issueAdminToken(secret: string, now = Date.now()): string {
  const expires = Math.floor(now / 1000) + SESSION_TTL_SECONDS;
  const payload = expires + "." + randomBytes(24).toString("base64url");
  return payload + "." + signature(secret, payload).toString("base64url");
}

export function verifyAdminToken(secret: string, token: string, now = Date.now()): boolean {
  if (token.length > 128 || !/^\d{10,12}\.[A-Za-z0-9_-]{32}\.[A-Za-z0-9_-]{43}$/.test(token)) return false;
  const parts = token.split(".");
  const [expires, nonce, signed] = parts;
  if (!expires || !nonce || !signed) return false;
  const timestamp = Number(expires);
  const current = Math.floor(now / 1000);
  if (!Number.isSafeInteger(timestamp) || timestamp <= current || timestamp > current + SESSION_TTL_SECONDS) return false;
  const actual = Buffer.from(signed, "base64url");
  const expected = signature(secret, expires + "." + nonce);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
