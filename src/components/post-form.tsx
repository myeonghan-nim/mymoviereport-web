"use client";

import { useActionState } from "react";
import type { PostState, PostValues } from "@/app/actions/posts";

type Props = {
  action: (state: PostState, formData: FormData) => Promise<PostState>;
  initial?: PostValues;
  submit: string;
};

const SCORES = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

export function PostForm({ action, initial, submit }: Props) {
  const [state, formAction, pending] = useActionState(action, { values: initial });
  const values = state.values;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {state.message && (
        <p role="alert" className="rounded-md border border-stamp px-3 py-2 text-stamp">
          {state.message}
        </p>
      )}
      <label>
        <span className="text-sm text-ink-soft">제목</span>
        <input name="title" required maxLength={100} defaultValue={values?.title} className="field" />
      </label>
      <label>
        <span className="text-sm text-ink-soft">본문</span>
        <textarea name="content" rows={8} maxLength={5000} defaultValue={values?.content} className="field" />
        <span className="text-sm text-ink-soft">#을 붙인 낱말은 해시태그가 됩니다.</span>
      </label>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <label>
          <span className="block text-sm text-ink-soft">점수</span>
          {/* React puts a select back to its first option after an action; the key brings the chosen score back. */}
          <select name="score" key={values?.score} defaultValue={values?.score ?? "8"} className="field w-28">
            {SCORES.map((score) => (
              <option key={score} value={score}>
                {score}점
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 py-2">
          <input
            name="published"
            type="checkbox"
            defaultChecked={values?.published ?? true}
            className="size-4 accent-seat"
          />
          다른 사람에게 공개
        </label>
        <button type="submit" disabled={pending} className="btn ml-auto">
          {submit}
        </button>
      </div>
    </form>
  );
}
