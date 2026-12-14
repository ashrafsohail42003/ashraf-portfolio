'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** Hand-drawn ember underline that draws once on reveal — the teaching signature. */
export function WhiteboardUnderline({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        className="absolute inset-x-0 -bottom-1 h-2 w-full text-[var(--accent)]"
        viewBox="0 0 120 8"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <motion.path
          d="M2 5.5c18-3 38-4 58-3s40 3 58 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0 }}
          whileInView={reduceMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </svg>
    </span>
  );
}
