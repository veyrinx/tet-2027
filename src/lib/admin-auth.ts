import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "@/lib/admin-session";

export async function isAdminAuthenticated(): Promise<boolean> {
  await io();
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return false;
  }
  return verifySessionToken(token, Date.now());
}

export async function requireAdminPage(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}

export async function startAdminSession(): Promise<void> {
  const token = await createSessionToken();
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
