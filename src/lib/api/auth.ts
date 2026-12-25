import "server-only";
import { apiFetch, type Schema } from "./client";

export function login(credentials: Schema<"Credentials">) {
  return apiFetch<Schema<"TokenResponse">>("/auth/login", { method: "POST", body: credentials, auth: false });
}

export function signup(credentials: Schema<"Credentials">) {
  return apiFetch<Schema<"TokenResponse">>("/auth/signup", { method: "POST", body: credentials, auth: false });
}

export function getMe() {
  return apiFetch<Schema<"MeResponse">>("/me");
}
