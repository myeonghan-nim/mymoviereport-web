const BASE = "http://n";

/** Where to go after login. Only a path inside this site; anything else becomes "/". */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || !URL.canParse(value, BASE)) return "/";
  // The URL parser applies the browser's own rules, so "/\evil" and "/<tab>/evil" are caught as well as "//evil".
  const url = new URL(value, BASE);
  // "/session/expired" logs out, so a login must never end there.
  return url.origin === BASE && !/^\/session(\/|$)/i.test(url.pathname) ? value : "/";
}

const MOVIE_KEYS = ["q", "genre", "min_score", "max_score", "sort", "page"];

type SearchParams = Record<string, string | string[] | undefined>;

/** Movie list conditions for the API. It answers 422 to an empty value, so those are left out. */
export function movieQuery(searchParams: SearchParams): URLSearchParams {
  const query = new URLSearchParams();
  for (const key of MOVIE_KEYS) {
    const value = [searchParams[key]].flat()[0]?.trim();
    if (value) query.set(key, value);
  }
  return query;
}

/** A page number the API will take. It answers 422 to "abc" or 0, so those become the first page. */
export function pageParam(value: string | string[] | undefined): string {
  return typeof value === "string" && /^[1-9]\d{0,8}$/.test(value) ? value : "1";
}

/** True for a plain positive number. Ids go into API paths and cache tags, so "01" and "../me" must not pass. */
export function isId(value: string): boolean {
  return /^[1-9]\d{0,14}$/.test(value);
}

/** Screens that make no sense without a login. The proxy only looks for the cookie; the API checks it. */
export function needsLogin(pathname: string): boolean {
  return /^\/me(\/|$)|^\/posts\/\d+\/edit$/.test(pathname);
}

/** Screens for visitors who are not logged in yet. */
export function guestOnly(pathname: string): boolean {
  return pathname === "/login" || pathname === "/signup";
}

export const SESSION_COOKIE = "session";

/** Header the proxy sets so that a login redirect can come back to the page being drawn. */
export const PATH_HEADER = "x-pathname";
