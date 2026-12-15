'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/use-reveal';

const TYPE_MS = 45;
const HOLD_MS = 1800;

/**
 * Types, holds, deletes, moves to the next phrase. Screen readers get the
 * full static list instead; the animated span is hidden from them.
 */
export function Typewriter({
  phrases,
  label,
}: {
  phrases: string[];
  label: string;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const phrase = phrases[index];

    if (!deleting && length === phrase.length) {
      const hold = window.setTimeout(() => setDeleting(true), HOLD_MS);
      return () => window.clearTimeout(hold);
    }

    if (deleting && length === 0) {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setIndex((current) => (current + 1) % phrases.length);
      }, 260);
      return () => window.clearTimeout(next);
    }

    const step = window.setTimeout(
      () => setLength((current) => current + (deleting ? -1 : 1)),
      deleting ? TYPE_MS / 2 : TYPE_MS,
    );
    return () => window.clearTimeout(step);
  }, [deleting, index, length, phrases, reduceMotion]);

  if (reduceMotion) {
    return <span className="text-[var(--accent)]">{phrases.join(' · ')}</span>;
  }

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" aria-live="off" className="text-[var(--accent)]">
        {phrases[index].slice(0, length)}
        <span className="ms-0.5 inline-block w-[2px] translate-y-[2px] self-stretch bg-[var(--accent)] pulse-dot">
          &nbsp;
        </span>
      </span>
    </>
  );
}
