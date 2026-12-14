'use client';

import { useScrollProgress } from '@/lib/use-reveal';

/** 2px ember progress bar on the navbar's bottom edge. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 origin-[0%] bg-[var(--accent)] rtl:origin-[100%]"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
