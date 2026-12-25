import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signupAction } from "@/app/actions/auth";
import { CredentialsForm } from "@/components/credentials-form";
import { safeNext } from "@/lib/query";

export const metadata: Metadata = { title: "가입" };

export default function Page({ searchParams }: PageProps<"/signup">) {
  return (
    <div className="mx-auto max-w-sm py-8">
      <h1 className="heading mb-6 text-4xl">가입</h1>
      <Suspense>
        <Entry searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Entry({ searchParams }: Pick<PageProps<"/signup">, "searchParams">) {
  const next = safeNext((await searchParams).next);
  return (
    <>
      <CredentialsForm action={signupAction} next={next} submit="가입" isNew />
      <p className="mt-6 text-ink-soft">
        이미 가입했다면 <Link href={`/login?next=${encodeURIComponent(next)}`} className="underline underline-offset-4 hover:text-seat">로그인하기</Link>
      </p>
    </>
  );
}
