'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LocaleSwitch({ className }: { className?: string }) {
  const t = useTranslations('locale');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  const switchTo = (next: string) => {
    if (next === locale) return;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- pathname + params are typed per-route by next-intl
        { pathname, params },
        { locale: next as (typeof routing.locales)[number] },
      );
    });
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-0.5',
        isPending && 'opacity-60',
        className,
      )}
      role="group"
      aria-label={t('label')}
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        const glyph = code === 'en' ? t('en') : t('ar');
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => switchTo(code)}
            aria-current={active ? 'true' : undefined}
            aria-label={`${glyph} — ${
              code === 'en' ? t('switchToEn') : t('switchToAr')
            }`}
            className={cn(
              'min-w-9 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
              active
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]',
            )}
          >
            {glyph}
          </button>
        );
      })}
    </div>
  );
}
