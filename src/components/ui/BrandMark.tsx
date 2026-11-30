export function BrandMonogram({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="56" height="56" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M16 46V18L32 42V18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M32 46V18L40 31L48 18V46"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line x1="16" y1="51.5" x2="48" y2="51.5" stroke="var(--accent)" strokeWidth="1.35" />
    </svg>
  );
}

export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 text-ink select-none">
      <BrandMonogram
        className={compact ? 'w-5 h-5 sm:w-6 sm:h-6 shrink-0' : 'w-7 h-7 shrink-0'}
      />
      <span
        className={
          compact
            ? 'font-serif font-medium text-[0.8125rem] sm:text-[0.95rem] tracking-[0.18em] sm:tracking-[0.28em] uppercase whitespace-nowrap'
            : 'font-serif font-medium text-[1.05rem] sm:text-[1.15rem] tracking-[0.32em] uppercase whitespace-nowrap'
        }
      >
        NUSA MAISON
      </span>
    </span>
  );
}
