import { getLocale, getTranslations } from 'next-intl/server';
import { FileText } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Chip } from '@/components/ui/Chip';
import { UnlearningDiagram } from '@/components/ui/UnlearningDiagram';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { researchProject } from '@/content/research';
import type { Locale } from '@/lib/types';

const DATASETS = ['LFW', 'CelebA'];
const METHODS = ['Python', 'NumPy', 'PCA', 'LDA', 'Kaggle', 'Google Colab'];

export async function Research() {
  const t = await getTranslations('research');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="research-heading"
        eyebrow={t('eyebrow')}
        top={t('headingTop')}
        accent={t('headingAccent')}
      />

      <Reveal className="mt-10">
        <RevealItem className="card-base p-6 md:p-10">
          <UnlearningDiagram className="mb-8" />

          <p className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
            {t('status')}
          </p>

          <h3 className="mt-4 text-xl font-semibold text-balance md:text-2xl">
            {researchProject.title[locale]}
          </h3>

          <div className="mt-6 flex flex-col gap-2">
            <h4 className="eyebrow-text">{t('question')}</h4>
            <p className="text-[var(--accent)]">
              {researchProject.tagline[locale]}
            </p>
            <p className="max-w-3xl text-pretty text-sm text-[var(--text-muted)]">
              {researchProject.summary[locale]}
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <h4 className="eyebrow-text">{t('datasets')}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {DATASETS.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="eyebrow-text">{t('method')}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {METHODS.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 rounded-[10px] border border-dashed border-[var(--border)] px-4 py-2.5 text-sm text-[var(--text-muted)]">
            <FileText className="size-4" aria-hidden="true" />
            {t('preprint')}
          </p>
        </RevealItem>
      </Reveal>
    </section>
  );
}
