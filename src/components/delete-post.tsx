"use client";

import { useActionState } from "react";
import type { PostState } from "@/app/actions/posts";

export function DeletePost({ action }: { action: () => Promise<PostState> }) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <details className="relative">
      <summary className="btn-quiet cursor-pointer list-none py-1 text-stamp">지우기</summary>
      <form
        action={formAction}
        className="absolute right-0 z-10 mt-2 w-64 rounded-md border border-line bg-card p-4 whitespace-normal"
      >
        <p>지운 감상문은 되돌릴 수 없습니다.</p>
        {state.message && (
          <p role="alert" className="mt-2 text-stamp">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn mt-3 w-full bg-stamp hover:bg-ink">
          감상문 지우기
        </button>
      </form>
    </details>
  );
}
