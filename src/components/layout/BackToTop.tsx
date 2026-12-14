'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/** Floating back-to-top with an ember progress ring; appears after 600px. */
export function BackToTop() {
  const t = useTranslations('common');
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollY, 'change', (value) => setVisible(value > 600));
  useMotionValueEvent(scrollYProgress, 'change', (value) =>
    setProgress(Math.min(1, Math.max(0, value))),
  );

  useEffect(() => {
    setVisible(window.scrollY > 600);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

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
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <ArrowUp className="relative size-4" aria-hidden="true" />
    </button>
  );
}
