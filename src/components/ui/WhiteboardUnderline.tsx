'use client';

import { useReveal } from '@/lib/use-reveal';
import { cn } from '@/lib/utils';

/** Hand-drawn ember underline that draws once on reveal — the teaching signature. */
export function WhiteboardUnderline({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.8);

  return (
    <span ref={ref} className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        className="absolute inset-x-0 -bottom-1 h-2 w-full text-[var(--accent)]"
        viewBox="0 0 120 8"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M2 5.5c18-3 38-4 58-3s40 3 58 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className={cn('underline-path', visible && 'is-visible')}
        />
      </svg>
    </span>
  );
}
