import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import { MovieGrid } from "@/components/movie-grid";
import { Pagination } from "@/components/pagination";
import { ApiError } from "@/lib/api/client";
import { getGenres, listMovies } from "@/lib/api/movies";
import { movieQuery } from "@/lib/query";

export const metadata: Metadata = { title: "영화" };

export default function MoviesPage({ searchParams }: PageProps<"/movies">) {
  return (
    <>
      <h1 className="heading mb-6 text-4xl">영화</h1>
      <Suspense fallback={<p className="text-ink-soft">불러오는 중입니다.</p>}>
        <Movies searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Movies({ searchParams }: Pick<PageProps<"/movies">, "searchParams">) {
  const query = movieQuery(await searchParams);
  const [genres, result] = await Promise.all([
    getGenres(),
    listMovies(query).catch((error: unknown) => {
      if (error instanceof ApiError && error.status === 422) return null;
      throw error;
    }),
  ]);
  const reset = (
    <Link href="/movies" className="underline underline-offset-4 hover:text-seat">
      조건 지우기
    </Link>
  );

  return (
    <>
      <Form action="/movies" className="mb-8 grid grid-cols-2 items-end gap-3 sm:grid-cols-[1fr_9rem_6rem_6rem_10rem_auto]">
        <label className="col-span-2 sm:col-span-1">
          <span className="text-sm text-ink-soft">제목</span>
          <input name="q" defaultValue={query.get("q") ?? ""} placeholder="한글이나 영문 제목" className="field" />
        </label>
        <label>
          <span className="text-sm text-ink-soft">장르</span>
          <select name="genre" defaultValue={query.get("genre") ?? ""} className="field">
            <option value="">전체</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="text-sm text-ink-soft">최저 평점</span>
          <input
            name="min_score"
            type="number"
            min="0"
            max="10"
            step="0.1"
            defaultValue={query.get("min_score") ?? ""}
            className="field"
          />
        </label>
        <label>
          <span className="text-sm text-ink-soft">최고 평점</span>
          <input
            name="max_score"
            type="number"
            min="0"
            max="10"
            step="0.1"
            defaultValue={query.get("max_score") ?? ""}
            className="field"
          />
        </label>
        <label>
          <span className="text-sm text-ink-soft">정렬</span>
          <select name="sort" defaultValue={query.get("sort") ?? ""} className="field">
            <option value="">개봉 늦은 순</option>
            <option value="score">평점 높은 순</option>
          </select>
        </label>
        <button type="submit" className="btn col-span-2 sm:col-span-1">
          찾기
        </button>
      </Form>

      {result === null ? (
        <EmptyState title="조건을 확인해 주세요">
          평점은 0에서 10 사이여야 하고, 최저 평점이 최고 평점보다 클 수 없습니다. {reset}
        </EmptyState>
      ) : result.items.length === 0 ? (
        <EmptyState title="조건에 맞는 영화가 없습니다">{reset}</EmptyState>
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-soft">{result.total}편</p>
          <MovieGrid movies={result.items} />
          <Pagination
            page={result.page}
            perPage={result.per_page}
            total={result.total}
            hrefFor={(page) => `/movies?${new URLSearchParams({ ...Object.fromEntries(query), page: String(page) })}`}
          />
        </>
      )}
    </>
  );
}
