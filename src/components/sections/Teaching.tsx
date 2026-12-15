import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { TeachingDoodle } from '@/components/ui/TeachingDoodle';
import { teaching } from '@/content/teaching';
import type { Locale } from '@/lib/types';

export async function Teaching() {
  const t = await getTranslations('teaching');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="teaching"
      aria-labelledby="teaching-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="teaching-heading"
        eyebrow={t('eyebrow')}
        top={t('headingTop')}
        accent={t('headingAccent')}
      />

      <Reveal as="ul" className="mt-10 grid gap-5 sm:grid-cols-2">
        {teaching.map((card) => (
          <RevealItem
            as="li"
            key={card.id}
            className="card-base card-hover flex flex-col gap-4 p-6"
          >
            <TeachingDoodle variant={card.doodle} />
            <h3 className="text-lg font-semibold">{card.title[locale]}</h3>
            <p className="text-pretty text-sm text-[var(--text-muted)]">
              {card.body[locale]}
            </p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
