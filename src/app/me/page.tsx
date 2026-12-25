import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { withdrawAction } from "@/app/actions/me";
import { ConfirmAction } from "@/components/confirm-action";
import { EmptyState } from "@/components/empty-state";
import { GenreDonut } from "@/components/genre-donut";
import { MovieGrid } from "@/components/movie-grid";
import { Pagination } from "@/components/pagination";
import { PasswordForm } from "@/components/password-form";
import { PostList } from "@/components/post-list";
import { getViewer } from "@/lib/api/auth";
import { getGenreStats, getMyPosts, getRecommendations } from "@/lib/api/me";
import { formatDate } from "@/lib/format";
import { pageParam } from "@/lib/query";

export const metadata: Metadata = { title: "내 정보" };

export default function MePage({ searchParams }: PageProps<"/me">) {
  return (
    <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
      <Me searchParams={searchParams} />
    </Suspense>
  );
}

async function Me({ searchParams }: Pick<PageProps<"/me">, "searchParams">) {
  const { page } = await searchParams;
  const [me, posts, stats, recommendations] = await Promise.all([
    getViewer(),
    getMyPosts(pageParam(page)),
    getGenreStats(),
    getRecommendations(),
  ]);

  return (
    <div className="flex flex-col gap-12">
      <header>
        <h1 className="heading text-4xl">{me?.username}</h1>
        {me && <p className="mt-1 text-ink-soft">{formatDate(me.created_at)}에 가입</p>}
      </header>

      <section aria-labelledby="my-posts">
        <h2 id="my-posts" className="heading mb-4">
          내 감상문 {posts.total}편
        </h2>
        {posts.total === 0 ? (
          <EmptyState title="아직 쓴 감상문이 없습니다">
            <Link href="/movies" className="underline underline-offset-4 hover:text-seat">
              영화를 골라
            </Link>{" "}
            첫 글을 남겨 보세요.
          </EmptyState>
        ) : (
          <>
            <PostList posts={posts.items} />
            <Pagination
              page={posts.page}
              perPage={posts.per_page}
              total={posts.total}
              hrefFor={(page) => `/me?page=${page}`}
            />
          </>
        )}
      </section>

      <section aria-labelledby="my-genres">
        <h2 id="my-genres" className="heading mb-4">
          내가 쓴 장르
        </h2>
        {stats.length > 0 ? (
          <GenreDonut stats={stats} />
        ) : (
          <p className="text-ink-soft">감상문을 쓰면 어떤 장르를 많이 봤는지 여기에 그려집니다.</p>
        )}
      </section>

      <section aria-labelledby="my-recommendations">
        <h2 id="my-recommendations" className="heading mb-4">
          볼 만한 영화
        </h2>
        {recommendations.length > 0 ? (
          <MovieGrid movies={recommendations} />
        ) : (
          <p className="text-ink-soft">감상문을 쓰면 점수를 많이 준 장르에서 아직 안 쓴 영화를 골라 드립니다.</p>
        )}
      </section>

      <section aria-labelledby="my-account">
        <h2 id="my-account" className="heading mb-4">
          계정
        </h2>
        <PasswordForm />
        <div className="mt-8 flex items-center gap-4 border-t border-line pt-4">
          <p className="text-ink-soft">탈퇴하면 내 감상문도 모두 지워집니다.</p>
          <div className="ml-auto">
            <ConfirmAction
              action={withdrawAction}
              label="탈퇴"
              warning="계정과 감상문이 모두 지워지고 되돌릴 수 없습니다."
              confirm="탈퇴하고 모두 지우기"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
