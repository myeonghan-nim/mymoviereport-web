"use client";

import { useActionState } from "react";

type Props = {
  action: () => Promise<{ message?: string }>;
  label: string;
  warning: string;
  confirm: string;
};

/** A button for something that cannot be undone: it opens a warning, and the real button is inside. */
export function ConfirmAction({ action, label, warning, confirm }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <details className="relative">
      <summary className="btn-quiet cursor-pointer list-none py-1 text-stamp">{label}</summary>
      <form
        action={formAction}
        className="absolute right-0 z-10 mt-2 w-64 rounded-md border border-line bg-card p-4 whitespace-normal"
      >
        <p>{warning}</p>
        {state.message && (
          <p role="alert" className="mt-2 text-stamp">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className="btn mt-3 w-full bg-stamp hover:bg-ink">
          {confirm}
        </button>
      </form>
    </details>
  );
}
