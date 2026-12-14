'use client';

import { useTranslations } from 'next-intl';
import { ArrowUp } from 'lucide-react';
import {
  usePrefersReducedMotion,
  useScrollProgress,
} from '@/lib/use-reveal';
import { useScrollPast } from '@/lib/use-scroll-past';

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Floating back-to-top with an ember progress ring; appears after 600px. */
export function BackToTop() {
  const t = useTranslations('common');
  const reduceMotion = usePrefersReducedMotion();
  const progress = useScrollProgress();
  const visible = useScrollPast(600);

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      }
      aria-label={t('backToTop')}
      className={`no-print fixed bottom-6 end-6 z-30 grid size-12 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-lg transition-opacity duration-200 hover:border-[var(--accent)] ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg
        className="absolute inset-0 size-full -rotate-90 rtl:rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <ArrowUp className="relative size-4" aria-hidden="true" />
    </button>
  );
}
