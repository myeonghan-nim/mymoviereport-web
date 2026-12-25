import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { apiFetch, type Schema } from "./client";

export async function getRanks() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return apiFetch<Schema<"RankEntry">[]>("/users/ranks", { auth: false });
}
