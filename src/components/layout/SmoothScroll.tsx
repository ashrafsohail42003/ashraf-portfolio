'use client';

import { useEffect } from 'react';

/** Lenis smooth scrolling: off on touch devices and under reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reduceMotion || isTouch) return;

    let frame = 0;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    // Imported after hydration so Lenis stays out of the first-load bundle.
    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ duration: 0.9, smoothWheel: true });

      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
      destroy = () => lenis.destroy();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      destroy?.();
    };
  }, []);

  return null;
}
