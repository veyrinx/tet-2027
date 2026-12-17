import { NextResponse, type NextRequest } from "next/server";
import { getAdminPath } from "@/lib/admin-path";
import {
  ADMIN_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/admin-session";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const adminBase = `/${getAdminPath()}`;

  if (
    adminBase !== "/admin" &&
    (pathname === "/admin" || pathname.startsWith("/admin/"))
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const isAdminArea =
    pathname === adminBase || pathname.startsWith(`${adminBase}/`);
  if (!isAdminArea) {
    return NextResponse.next();
  }

  const relative = pathname.slice(adminBase.length) || "/";
  const internalPath = relative === "/" ? "/admin" : `/admin${relative}`;
  const isLoginPage = relative === "/login";

  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = token ? await verifySessionToken(token) : false;

  if (!authenticated && !isLoginPage) {
    return NextResponse.redirect(new URL(`${adminBase}/login`, request.url));
  }

  if (authenticated && isLoginPage) {
    return NextResponse.redirect(new URL(adminBase, request.url));
  }

  if (adminBase === "/admin") {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL(`${internalPath}${search}`, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|.*\\..*).*)"],
};
