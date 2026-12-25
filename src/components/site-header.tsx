import Link from "next/link";
import { Suspense } from "react";
import { logoutAction } from "@/app/actions/auth";
import { getViewer } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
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
  // The header sits in the root layout, outside error.tsx: a failure here would replace the whole site
  // with the framework's bare error page. The page below reports the outage instead.
  const me = await getViewer().catch((error: unknown) => {
    if (error instanceof ApiError) return undefined;
    throw error;
  });
  if (me === undefined) return null;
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
