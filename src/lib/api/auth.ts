import "server-only";
import { cache } from "react";
import { session } from "@/lib/session";
import { apiFetch, type Schema } from "./client";

export function login(credentials: Schema<"Credentials">) {
  return apiFetch<Schema<"TokenResponse">>("/auth/login", { method: "POST", body: credentials, auth: false });
}

export function signup(credentials: Schema<"Credentials">) {
  return apiFetch<Schema<"TokenResponse">>("/auth/signup", { method: "POST", body: credentials, auth: false });
}

/** The logged-in user, or null for a guest. One request per page however many components ask. */
export const getViewer = cache(async () => ((await session.get()) ? apiFetch<Schema<"MeResponse">>("/me") : null));
