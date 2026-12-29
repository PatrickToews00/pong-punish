export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="46" cy="11" r="7" fill="var(--foreground)" />
      <path d="M12 24h40l-5.8 29a4 4 0 0 1-3.9 3.2H21.7a4 4 0 0 1-3.9-3.2z" fill="var(--primary)" />
      <rect x="8" y="19" width="48" height="8" rx="4" fill="var(--foreground)" />
    </svg>
  );
}
