import Link from "next/link";
import { Suspense } from "react";
import { logoutAction } from "@/app/actions/auth";
import { getViewer } from "@/lib/api/auth";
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
        <div className="ml-auto flex min-w-0 items-center gap-3 sm:gap-4">
          <Suspense>
            <Account />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

async function Account() {
  const me = await getViewer();
  if (!me) {
    return (
      <>
        <Link href="/login" className="hover:text-seat">
          로그인
        </Link>
        <Link href="/signup" className="btn py-1">
          가입
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href="/me" className="truncate hover:text-seat">
        {me.username}
      </Link>
      <form action={logoutAction}>
        <button type="submit" className="btn-quiet py-1">
          로그아웃
        </button>
      </form>
    </>
  );
}
