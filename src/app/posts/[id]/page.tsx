import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Avatar } from "@/components/avatar";
import { stubTint } from "@/components/post-card";
import { ConfirmAction } from "@/components/confirm-action";
import { Poster } from "@/components/poster";
import { deletePostAction } from "@/app/actions/posts";
import { getViewer } from "@/lib/api/auth";
import { notFoundOn404 } from "@/lib/api/client";
import { getPost } from "@/lib/api/posts";
import { formatDate } from "@/lib/format";
import { isId } from "@/lib/query";

type Props = PageProps<"/posts/[id]">;

export const metadata: Metadata = { title: "감상문" };

export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: Pick<Props, "params">) {
  const { id } = await params;
  if (!isId(id)) notFound();
  const [post, viewer] = await Promise.all([getPost(id).catch(notFoundOn404), getViewer()]);

  return (
    <article className="mx-auto max-w-[44rem]">
      <header className="ticket flex rounded-md border border-line bg-card">
        <div className="flex min-w-0 flex-1 gap-4 p-4">
          <Poster
            small
            src={post.movie.poster_thumb_url}
            title={post.movie.title_ko}
            className="aspect-[2/3] w-20 shrink-0 self-start rounded-sm"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Link href={`/movies/${post.movie.id}`} className="self-start text-ink-soft underline-offset-4 hover:underline">
              {post.movie.title_ko}
            </Link>
            <h1 className="font-display text-3xl leading-tight font-normal break-keep">{post.title}</h1>
            <p className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-sm text-ink-soft">
              <Avatar username={post.author.username} />
              <span>{post.author.username}</span>
              <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
              {post.updated_at !== post.created_at && <span>({formatDate(post.updated_at)} 고침)</span>}
              {!post.published && <span className="rounded-sm border border-line px-1 text-xs">비공개</span>}
            </p>
          </div>
        </div>
        <div
          className={`flex w-[5.5rem] shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-line ${stubTint(post.score)}`}
        >
          <span className="font-display text-5xl leading-none text-stamp">{post.score}</span>
          <span className="mt-1 text-xs leading-none">10점 만점</span>
        </div>
      </header>

      <p className="mt-8 text-lg break-words whitespace-pre-wrap">{post.content}</p>

      {post.hashtags.length > 0 && (
        <ul aria-label="해시태그" className="mt-8 flex flex-wrap gap-2 text-sm">
          {post.hashtags.map((tag) => (
            <li key={tag} className="rounded-full border border-line bg-card px-3 py-0.5">
              #{tag}
            </li>
          ))}
        </ul>
      )}

      {viewer?.id === post.author.id && (
        <div className="mt-8 flex justify-end gap-2 border-t border-line pt-4">
          <Link href={`/posts/${post.id}/edit`} className="btn-quiet py-1">
            고치기
          </Link>
          <ConfirmAction
            action={deletePostAction.bind(null, post.id)}
            label="지우기"
            warning="지운 감상문은 되돌릴 수 없습니다."
            confirm="감상문 지우기"
          />
        </div>
      )}

    </article>
  );
}
