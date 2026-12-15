'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Link } from '@/i18n/navigation';
import type { Locale, NoteMeta, NoteTag } from '@/lib/types';

type Filter = 'all' | NoteTag;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'allTags' },
  { key: 'case-study', label: 'caseStudy' },
  { key: 'lesson', label: 'lesson' },
  { key: 'research', label: 'research' },
  { key: 'teaching', label: 'teaching' },
];

const TAG_LABEL: Record<NoteTag, string> = {
  'case-study': 'caseStudy',
  lesson: 'lesson',
  research: 'research',
  teaching: 'teaching',
};

export function NotesList({
  notes,
  locale,
}: {
  notes: NoteMeta[];
  locale: Locale;
}) {
  const t = useTranslations('notes');
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () => notes.filter((note) => filter === 'all' || note.tag === filter),
    [filter, notes],
  );

  return (
    <>
      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => value && setFilter(value as Filter)}
        aria-label={t('filterLabel')}
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => (
          <ToggleGroupItem key={item.key} value={item.key}>
            {t(item.label)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {visible.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--text-muted)]">{t('empty')}</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/notes/${note.slug}`}
                className="card-base card-hover flex h-full flex-col gap-3 p-5"
              >
                <p className="eyebrow-text">{t(TAG_LABEL[note.tag])}</p>
                <h2 className="text-base font-semibold">
                  {locale === 'ar' ? note.titleAr : note.title}
                </h2>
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
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
