import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { ApiError, apiFetch, type Schema } from "./client";

export async function getGenres() {
  "use cache";
  cacheLife("days");
  return apiFetch<Schema<"Genre">[]>("/genres", { auth: false });
}

/** Ranked by recent posts, so it shares the `posts` tag. */
export async function getHotMovies() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return apiFetch<Schema<"MovieSummary">[]>("/movies/hot", { auth: false });
}

export async function getLatestMovies() {
  "use cache";
  cacheLife("days");
  return (await apiFetch<Schema<"Page_MovieSummary">>("/movies?sort=latest", { auth: false })).items;
}

/** `id` must have passed `isId`: it is the cache key and the tag, and it comes from the address bar. */
export async function getMovie(id: string) {
  "use cache";
  cacheLife("hours");
  // "movies" is for a withdrawal, which changes the numbers of every movie the visitor wrote about.
  cacheTag(`movie:${id}`, "movies");
  try {
    return await apiFetch<Schema<"MovieDetail">>(`/movies/${id}`, { auth: false });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// Not cached: the conditions are whatever a visitor typed, and a wrong one must come back as 422.
export function listMovies(query: URLSearchParams) {
  return apiFetch<Schema<"Page_MovieSummary">>(`/movies?${query}`);
}

// Not cached: the writer's own private posts are in the answer.
export function listMoviePosts(id: string, page: string) {
  return apiFetch<Schema<"Page_PostResponse">>(`/movies/${id}/posts?${new URLSearchParams({ page })}`);
}
