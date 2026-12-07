import { getSession } from "@tanstack/react-start/server";

export type AdminSessionData = { authenticated?: boolean };

export function adminSessionConfig() {
  const password = process.env["ADMIN_SESSION_SECRET"];
  if (!password || password.length < 32) return null;
  return {
    password,
    name: "admin",
    maxAge: 60 * 60 * 8,
    cookie: { httpOnly: true, secure: process.env["NODE_ENV"] === "production", sameSite: "lax" as const, path: "/" },
  };
}

export async function requireAdmin(): Promise<void> {
  const config = adminSessionConfig();
  if (!config) throw new Error("not_authenticated");
  const session = await getSession<AdminSessionData>(config);
  if (session.data.authenticated !== true) throw new Error("not_authenticated");
}
