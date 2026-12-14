import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/button';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { getAllNotes } from '@/lib/notes';
import type { Locale } from '@/lib/types';

/** Hidden entirely until the first note with `draft: false` exists. */
export async function NotesPreview() {
  const notes = getAllNotes().slice(0, 3);
  if (notes.length === 0) return null;

  const t = await getTranslations('notes');
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="notes"
      aria-labelledby="notes-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="notes-heading"
          eyebrow={t('eyebrow')}
          top={t('headingTop')}
          accent={t('headingAccent')}
        />
        <Button asChild variant="secondary">
          <Link href="/notes">
            {t('all')}
            <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </Button>
      </div>

      <Reveal as="ul" className="mt-10 grid gap-6 md:grid-cols-3">
        {notes.map((note) => (
          <RevealItem as="li" key={note.slug}>
            <Link
              href={`/notes/${note.slug}`}
              className="card-base card-hover flex h-full flex-col gap-3 p-5"
            >
              <p className="eyebrow-text">{t(tagKey(note.tag))}</p>
              <h3 className="text-base font-semibold">
                {locale === 'ar' ? note.titleAr : note.title}
              </h3>
              <time
                dateTime={note.date}
                className="font-mono text-xs text-[var(--text-muted)]"
              >
                {note.date}
              </time>
              <p className="text-sm text-[var(--text-muted)]">
                {locale === 'ar' ? note.summaryAr : note.summary}
              </p>
            </Link>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

export function tagKey(tag: string) {
  switch (tag) {
    case 'case-study':
      return 'caseStudy';
    case 'research':
      return 'research';
    case 'teaching':
      return 'teaching';
    default:
      return 'lesson';
  }
}
