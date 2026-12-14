'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion, useReveal } from '@/lib/use-reveal';

/** Counts up once when the number scrolls into view. */
export function CountUp({
  value,
  suffix = '',
  duration = 1200,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const { ref, visible } = useReveal<HTMLSpanElement>(0.6);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduceMotion || !visible) return;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, reduceMotion, value, visible]);

  return (
    <span ref={ref}>
      {reduceMotion || !visible ? value : display}
      {suffix}
    </span>
  );
}
