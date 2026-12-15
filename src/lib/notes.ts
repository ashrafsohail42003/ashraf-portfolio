import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { NoteMeta, NoteTag } from './types';

const NOTES_DIR = path.join(process.cwd(), 'src', 'content', 'notes');

const TAGS: NoteTag[] = ['case-study', 'lesson', 'research', 'teaching'];

function readNotesDir(): string[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs.readdirSync(NOTES_DIR).filter((file) => file.endsWith('.mdx'));
}

export function getAllNotes(): NoteMeta[] {
  return readNotesDir()
    .map((file) => {
      const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf8');
      const { data } = matter(raw);
      const tag = TAGS.includes(data.tag as NoteTag)
        ? (data.tag as NoteTag)
        : 'lesson';

      return {
        slug: file.replace(/\.mdx$/, ''),
        title: String(data.title ?? ''),
        titleAr: String(data.titleAr ?? data.title ?? ''),
        date: String(data.date ?? ''),
        tag,
        summary: String(data.summary ?? ''),
        summaryAr: String(data.summaryAr ?? data.summary ?? ''),
        lang: (data.lang as NoteMeta['lang']) ?? 'both',
        draft: data.draft !== false,
      } satisfies NoteMeta;
    })
    .filter((note) => !note.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNote(
  slug: string,
): { meta: NoteMeta; content: string } | null {
  const file = path.join(NOTES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;

  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  if (data.draft !== false) return null;

  const meta = getAllNotes().find((note) => note.slug === slug);
  if (!meta) return null;

  return { meta, content };
}

export function hasPublishedNotes(): boolean {
  return getAllNotes().length > 0;
}
