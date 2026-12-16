'use client';

import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink, Github, Info, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/Chip';
import { ProjectCover } from '@/components/ui/ProjectCover';
import { UnlearningDiagram } from '@/components/ui/UnlearningDiagram';
import { Link } from '@/i18n/navigation';
import type { Locale, Project } from '@/lib/types';
import { ProjectDialog } from './ProjectDialog';

const MAX_CHIPS = 6;

const statusKey = {
  production: 'statusProduction',
  'in-progress': 'statusInProgress',
  completed: 'statusCompleted',
  research: 'statusResearch',
} as const;

const categoryKey = {
  ai: 'categoryAi',
  research: 'categoryResearch',
  web: 'categoryWeb',
  tools: 'categoryTools',
} as const;

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const t = useTranslations('projects');
  const locale = useLocale() as Locale;

  const chips = project.stack ?? [];
  const visibleChips = chips.slice(0, MAX_CHIPS);
  const extraChips = chips.length - visibleChips.length;

  return (
    <article className="card-base card-hover flex h-full flex-col overflow-hidden">
      <div className="relative">
        {project.diagram === 'unlearning' ? (
          <div className="flex aspect-[16/9] items-center border-b border-[var(--border)] bg-[var(--surface)] p-5">
            <UnlearningDiagram variant="compact" />
          </div>
        ) : (
          <ProjectCover
            title={project.title[locale]}
            category={project.category}
            art={project.art}
            alt={t('coverAlt', { title: project.title[locale] })}
          />
        )}

        {project.links.live ? (
          <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--surface)]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--accent)] backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="pulse-dot size-1.5 rounded-full bg-[var(--accent)]"
            />
            {t('liveBadge')}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden="true">·</span>
          <span>{t(categoryKey[project.category])}</span>
          <span
            className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[var(--accent)]"
            data-status={project.status}
          >
            {t(statusKey[project.status])}
          </span>
        </p>

        {project.team ? (
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]">
            <Users className="size-3 text-[var(--accent)]" aria-hidden="true" />
            {t('teamBadge', { name: project.team.with[locale] })}
          </p>
        ) : null}

        <h3 className="text-base font-semibold leading-snug">
          {project.title[locale]}
        </h3>
        <p className="text-sm text-[var(--accent)]">
          {project.tagline[locale]}
        </p>
        <p className="font-mono text-[11px] text-[var(--text-muted)]">
          {t('role')}: {project.role[locale]}
        </p>
        <p className="line-clamp-2 text-sm text-[var(--text-muted)]">
          {project.summary[locale]}
        </p>

        {visibleChips.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {visibleChips.map((chip) => (
              <li key={chip}>
                <Chip>{chip}</Chip>
              </li>
            ))}
            {extraChips > 0 ? (
              <li>
                <Chip>+{extraChips}</Chip>
              </li>
            ) : null}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {project.links.live ? (
            <Button asChild size="sm">
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t('liveDemo')}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          ) : null}

          {project.links.github ? (
            <Button asChild size="sm" variant="secondary">
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github className="size-3.5" aria-hidden="true" />
                {t('github')}
              </a>
            </Button>
          ) : null}

          {project.links.writeups ? (
            <Button asChild size="sm" variant="secondary">
              <a
                href={project.links.writeups}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t('writeups')}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          ) : null}

          <ProjectDialog project={project}>
            <Button size="sm" variant="secondary">
              <Info className="size-3.5" aria-hidden="true" />
              {t('details')}
            </Button>
          </ProjectDialog>

          {project.links.caseStudy ? (
            <Button asChild size="sm">
              <Link href={`/projects/${project.slug}`}>{t('caseStudy')}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
