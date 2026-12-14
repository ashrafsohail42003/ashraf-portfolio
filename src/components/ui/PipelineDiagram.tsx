import { cn } from '@/lib/utils';

/**
 * Inline-SVG pipeline diagram. Step nodes are styled boxes so that long
 * Arabic labels wrap and mirror correctly; the connectors are inline SVG
 * and flip with the writing direction.
 */
export function PipelineDiagram({
  steps,
  label,
  className,
}: {
  steps: string[];
  label: string;
  className?: string;
}) {
  return (
    <figure
      className={cn('w-full', className)}
      role="img"
      aria-label={label}
    >
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-0">
        {steps.map((step, index) => (
          <div
            key={step}
            className="flex flex-1 flex-col items-center gap-2 sm:flex-row"
          >
            <div className="flex w-full flex-1 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-3 text-center text-xs font-medium text-[var(--text)] sm:min-h-20">
              <span className="text-pretty">{step}</span>
            </div>
            {index < steps.length - 1 ? (
              <svg
                viewBox="0 0 24 24"
                className="size-5 shrink-0 rotate-90 text-[var(--accent)] sm:mx-1 sm:rotate-0 rtl:sm:-scale-x-100"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M4 12h14m0 0-5-5m5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </div>
        ))}
      </div>
    </figure>
  );
}
