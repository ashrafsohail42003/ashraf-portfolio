import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAllNotes } from '@/lib/notes';
import { canonical, languageAlternates } from '@/lib/site';
import type { Locale } from '@/lib/types';
import { NotesList } from '@/components/sections/NotesList';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'notes' });
  const typed = locale as Locale;

  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: {
      canonical: canonical(typed, 'notes'),
      languages: languageAlternates('notes'),
    },
  };
}

export default async function NotesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const notes = getAllNotes();
  if (notes.length === 0) notFound();

  const t = await getTranslations('notes');
  const typed = (await getLocale()) as Locale;

  return (
    <div className="content-width section-pad">
      <SectionHeading
        as="h1"
        eyebrow={t('eyebrow')}
        top={t('headingTop')}
        accent={t('headingAccent')}
      />
      <NotesList notes={notes} locale={typed} />
    </div>
  );
}
