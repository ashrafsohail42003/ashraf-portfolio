'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { profile } from '@/content/profile';

const CHIP_POSITIONS = [
  { top: '1%', insetInlineStart: '38%' },
  { top: '42%', insetInlineEnd: '0%' },
  { bottom: '2%', insetInlineStart: '30%' },
  { top: '38%', insetInlineStart: '0%' },
];

/** ∇ on an ember disc, two orbit rings, four drifting technology chips. */
export function HeroEmblem() {
  const t = useTranslations('hero');
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[22rem]"
      role="img"
      aria-label={t('emblemLabel')}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-dashed border-[var(--border)]"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[20%] rounded-full border border-[var(--border)]"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-[30%] grid place-items-center rounded-full bg-[var(--accent)]"
      >
        <svg
          viewBox="0 0 80 80"
          className="size-1/2 text-[var(--accent-fg)]"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M14 22h52L40 68 14 22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {profile.orbitChips.map((chip, index) => (
        <motion.span
          key={chip}
          aria-hidden="true"
          className="absolute rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] shadow-sm"
          style={CHIP_POSITIONS[index]}
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.8,
          }}
        >
          {chip}
        </motion.span>
      ))}
    </div>
  );
}
