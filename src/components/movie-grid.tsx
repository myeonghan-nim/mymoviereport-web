import type { Schema } from "@/lib/api/client";
import { MovieCard } from "./movie-card";

export function MovieGrid({ movies }: { movies: Schema<"MovieSummary">[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
