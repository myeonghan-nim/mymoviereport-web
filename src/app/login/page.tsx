import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { loginAction } from "@/app/actions/auth";
import { CredentialsForm } from "@/components/credentials-form";
import { safeNext } from "@/lib/query";

export const metadata: Metadata = { title: "로그인" };

export default function Page({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto max-w-sm py-8">
      <h1 className="heading mb-6 text-4xl">로그인</h1>
      <Suspense>
        <Entry searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Entry({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const next = safeNext((await searchParams).next);
  return (
    <>
      <CredentialsForm action={loginAction} next={next} submit="로그인" />
      <p className="mt-6 text-ink-soft">
        처음이라면 <Link href={`/signup?next=${encodeURIComponent(next)}`} className="underline underline-offset-4 hover:text-seat">가입하기</Link>
      </p>
    </>
  );
}
