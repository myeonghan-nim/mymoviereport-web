export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 22" className="h-5 w-auto" aria-hidden="true">
        <path
          className="fill-stamp"
          d="M3 0H19.5A2.5 2.5 0 0 0 24.5 0H29A3 3 0 0 1 32 3V19A3 3 0 0 1 29 22H24.5A2.5 2.5 0 0 0 19.5 22H3A3 3 0 0 1 0 19V3A3 3 0 0 1 3 0Z"
        />
        <path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M5 7H15M5 11H17M5 15H12" />
        <path stroke="#fff" strokeWidth="1" strokeDasharray="2 2" d="M22 4V18" />
        <circle cx="27" cy="11" r="2" fill="#fff" />
      </svg>
      <span className="font-display text-xl leading-none">mymoviereport</span>
    </span>
  );
}
