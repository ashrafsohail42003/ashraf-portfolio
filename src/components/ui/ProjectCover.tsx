import {
  Brain,
  FlaskConical,
  Globe,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { ProjectArt, type ProjectArtKey } from '@/components/ui/ProjectArt';
import type { ProjectCategory } from '@/lib/types';
import { cn } from '@/lib/utils';

const icons: Record<ProjectCategory, LucideIcon> = {
  ai: Brain,
  research: FlaskConical,
  web: Globe,
  tools: Wrench,
};

/**
 * A project's cover. With an `art` key it draws that project's own scene;
 * without one it falls back to the dot-grid card with the category icon,
 * so a newly added project is never left with a hole in the grid.
 */
export function ProjectCover({
  title,
  category,
  art,
  alt,
  rounded = true,
  className,
}: {
  title: string;
  category: ProjectCategory;
  art?: ProjectArtKey;
  alt: string;
  /** The card clips the cover's top corners; a case-study hero does not. */
  rounded?: boolean;
  className?: string;
}) {
  const Icon = icons[category];

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-[var(--border)] bg-[var(--surface)]',
        rounded
          ? 'rounded-t-[15px] border-b'
          : 'rounded-[15px] border',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--text) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -top-10 end-[-2.5rem] size-28 rounded-full bg-[var(--accent)] opacity-20 blur-xl"
      />
      <span
        aria-hidden="true"
        className="absolute end-0 top-0 h-1 w-16 bg-[var(--accent)]"
      />

      {art ? (
        <svg
          viewBox="0 0 320 180"
          className="relative size-full"
          aria-hidden="true"
          focusable="false"
        >
          <ProjectArt art={art} />
        </svg>
      ) : (
        <div className="relative flex flex-col items-center gap-3 px-6 text-center">
          <Icon
            className="size-10 text-[var(--accent)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="line-clamp-2 font-mono text-xs text-[var(--text-muted)]">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
