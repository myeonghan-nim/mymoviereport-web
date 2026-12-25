import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { createPostAction } from "@/app/actions/posts";
import { EmptyState } from "@/components/empty-state";
import { PostForm } from "@/components/post-form";
import { getViewer } from "@/lib/api/auth";
import { Pagination } from "@/components/pagination";
import { Poster } from "@/components/poster";
import { PostList } from "@/components/post-list";
import { notFoundOn404 } from "@/lib/api/client";
import { getMovie, listMoviePosts } from "@/lib/api/movies";
import { releaseLabel, scoreLabel } from "@/lib/format";
import { isId, pageParam } from "@/lib/query";

type Props = PageProps<"/movies/[id]">;

async function movieOr404(params: Props["params"]) {
  const { id } = await params;
  const movie = isId(id) ? await getMovie(id) : null;
  return movie ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await movieOr404(params)).title_ko };
}

export default function MoviePage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
      <Movie params={params} />
      <section aria-labelledby="movie-posts" className="mt-12">
        <h2 id="movie-posts" className="heading mb-4">
          이 영화의 감상문
        </h2>
        <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
          <MoviePosts params={params} searchParams={searchParams} />
        </Suspense>
      </section>
      <section aria-labelledby="write-post" className="mt-12 max-w-[44rem]">
        <h2 id="write-post" className="heading mb-4">
          감상문 쓰기
        </h2>
        <Suspense>
          <WritePost params={params} />
        </Suspense>
      </section>
    </Suspense>
  );
}

async function Movie({ params }: Pick<Props, "params">) {
  const movie = await movieOr404(params);
  const facts = [
    ["장르", movie.genre.name],
    ["개봉", releaseLabel(movie.release_date)],
    ["등급", movie.certification],
    ["감독", movie.directors.map((person) => person.name).join(", ")],
    ["출연", movie.cast.map((person) => person.name).join(", ")],
  ].filter(([, value]) => value);

  return (
    <article className="grid gap-8 sm:grid-cols-[15rem_1fr]">
      <Poster src={movie.poster_url} title={movie.title_ko} className="aspect-[2/3] w-full max-w-60 rounded" />
      <div>
        <h1 className="font-display text-4xl leading-tight font-normal break-keep sm:text-5xl">{movie.title_ko}</h1>
        <p className="mt-1 text-ink-soft">{movie.title_en}</p>

        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
          <div>
            <dt className="text-sm text-ink-soft">네이버 평점</dt>
            <dd className="font-display text-3xl leading-tight">{scoreLabel(movie.score)}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">감상문 {movie.post_count}편의 평균</dt>
            <dd className="font-display text-3xl leading-tight text-stamp">
              {movie.user_score_avg == null ? "아직 없음" : movie.user_score_avg.toFixed(1)}
            </dd>
          </div>
        </dl>

        <dl className="mt-6 grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1">
          {facts.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-ink-soft">{label}</dt>
              <dd className="break-keep">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 max-w-[38rem] whitespace-pre-line">{movie.overview}</p>
      </div>
    </article>
  );
}

async function MoviePosts({ params, searchParams }: Props) {
  const [{ id }, { page }] = await Promise.all([params, searchParams]);
  if (!isId(id)) notFound();
  const posts = await listMoviePosts(id, pageParam(page)).catch(notFoundOn404);

  if (posts.total === 0) {
    return <EmptyState title="아직 감상문이 없습니다">이 영화를 봤다면 아래에서 첫 글을 남겨 보세요.</EmptyState>;
  }
  return (
    <>
      <PostList posts={posts.items} />
      <Pagination
        page={posts.page}
        perPage={posts.per_page}
        total={posts.total}
        hrefFor={(page) => `/movies/${id}?page=${page}`}
      />
    </>
  );
}

async function WritePost({ params }: Pick<Props, "params">) {
  const [movie, viewer] = await Promise.all([movieOr404(params), getViewer()]);
  if (!viewer) {
    return (
      <p>
        <Link href={`/login?next=/movies/${movie.id}`} className="underline underline-offset-4 hover:text-seat">
          로그인
        </Link>
        하면 이 영화의 감상문을 쓸 수 있습니다.
      </p>
    );
  }
  return <PostForm action={createPostAction.bind(null, movie.id)} submit="감상문 올리기" />;
}
