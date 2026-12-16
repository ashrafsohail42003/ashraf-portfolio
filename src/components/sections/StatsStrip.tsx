import { getLocale, getTranslations } from 'next-intl/server';
import { stats } from '@/content/stats';
import {
  certificateCount,
  certificateHoursFloored,
} from '@/content/certificates';
import { projects } from '@/content/projects';
import type { Locale } from '@/lib/types';
import { CountUp } from './CountUp';

export async function StatsStrip() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations('stats');

  return (
    <section
      aria-label={t('label')}
      className="content-width pb-6 pt-2 md:pb-10"
    >
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const numeric =
            stat.computed === 'certificateHours'
              ? certificateHoursFloored
              : stat.computed === 'certificateCount'
                ? certificateCount
                : stat.computed === 'projectCount'
                  ? projects.length
                  : null;

          return (
            <div
              key={stat.id}
              className="flex flex-col gap-1.5 bg-[var(--surface)] p-5"
            >
              <dt className="order-2 text-sm text-[var(--text-muted)]">
                {stat.label[locale]}
              </dt>
              <dd className="order-1 font-mono text-xl font-medium text-[var(--accent)] sm:text-2xl">
                {numeric !== null ? (
                  <span dir="ltr" className="inline-block">
                  <CountUp
                    value={numeric}
                    suffix={stat.computed === 'certificateHours' ? '+' : ''}
                  />
                  </span>
                ) : locale === 'ar' ? (
                  stat.valueAr
                ) : (
                  stat.value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
