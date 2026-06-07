import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

const ADMIN_ROOT = "/admin";
const LOGIN_PATH = "/admin/login";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isAdminRoute =
    pathname.startsWith(ADMIN_ROOT) && !pathname.startsWith(LOGIN_PATH);
  const isLoginRoute = pathname.startsWith(LOGIN_PATH);

  const token = req.cookies.get("session")?.value;
  const session = await decrypt(token);
  const isAuthenticated = Boolean(session?.adminId);

  if (isAdminRoute && !isAuthenticated) {
    const url = req.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    return NextResponse.redirect(url);
  }

  if (isLoginRoute && isAuthenticated) {
    const url = req.nextUrl.clone();
    url.pathname = ADMIN_ROOT;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|public|.*\\.(?:png|jpg|jpeg|svg|gif|ico|webp|woff|woff2)$).*)",
  ],
};
