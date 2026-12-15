import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { journey } from '@/content/journey';
import type { Locale } from '@/lib/types';

export async function Journey() {
  const t = await getTranslations('journey');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="journey-heading"
        eyebrow={t('eyebrow')}
        top={t('headingTop')}
        accent={t('headingAccent')}
      />

      <Reveal as="ul" className="mt-12 flex flex-col">
        {journey.map((step, index) => (
          <RevealItem
            as="li"
            key={step.id}
            className="relative flex gap-5 ps-0 sm:gap-7"
          >
            <div className="flex flex-col items-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--accent)]">
                {step.id}
              </span>
              {index < journey.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="w-px flex-1 bg-[var(--border)]"
                />
              ) : null}
            </div>

            <div className="pb-10">
              <p className="eyebrow-text">{step.tag[locale]}</p>
              <h3 className="mt-2 text-lg font-semibold">
                {step.title[locale]}
              </h3>
              <p className="mt-2 max-w-2xl text-pretty text-sm text-[var(--text-muted)]">
                {step.body[locale]}
              </p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
