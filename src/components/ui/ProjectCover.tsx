import {
  Brain,
  FlaskConical,
  Globe,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { ProjectCategory } from '@/lib/types';
import { cn } from '@/lib/utils';

const icons: Record<ProjectCategory, LucideIcon> = {
  ai: Brain,
  research: FlaskConical,
  web: Globe,
  tools: Wrench,
};

/** Generated cover: dot grid, category icon, mono title, ember corner. */
export function ProjectCover({
  title,
  category,
  alt,
  className,
}: {
  title: string;
  category: ProjectCategory;
  alt: string;
  className?: string;
}) {
  const Icon = icons[category];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-t-[15px] border-b border-[var(--border)] bg-[var(--surface)]',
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
    </div>
  );
}
