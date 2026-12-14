'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocale } from 'next-intl';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/types';

const SESSION_KEY = 'ak-intro-seen';

/**
 * First visit per session only, max 1.6s. Skipped under reduced motion.
 * Rendered above the page, never blocking content for crawlers.
 */
export function IntroScreen() {
  const reduceMotion = useReducedMotion();
  const locale = useLocale() as Locale;
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      return;
    }
    setShow(true);
    const timer = window.setTimeout(() => setShow(false), 1600);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[60] grid place-items-center bg-[var(--bg)]"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.45, ease: 'easeInOut' } }}
        >
          <div className="flex flex-col items-center gap-5">
            <svg
              viewBox="0 0 80 80"
              className="size-20 text-[var(--accent)]"
              aria-hidden="true"
              focusable="false"
            >
              <motion.path
                d="M14 22h52L40 68 14 22Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
            </svg>
            <motion.p
              className="text-lg font-semibold tracking-tight"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4, ease: 'easeOut' }}
            >
              {profile.name[locale]}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
