import { getLocale, getTranslations } from 'next-intl/server';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Chip } from '@/components/ui/Chip';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { skillGroups, uniqueSkillCount } from '@/content/skills';
import type { Locale } from '@/lib/types';
import { CountUp } from './CountUp';

export async function SkillsStack() {
  const t = await getTranslations('skills');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="skills-heading"
          eyebrow={t('eyebrow')}
          top={t('heading')}
        />
        <p className="flex items-baseline gap-3">
          <span className="font-mono text-4xl font-medium text-[var(--accent)] md:text-5xl">
            <CountUp value={uniqueSkillCount} />
          </span>
          <span className="text-sm text-[var(--text-muted)]">
            {t('counterLabel')}
          </span>
        </p>
      </div>

      <Reveal as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <RevealItem
            as="li"
            key={group.id}
            className="card-base card-hover flex flex-col gap-4 p-5"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-base font-semibold">
                {group.label[locale]}
              </h3>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {t('itemCount', { count: group.items.length })}
              </span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
