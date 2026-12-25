import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { apiFetch, type Schema } from "./client";

export async function getLatestPosts() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return (await apiFetch<Schema<"Page_PostResponse">>("/posts?per_page=12", { auth: false })).items;
}

export function getPost(id: string) {
  return apiFetch<Schema<"PostResponse">>(`/posts/${id}`);
}
