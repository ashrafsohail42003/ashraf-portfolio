'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import { usePrefersReducedMotion } from '@/lib/use-reveal';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/types';

const SESSION_KEY = 'ak-intro-seen';

let decision: boolean | null = null;

/** Decided once per page load, on the client only. */
function isFirstVisitThisSession(): boolean {
  if (decision === null) {
    try {
      decision = sessionStorage.getItem(SESSION_KEY) === null;
      if (decision) sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      decision = false;
    }
  }
  return decision;
}

const noopSubscribe = () => () => {};

/**
 * First visit per session only, max 1.6s. Skipped entirely under reduced
 * motion. The page renders underneath, so crawlers are never blocked.
 */
export function IntroScreen() {
  const reduceMotion = usePrefersReducedMotion();
  const locale = useLocale() as Locale;
  const [elapsed, setElapsed] = useState(false);
  const firstVisit = useSyncExternalStore(
    noopSubscribe,
    isFirstVisitThisSession,
    () => false,
  );

  const show = firstVisit && !reduceMotion && !elapsed;

  useEffect(() => {
    if (!firstVisit || reduceMotion) return;
    const timer = window.setTimeout(() => setElapsed(true), 1600);
    return () => window.clearTimeout(timer);
  }, [firstVisit, reduceMotion]);

  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-screen no-print fixed inset-0 z-[60] grid place-items-center bg-[var(--bg)]"
    >
      <div className="flex flex-col items-center gap-5">
        <svg
          viewBox="0 0 80 80"
          className="size-20 text-[var(--accent)]"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M14 22h52L40 68 14 22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            className="intro-nabla"
          />
        </svg>
        <p className="intro-name text-lg font-semibold tracking-tight">
          {profile.name[locale]}
        </p>
      </div>
    </div>
  );
}
