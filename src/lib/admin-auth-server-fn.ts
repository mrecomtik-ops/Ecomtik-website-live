import { createServerFn } from "@tanstack/react-start";
import { createHash, timingSafeEqual } from "node:crypto";
import { adminConfigured, startAdminSession, endAdminSession, isAdminAuthenticated } from "./admin-session.server";
import { takeRequestSlot } from "./request-throttle.server";

export const adminLogin = createServerFn({ method: "POST" })
  .validator((data: { password: string }) => data)
  .handler(async ({ data }): Promise<{ ok: boolean; reason?: string }> => {
    if (!takeRequestSlot("admin-login", 8, 15 * 60 * 1000)) {
      return { ok: false, reason: "rate_limited" };
    }
    const adminPassword = process.env["ADMIN_PASSWORD"];
    if (!adminPassword || !adminConfigured()) {
      console.error("[admin] login not configured");
      return { ok: false, reason: "not_configured" };
    }
    if (!data || typeof data.password !== "string" || data.password.length > 1024) {
      return { ok: false, reason: "invalid_password" };
    }
    const digest = (value: string) => createHash("sha256").update(value).digest();
    if (!timingSafeEqual(digest(data.password), digest(adminPassword))) {
      return { ok: false, reason: "invalid_password" };
    }
    startAdminSession();
    return { ok: true };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  endAdminSession();
  return { ok: true };
});

export const checkAdminSession = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ authenticated: boolean }> => {
    return { authenticated: isAdminAuthenticated() };
  }
);
