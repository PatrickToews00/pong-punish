export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="brand-cup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--pink)" />
          <stop offset="1" stopColor="var(--orange)" />
        </linearGradient>
      </defs>
      <path
        d="M14 16h36l-5.6 35a4 4 0 0 1-4 3.4H23.6a4 4 0 0 1-4-3.4z"
        fill="url(#brand-cup)"
      />
      <rect x="10" y="10" width="44" height="8" rx="4" fill="var(--foreground)" />
    </svg>
  );
}
