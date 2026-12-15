import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { RagDiagram } from '@/components/ui/RagDiagram';
import { Reveal, RevealItem } from '@/components/ui/Reveal';

export async function FeaturedCase() {
  const t = await getTranslations('featured');

  return (
    <section
      aria-labelledby="featured-heading"
      className="content-width pb-4 md:pb-8"
    >
      <Reveal>
        <RevealItem className="card-base p-6 md:p-10">
          <RagDiagram className="mb-8" />
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <h2
            id="featured-heading"
            className="mt-3 text-2xl font-semibold text-balance md:text-3xl"
          >
            {t('title')}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-[var(--text-muted)]">
            {t('body')}
          </p>
          <Button asChild className="mt-6">
            <Link href="/projects/iug-rag-assistant">
              {t('cta')}
              <ArrowRight
                className="size-4 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </RevealItem>
      </Reveal>
    </section>
  );
}
