import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhiteboardUnderline } from '@/components/ui/WhiteboardUnderline';
import { Reveal, RevealItem } from '@/components/ui/Reveal';

export async function About() {
  const t = await getTranslations('about');

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <RevealItem>
          <SectionHeading
            id="about-heading"
            eyebrow={t('eyebrow')}
            top={t('headingTop')}
            accent={t('headingAccent')}
          />
        </RevealItem>

        <div className="flex flex-col gap-6">
          <RevealItem as="p" className="text-pretty text-[var(--text-muted)]">
            {t('p1')}
          </RevealItem>
          <RevealItem as="p" className="text-pretty text-[var(--text-muted)]">
            {t('p2')}
          </RevealItem>

          <RevealItem className="card-base p-5">
            <h3 className="eyebrow-text">
              <WhiteboardUnderline>{t('currentlyLabel')}</WhiteboardUnderline>
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {[t('currently1'), t('currently2'), t('currently3')].map(
                (item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--text-muted)]">{item}</span>
                  </li>
                ),
              )}
            </ul>
          </RevealItem>
        </div>
      </Reveal>
    </section>
  );
}
