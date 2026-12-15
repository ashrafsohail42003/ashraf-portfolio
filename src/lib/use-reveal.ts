'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/**
 * Adds the visible state once the element is `amount` in view. Under reduced
 * motion the CSS already shows the final state, so this only toggles a class.
 */
export function useReveal<T extends HTMLElement>(amount = 0.2) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: amount },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [amount]);

  return { ref, visible };
}

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
}

/** Page scroll position as a 0–1 fraction. */
export function useScrollProgress(): number {
  const getSnapshot = useCallback(() => {
    const max =
      document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 1000) / 1000;
  }, []);

  return useSyncExternalStore(subscribeScroll, getSnapshot, () => 0);
}
