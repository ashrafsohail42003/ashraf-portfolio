'use client';

import { useLocale, useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Chip } from '@/components/ui/Chip';
import type { Locale, Localized, Project } from '@/lib/types';

function List({
  title,
  items,
  locale,
}: {
  title: string;
  items?: Localized[];
  locale: Locale;
}) {
  if (!items?.length) return null;
  return (
    <section className="flex flex-col gap-2">
      <h3 className="eyebrow-text">{title}</h3>
      <ul className="flex flex-col gap-1.5 text-sm text-[var(--text-muted)]">
        {items.map((item) => (
          <li key={item.en} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item[locale]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDialog({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  const t = useTranslations('projects');
  const tc = useTranslations('common');
  const locale = useLocale() as Locale;

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        closeLabel={tc('close')}
        aria-label={t('detailsFor', { title: project.title[locale] })}
      >
        <div className="overflow-y-auto p-6 md:p-8">
          <DialogTitle className="pe-8 text-lg font-semibold">
            {project.title[locale]}
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-[var(--accent)]">
            {project.tagline[locale]}
          </DialogDescription>

          <p className="mt-4 text-sm text-[var(--text-muted)]">
            {project.summary[locale]}
          </p>

          <div className="mt-6 flex flex-col gap-6">
            <List
              title={t('features')}
              items={project.features}
              locale={locale}
            />
            <List
              title={t('engineering')}
              items={project.engineeringFocus}
              locale={locale}
            />
            <List
              title={t('results')}
              items={project.results}
              locale={locale}
            />

            {project.stack?.length ? (
              <section className="flex flex-col gap-2">
                <h3 className="eyebrow-text">{t('stack')}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
