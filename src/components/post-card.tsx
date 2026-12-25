import Link from "next/link";
import type { Schema } from "@/lib/api/client";
import { formatDate } from "@/lib/format";
import { Avatar } from "./avatar";
import { Poster } from "./poster";

/** The stub's color tells the score band before the number is read. */
export function stubTint(score: number): string {
  return score >= 8 ? "bg-stub-pink" : score >= 5 ? "bg-stub-yellow" : "bg-stub-mint";
}

export function PostCard({ post }: { post: Schema<"PostResponse"> }) {
  return (
    <Link href={`/posts/${post.id}`} className="ticket group flex h-full rounded-md border border-line bg-card">
      <div className="flex min-w-0 flex-1 gap-3 p-3">
        <Poster
          small
          src={post.movie.poster_thumb_url}
          title={post.movie.title_ko}
          className="aspect-[2/3] w-14 shrink-0 self-start rounded-sm"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-sm leading-tight text-ink-soft">{post.movie.title_ko}</p>
          <h3 className="line-clamp-2 font-display text-xl leading-tight font-normal break-keep group-hover:text-seat">
            {post.title}
          </h3>
          <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-sm leading-tight text-ink-soft">
            <Avatar username={post.author.username} />
            <span className="truncate">{post.author.username}</span>
            <time dateTime={post.created_at} className="shrink-0">
              {formatDate(post.created_at)}
            </time>
            {!post.published && <span className="shrink-0 rounded-sm border border-line px-1 text-xs">비공개</span>}
          </p>
        </div>
      </div>
      <div
        className={`flex w-[5.5rem] shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-line ${stubTint(post.score)}`}
      >
        <span className="font-display text-4xl leading-none text-stamp">{post.score}</span>
        <span className="mt-1 text-xs leading-none">10점 만점</span>
      </div>
    </Link>
  );
}
