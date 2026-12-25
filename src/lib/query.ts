const BASE = "http://n";

/** Where to go after login. Only a path inside this site; anything else becomes "/". */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";
  // The URL parser applies the browser's own rules, so "/\evil" and "/<tab>/evil" are caught as well as "//evil".
  return URL.canParse(value, BASE) && new URL(value, BASE).origin === BASE ? value : "/";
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

/** Screens that make no sense without a login. The proxy only looks for the cookie; the API checks it. */
export function needsLogin(pathname: string): boolean {
  return /^\/me(\/|$)|^\/posts\/\d+\/edit$/.test(pathname);
}

export const SESSION_COOKIE = "session";

/** Header the proxy sets so that a login redirect can come back to the page being drawn. */
export const PATH_HEADER = "x-pathname";
