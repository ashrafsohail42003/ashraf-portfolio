import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { getAllNotes, getNote } from '@/lib/notes';
import { canonical, languageAlternates } from '@/lib/site';
import type { Locale, NoteTag } from '@/lib/types';

const TAG_LABEL: Record<NoteTag, string> = {
  'case-study': 'caseStudy',
  lesson: 'lesson',
  research: 'research',
  teaching: 'teaching',
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllNotes().map((note) => ({ locale, slug: note.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const note = getNote(slug);
  if (!note) return {};

  const isArabic = locale === 'ar';
  return {
    title: isArabic ? note.meta.titleAr : note.meta.title,
    description: isArabic ? note.meta.summaryAr : note.meta.summary,
    alternates: {
      canonical: canonical(locale as Locale, `notes/${slug}`),
      languages: languageAlternates(`notes/${slug}`),
    },
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const note = getNote(slug);
  if (!note) notFound();

  const t = await getTranslations('notes');
  const isArabic = locale === 'ar';
  const title = isArabic ? note.meta.titleAr : note.meta.title;
  const summary = isArabic ? note.meta.summaryAr : note.meta.summary;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: summary,
    datePublished: note.meta.date,
    inLanguage: locale,
    url: canonical(locale as Locale, `notes/${slug}`),
    author: { '@type': 'Person', name: 'Ashraf Kahlout' },
  };

  return (
    <article className="content-width section-pad">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Button asChild variant="ghost" size="sm" className="-ms-3">
        <Link href="/notes">
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          {t('backToNotes')}
        </Link>
      </Button>

      <header className="mt-6 flex flex-col gap-4">
        <Eyebrow>{t(TAG_LABEL[note.meta.tag])}</Eyebrow>
        <h1 className="section-title text-balance">{title}</h1>
        <time
          dateTime={note.meta.date}
          className="font-mono text-sm text-[var(--text-muted)]"
        >
          {note.meta.date}
        </time>
      </header>

      <div className="prose-note mt-10 flex max-w-3xl flex-col gap-4 text-[var(--text-muted)]">
        <MDXRemote source={note.content} />
      </div>
    </article>
  );
}
