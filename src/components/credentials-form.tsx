"use client";

import { useActionState } from "react";
import type { CredentialsState } from "@/app/actions/auth";

type Props = {
  action: (state: CredentialsState, formData: FormData) => Promise<CredentialsState>;
  next: string;
  submit: string;
  /** Signup tells the rules up front and asks the browser to offer a new password. */
  isNew?: boolean;
};

export function CredentialsForm({ action, next, submit, isNew = false }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      {state.message && (
        <p role="alert" className="rounded-md border border-stamp px-3 py-2 text-stamp">
          {state.message}
        </p>
      )}
      <label>
        <span className="text-sm text-ink-soft">아이디</span>
        <input
          name="username"
          required
          autoComplete="username"
          autoCapitalize="none"
          defaultValue={state.username}
          className="field"
        />
        {isNew && <span className="text-sm text-ink-soft">영문 소문자, 숫자, 밑줄로 3자에서 20자까지</span>}
      </label>
      <label>
        <span className="text-sm text-ink-soft">비밀번호</span>
        <input
          name="password"
          type="password"
          required
          autoComplete={isNew ? "new-password" : "current-password"}
          className="field"
        />
        {isNew && <span className="text-sm text-ink-soft">8자 이상</span>}
      </label>
      <button type="submit" disabled={pending} className="btn">
        {submit}
      </button>
    </form>
  );
}
