import Link from "next/link";

type Props = {
  page: number;
  perPage: number;
  total: number;
  hrefFor: (page: number) => string;
};

export function Pagination({ page, perPage, total, hrefFor }: Props) {
  const last = Math.ceil(total / perPage);
  if (last <= 1) return null;

  const from = Math.max(1, Math.min(page - 2, last - 4));
  const pages = Array.from({ length: Math.min(last, from + 4) - from + 1 }, (_, index) => from + index);
  const step = "rounded-md px-3 py-1 hover:bg-card";

  return (
    <nav aria-label="쪽 번호" className="mt-8 flex flex-wrap items-center justify-center gap-1">
      {page > 1 && (
        <Link href={hrefFor(Math.min(page - 1, last))} className={step}>
          이전
        </Link>
      )}
      {pages.map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className="rounded-md bg-ink px-3 py-1 text-paper">
            {number}
          </span>
        ) : (
          <Link key={number} href={hrefFor(number)} className={step}>
            {number}
          </Link>
        ),
      )}
      {page < last && (
        <Link href={hrefFor(page + 1)} className={step}>
          다음
        </Link>
      )}
    </nav>
  );
}
