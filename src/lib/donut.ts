/** Each count as a stretch of the circle, from 0 to 1. Empty when there is nothing to draw. */
export function arcs(counts: number[]): { start: number; end: number }[] {
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (total === 0) return [];
  let seen = 0;
  return counts.map((count) => ({ start: seen / total, end: (seen += count) / total }));
}
