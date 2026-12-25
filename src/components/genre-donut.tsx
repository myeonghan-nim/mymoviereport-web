import type { Schema } from "@/lib/api/client";
import { arcs } from "@/lib/donut";

const COLORS = ["var(--color-seat)", "var(--color-stamp)", "#e0b93b", "#4fb596", "#8b6fd6", "var(--color-line)"];

export function GenreDonut({ stats }: { stats: Schema<"GenreStat">[] }) {
  // Five genres and "the rest": more slices than that cannot be told apart.
  const sorted = [...stats].sort((a, b) => b.count - a.count);
  const rest = sorted.slice(5).reduce((sum, stat) => sum + stat.count, 0);
  const slices = [
    ...sorted.slice(0, 5).map((stat) => ({ name: stat.genre.name, count: stat.count })),
    ...(rest > 0 ? [{ name: "그 밖", count: rest }] : []),
  ];
  const parts = arcs(slices.map((slice) => slice.count));

  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* The numbers are in the list beside it, so the drawing itself is decoration. */}
      <svg viewBox="0 0 42 42" className="size-40 -rotate-90" aria-hidden="true">
        {parts.map(({ start, end }, index) => (
          <circle
            key={slices[index].name}
            cx="21"
            cy="21"
            r="15"
            fill="none"
            strokeWidth="8"
            pathLength="1"
            stroke={COLORS[index]}
            strokeDasharray={`${end - start} 1`}
            strokeDashoffset={-start}
          />
        ))}
      </svg>
      <ul className="flex flex-col gap-1">
        {slices.map((slice, index) => (
          <li key={slice.name} className="flex items-center gap-2">
            <span className="size-3 rounded-sm" style={{ background: COLORS[index] }} />
            <span>{slice.name}</span>
            <span className="text-sm text-ink-soft">{slice.count}편</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
