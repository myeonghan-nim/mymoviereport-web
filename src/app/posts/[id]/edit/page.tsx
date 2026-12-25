import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { updatePostAction } from "@/app/actions/posts";
import { PostForm } from "@/components/post-form";
import { getViewer } from "@/lib/api/auth";
import { notFoundOn404 } from "@/lib/api/client";
import { getPost } from "@/lib/api/posts";
import { isId } from "@/lib/query";

type Props = PageProps<"/posts/[id]/edit">;

export const metadata: Metadata = { title: "감상문 고치기" };

export default function EditPostPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-[44rem]">
      <h1 className="heading mb-6 text-4xl">감상문 고치기</h1>
      <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
        <Editor params={params} />
      </Suspense>
    </div>
  );
}

async function Editor({ params }: Pick<Props, "params">) {
  const { id } = await params;
  if (!isId(id)) notFound();
  const [post, viewer] = await Promise.all([getPost(id).catch(notFoundOn404), getViewer()]);
  // Only hides the form; the API refuses the save itself if someone else sends it.
  if (post.author.id !== viewer?.id) notFound();

  return (
    <>
      <p className="mb-4 text-ink-soft">
        <Link href={`/movies/${post.movie.id}`} className="underline underline-offset-4 hover:text-seat">
          {post.movie.title_ko}
        </Link>
        에 쓴 글
      </p>
      <PostForm
        action={updatePostAction.bind(null, post.id)}
        initial={{ title: post.title, content: post.content, score: String(post.score), published: post.published }}
        submit="고친 내용 저장"
      />
    </>
  );
}
