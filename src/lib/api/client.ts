import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { PATH_HEADER } from "@/lib/query";
import { session } from "@/lib/session";
import type { components } from "./schema";

export type Schema<K extends keyof components["schemas"]> = components["schemas"][K];

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

type Init = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  /** False for login and signup, and for calls inside `"use cache"`, which may not read cookies. */
  auth?: boolean;
};

export async function apiFetch<T>(path: string, { method = "GET", body, auth = true }: Init = {}): Promise<T> {
  const base = process.env.API_URL;
  if (!base) throw new Error("API_URL is not set");

  const token = auth ? await session.get() : undefined;
  // An API that is down or hangs is reported like any other refusal, so a form keeps what was typed.
  const response = await fetch(base + path, {
    method,
    headers: {
      ...(body !== undefined && { "content-type": "application/json" }),
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => {
    throw new ApiError(503, "unavailable", "서버에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요");
  });

  if (response.ok) {
    return (response.status === 204 ? undefined : await response.json()) as T;
  }

  if (response.status === 401 && auth) {
    const next = encodeURIComponent((await headers()).get(PATH_HEADER) ?? "/");
    // A server component cannot delete a cookie, so a stale token is cleared by a route handler.
    redirect(token ? `/session/expired?next=${next}` : `/login?next=${next}`);
  }

  const error: Schema<"ErrorResponse">["error"] | undefined = (await response.json().catch(() => null))?.error;
  throw new ApiError(response.status, error?.code ?? "internal", error?.message ?? "요청을 처리하지 못했습니다");
}

/** For `.catch()`: a 404 from the API becomes this site's not-found screen. */
export function notFoundOn404(error: unknown): never {
  if (error instanceof ApiError && error.status === 404) notFound();
  throw error;
}
