"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/app/actions/me";

export function PasswordForm() {
  const [state, formAction, pending] = useActionState(changePasswordAction, {});

  return (
    <form action={formAction} className="flex max-w-sm flex-col gap-4">
      {state.message && (
        <p
          role={state.done ? "status" : "alert"}
          className={`rounded-md border px-3 py-2 ${state.done ? "border-line" : "border-stamp text-stamp"}`}
        >
          {state.message}
        </p>
      )}
      <label>
        <span className="text-sm text-ink-soft">지금 비밀번호</span>
        <input name="current_password" type="password" required autoComplete="current-password" className="field" />
      </label>
      <label>
        <span className="text-sm text-ink-soft">새 비밀번호</span>
        <input name="new_password" type="password" required autoComplete="new-password" className="field" />
        <span className="text-sm text-ink-soft">8자 이상</span>
      </label>
      <button type="submit" disabled={pending} className="btn self-start">
        비밀번호 바꾸기
      </button>
    </form>
  );
}
