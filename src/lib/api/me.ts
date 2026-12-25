import "server-only";
import { apiFetch, type Schema } from "./client";

export function getMyPosts(page: string) {
  return apiFetch<Schema<"Page_PostResponse">>(`/me/posts?${new URLSearchParams({ page })}`);
}

export function getGenreStats() {
  return apiFetch<Schema<"GenreStat">[]>("/me/genre-stats");
}

export function getRecommendations() {
  return apiFetch<Schema<"MovieSummary">[]>("/me/recommendations");
}

export function changePassword(body: Schema<"ChangePasswordRequest">) {
  return apiFetch<Schema<"TokenResponse">>("/me/password", { method: "PUT", body });
}

export function deleteMe() {
  return apiFetch<void>("/me", { method: "DELETE" });
}
