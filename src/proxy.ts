import { NextResponse, type NextRequest } from "next/server";
import { needsLogin, PATH_HEADER, SESSION_COOKIE } from "@/lib/query";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const path = pathname + search;

  if (needsLogin(pathname) && !request.cookies.has(SESSION_COOKIE)) {
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.search = new URLSearchParams({ next: path }).toString();
    return NextResponse.redirect(login);
  }

  // Overwritten on every request, so a visitor cannot send their own.
  const headers = new Headers(request.headers);
  headers.set(PATH_HEADER, path);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: "/((?!_next/|icon.svg).*)" };
