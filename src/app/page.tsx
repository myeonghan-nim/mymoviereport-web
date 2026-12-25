import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/empty-state";
import { MovieGrid } from "@/components/movie-grid";
import { PostList } from "@/components/post-list";
import { getHotMovies, getLatestMovies } from "@/lib/api/movies";
import { getLatestPosts } from "@/lib/api/posts";
import { getRanks } from "@/lib/api/users";

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <section className="py-6">
        <h1 className="font-display text-4xl leading-tight font-normal break-keep sm:text-5xl">
          본 영화, 잊기 전에 적어 두세요
        </h1>
        <p className="mt-3 text-lg text-ink-soft">점수를 매기고 몇 줄 남기면 표 한 장으로 남습니다.</p>
        <Link href="/movies" className="btn mt-6">
          영화 찾아보기
        </Link>
      </section>
      <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
        <Feed />
      </Suspense>
    </div>
  );
}

async function Feed() {
  // The image is built where no API runs, so the cached reads below start with the first request.
  await connection();
  const [posts, ranks, hot, latest] = await Promise.all([
    getLatestPosts(),
    getRanks(),
    getHotMovies(),
    getLatestMovies(),
  ]);

  return (
    <>
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[1fr_15rem]">
        <section aria-labelledby="latest-posts">
          <h2 id="latest-posts" className="heading mb-4">
            방금 올라온 감상문
          </h2>
          {posts.length > 0 ? (
            <div className="[&>ul]:xl:grid-cols-2">
              <PostList posts={posts} />
            </div>
          ) : (
            <EmptyState title="아직 올라온 감상문이 없습니다">영화를 골라 첫 글을 남겨 보세요.</EmptyState>
          )}
        </section>
        <section aria-labelledby="ranks">
          <h2 id="ranks" className="heading mb-4">
            많이 쓴 사람
          </h2>
          {ranks.length > 0 ? (
            <ol className="flex flex-col gap-2">
              {ranks.map((rank, index) => (
                <li key={rank.username} className="flex items-center gap-2">
                  <span className="w-5 font-display text-lg text-ink-soft">{index + 1}</span>
                  <Avatar username={rank.username} />
                  <span className="truncate">{rank.username}</span>
                  <span className="ml-auto shrink-0 text-sm text-ink-soft">{rank.post_count}편</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-ink-soft">아직 글을 쓴 사람이 없습니다.</p>
          )}
        </section>
      </div>
      <section aria-labelledby="hot-movies">
        <h2 id="hot-movies" className="heading mb-4">
          요즘 많이 쓰는 영화
        </h2>
        <MovieGrid movies={hot} />
      </section>
      <section aria-labelledby="latest-movies">
        <h2 id="latest-movies" className="heading mb-4">
          최근 개봉한 영화
        </h2>
        <MovieGrid movies={latest} />
      </section>
    </>
  );
}
