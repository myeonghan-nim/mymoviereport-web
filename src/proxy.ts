import { NextResponse, type NextRequest } from "next/server";
import { needsLogin, PATH_HEADER, SESSION_COOKIE } from "@/lib/query";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const path = pathname + search;

  // Only page loads: a form sent after the cookie ran out goes on, and the API's 401 sends it to login.
  if (request.method === "GET" && needsLogin(pathname) && !request.cookies.has(SESSION_COOKIE)) {
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.search = new URLSearchParams({ next: path }).toString();
    return NextResponse.redirect(login);
  }

  // Set here for every page, replacing whatever the visitor sent.
  const headers = new Headers(request.headers);
  headers.set(PATH_HEADER, path);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: "/((?!_next/|icon.svg).*)" };
