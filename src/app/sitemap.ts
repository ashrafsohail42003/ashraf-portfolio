import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { featuredProjects } from '@/content/projects';
import { getAllNotes } from '@/lib/notes';
import { canonical, languageAlternates } from '@/lib/site';
import type { Locale } from '@/lib/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getAllNotes();

  const paths = [
    '',
    'resume',
    ...featuredProjects.map((project) => `projects/${project.slug}`),
    ...(notes.length
      ? ['notes', ...notes.map((note) => `notes/${note.slug}`)]
      : []),
  ];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: canonical(locale as Locale, path),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
