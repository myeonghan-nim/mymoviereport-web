import Link from "next/link";
import { Logo } from "./logo";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-card">
      <div className="shell flex h-14 items-center gap-4 whitespace-nowrap sm:gap-6">
        <Link href="/" aria-label="mymoviereport 홈">
          <Logo />
        </Link>
        <nav aria-label="주 메뉴">
          <Link href="/movies" className="hover:text-seat">
            영화
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <Link href="/login" className="hover:text-seat">
            로그인
          </Link>
          <Link href="/signup" className="btn py-1">
            가입
          </Link>
        </div>
      </div>
    </header>
  );
}
