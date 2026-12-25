const KOREAN_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" });

/** "2019.12.18", on the Korean calendar. */
export function formatDate(iso: string): string {
  return KOREAN_DAY.format(new Date(iso)).replaceAll("-", ".");
}

export function releaseLabel(date: string | null | undefined): string {
  return date ? formatDate(date) : "개봉일 미정";
}

/** The API sends 0 for a movie nobody rated. */
export function scoreLabel(score: number): string {
  return score === 0 ? "평점 없음" : score.toFixed(1);
}
