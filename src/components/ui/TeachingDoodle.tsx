import type { TeachingCard } from '@/lib/types';

const strokes: Record<TeachingCard['doodle'], React.ReactNode> = {
  matrix: (
    <>
      <path d="M10 8v24M14 8h-4M14 32h-4M54 8v24M50 8h4M50 32h4" />
      <path d="M20 16h6M20 24h6M38 16h6M38 24h6" />
    </>
  ),
  curve: (
    <>
      <path d="M10 32V8M10 32h44" />
      <path d="M12 28c10 2 16-10 22-12s14 6 18 6" />
    </>
  ),
  network: (
    <>
      <circle cx="14" cy="12" r="4" />
      <circle cx="14" cy="28" r="4" />
      <circle cx="50" cy="20" r="4" />
      <circle cx="32" cy="20" r="4" />
      <path d="M18 12l10 6M18 28l10-6M36 20h10" />
    </>
  ),
  atom: (
    <>
      <circle cx="32" cy="20" r="3.5" />
      <ellipse cx="32" cy="20" rx="20" ry="9" />
      <ellipse
        cx="32"
        cy="20"
        rx="20"
        ry="9"
        transform="rotate(60 32 20)"
      />
    </>
  ),
};

/** Small whiteboard-style doodle for each teaching card. */
export function TeachingDoodle({
  variant,
}: {
  variant: TeachingCard['doodle'];
}) {
  return (
    <svg
      viewBox="0 0 64 40"
      className="h-10 w-16 text-[var(--accent)] rtl:-scale-x-100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {strokes[variant]}
    </svg>
  );
}
