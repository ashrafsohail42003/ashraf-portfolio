import { cn } from '@/lib/utils';

/** 24px accent rule + mono label above every section heading. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn('flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className="inline-block h-px w-6 shrink-0 bg-[var(--accent)]"
      />
      <span className="eyebrow-text">{children}</span>
    </p>
  );
}
