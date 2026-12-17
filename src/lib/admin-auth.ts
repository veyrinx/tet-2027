import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  readSessionToken,
  type AdminSession,
} from "@/lib/admin-session";
import type { AdminRole } from "@/lib/store/types";
import { adminHref } from "@/lib/admin-path";

export async function getAdminSession(): Promise<AdminSession | null> {
  await io();
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }
  return readSessionToken(token, Date.now());
}

export async function isAdminAuthenticated(): Promise<boolean> {
  await io();
  return (await getAdminSession()) !== null;
}

export async function requireAdminPage(): Promise<AdminSession> {
  await io();
  const session = await getAdminSession();
  if (!session) {
    redirect(adminHref("/login"));
  }
  return session;
}

export async function startAdminSession(
  session: { username?: string; role?: AdminRole } = {},
): Promise<void> {
  const token = await createSessionToken(Date.now(), session);
  if (!token) {
    throw new Error("Chưa cấu hình mật khẩu quản trị.");
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
}

export async function endAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
