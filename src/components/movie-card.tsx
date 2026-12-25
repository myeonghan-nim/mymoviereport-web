import Link from "next/link";
import type { Schema } from "@/lib/api/client";
import { scoreLabel } from "@/lib/format";
import { Poster } from "./poster";

export function MovieCard({ movie }: { movie: Schema<"MovieSummary"> }) {
  return (
    <Link href={`/movies/${movie.id}`} className="group block">
      <Poster src={movie.poster_thumb_url} title={movie.title_ko} className="aspect-[2/3] w-full rounded" />
      <h3 className="mt-2 leading-snug font-medium break-keep group-hover:text-seat">{movie.title_ko}</h3>
      <p className="flex justify-between gap-2 text-sm text-ink-soft">
        <span className="truncate">{movie.genre.name}</span>
        <span className="shrink-0">
          {movie.score > 0 && <span className="sr-only">평점 </span>}
          {scoreLabel(movie.score)}
        </span>
      </p>
    </Link>
  );
}
