'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/content/projects';
import type { Project } from '@/lib/types';
import { ProjectCard } from './ProjectCard';

type Filter = 'all' | 'ai' | 'research' | 'web' | 'tools' | 'team';

const FILTERS: Filter[] = ['all', 'ai', 'research', 'web', 'tools', 'team'];
const PAGE_SIZE = 6;

function matches(project: Project, filter: Filter): boolean {
  if (filter === 'all') return true;
  if (filter === 'team') return Boolean(project.team);
  return project.category === filter;
}

export function Projects() {
  const t = useTranslations('projects');
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(
    () => projects.filter((project) => matches(project, filter)),
    [filter],
  );

  const visible = expanded ? filtered : filtered.slice(0, PAGE_SIZE);
  const remaining = filtered.length - visible.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="projects-heading"
          eyebrow={t('eyebrow')}
          top={t('heading')}
        />
        <p
          className="font-mono text-sm text-[var(--text-muted)]"
          aria-live="polite"
        >
          {t('count', { count: filtered.length })}
        </p>
      </div>

      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => {
          if (!value) return;
          setFilter(value as Filter);
          setExpanded(false);
        }}
        aria-label={t('filterLabel')}
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((key) => (
          <ToggleGroupItem key={key} value={key}>
            {t(key)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {visible.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--text-muted)]">{t('empty')}</p>
      ) : (
        <motion.ul
          layout={!reduceMotion}
          className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <ProjectCard
                  project={project}
                  index={projects.indexOf(project)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      {remaining > 0 ? (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" onClick={() => setExpanded(true)}>
            {t('more', { count: remaining })}
          </Button>
        </div>
      ) : expanded && filtered.length > PAGE_SIZE ? (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" onClick={() => setExpanded(false)}>
            {t('less')}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
