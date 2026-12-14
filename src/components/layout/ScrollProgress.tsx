'use client';

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/** 2px ember progress bar on the navbar's bottom edge. */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 origin-[0%] bg-[var(--accent)] rtl:origin-[100%]"
      style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
    />
  );
}
