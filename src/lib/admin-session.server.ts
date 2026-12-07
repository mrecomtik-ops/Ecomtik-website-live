import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import { issueAdminToken, verifyAdminToken, SESSION_TTL_SECONDS } from "./admin-session-token.server";

function sessionSecret(): string | null {
  const secret = process.env["ADMIN_SESSION_SECRET"];
  return secret && secret.length >= 32 ? secret : null;
}

const isProduction = process.env["NODE_ENV"] === "production";
const cookieName = isProduction ? "__Host-ecomtik-admin-v2" : "ecomtik-admin-v2";
const cookieOptions = { httpOnly: true, secure: isProduction, sameSite: "lax" as const, path: "/" };

export function adminConfigured(): boolean {
  return sessionSecret() !== null;
}

export function startAdminSession(): void {
  const secret = sessionSecret();
  if (!secret) throw new Error("not_authenticated");
  setCookie(cookieName, issueAdminToken(secret), { ...cookieOptions, maxAge: SESSION_TTL_SECONDS });
}

export function endAdminSession(): void {
  deleteCookie(cookieName, cookieOptions);
}

export function isAdminAuthenticated(): boolean {
  const secret = sessionSecret();
  const token = getCookie(cookieName);
  return Boolean(secret && token && verifyAdminToken(secret, token));
}

export async function requireAdmin(): Promise<void> {
  if (!isAdminAuthenticated()) throw new Error("not_authenticated");
}
