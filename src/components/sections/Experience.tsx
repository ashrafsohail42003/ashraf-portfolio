import { getLocale, getTranslations } from 'next-intl/server';
import { GraduationCap, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Chip } from '@/components/ui/Chip';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { experience } from '@/content/experience';
import { education } from '@/content/education';
import type { Locale } from '@/lib/types';

export async function Experience() {
  const t = await getTranslations('experience');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="experience-heading"
        eyebrow={t('eyebrow')}
        top={t('heading')}
      />

      <Reveal as="ul" className="mt-10 flex flex-col gap-4">
        {experience.map((entry) => (
          <RevealItem
            as="li"
            key={entry.id}
            className="card-base card-hover flex flex-col gap-3 p-5 md:p-6"
          >
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
              <h3 className="text-base font-semibold">
                {entry.role[locale]}
                <span className="text-[var(--accent)]"> · </span>
                <span className="text-[var(--text-muted)]">
                  {entry.organization}
                </span>
              </h3>
              {entry.dates ? (
                <p className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                  {entry.dates[locale]}
                </p>
              ) : null}
            </div>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden="true" />
                {entry.location[locale]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{entry.type[locale]}</span>
            </p>

            <p className="text-pretty text-sm text-[var(--text-muted)]">
              {entry.body[locale]}
            </p>

            {entry.chips.length ? (
              <ul className="flex flex-wrap gap-1.5">
                {entry.chips.map((chip) => (
                  <li key={chip}>
                    <Chip>{chip}</Chip>
                  </li>
                ))}
              </ul>
            ) : null}
          </RevealItem>
        ))}
      </Reveal>

      <h3 className="mt-12 text-lg font-semibold">{t('educationHeading')}</h3>
      <Reveal as="ul" className="mt-5 grid gap-4 md:grid-cols-2">
        {education.map((entry) => (
          <RevealItem
            as="li"
            key={entry.id}
            className="card-base card-hover flex flex-col gap-2 p-5 md:p-6"
          >
            <GraduationCap
              className="size-5 text-[var(--accent)]"
              aria-hidden="true"
            />
            <h4 className="text-base font-semibold">{entry.degree[locale]}</h4>
            <p className="text-sm text-[var(--text-muted)]">
              {entry.school[locale]}
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {entry.dates[locale]}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {entry.detail[locale]}
            </p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
