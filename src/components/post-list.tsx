import type { Schema } from "@/lib/api/client";
import { PostCard } from "./post-card";

export function PostList({ posts }: { posts: Schema<"PostResponse">[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {posts.map((post) => (
        <li key={post.id}>
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  );
}
