'use client';

import { useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { profile } from '@/content/profile';

const TICK_MS = 30_000;

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, TICK_MS);
  return () => window.clearInterval(timer);
}

/** Live Gaza local time, refreshed every 30 seconds. */
export function LocalTime() {
  const t = useTranslations('contact');
  const locale = useLocale();

  const tick = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / TICK_MS),
    () => null,
  );

  if (tick === null) return null;

  const time = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: profile.timezone,
    numberingSystem: 'latn',
  }).format(new Date());

  return <span>{t('localTime', { time })}</span>;
}
