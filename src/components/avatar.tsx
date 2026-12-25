export function Avatar({ username }: { username: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-xs leading-none font-medium text-paper"
    >
      {[...username][0]}
    </span>
  );
}
