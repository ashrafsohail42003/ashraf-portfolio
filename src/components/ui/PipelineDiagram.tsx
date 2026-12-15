import { cn } from '@/lib/utils';

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('shrink-0 text-[var(--accent)]', className)}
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
  );
}

/**
 * Pipeline diagram. Step nodes are styled boxes so that long Arabic labels
 * wrap and mirror correctly; the connectors are inline SVG and flip with
 * the writing direction.
 *
 * The layout follows the width of the diagram's own container, not the
 * viewport: a five-step row does not fit inside a project card even on a
 * wide screen, and laying it out by viewport clipped the last steps.
 * `compact` is the card variant: small steps that wrap onto new lines.
 */
export function PipelineDiagram({
  steps,
  label,
  className,
  variant = 'full',
}: {
  steps: string[];
  label: string;
  className?: string;
  variant?: 'full' | 'compact';
}) {
  if (variant === 'compact') {
    return (
      <figure className={cn('w-full', className)} role="img" aria-label={label}>
        <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-1">
              <span className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-center text-[11px] leading-snug font-medium text-[var(--text)]">
                {step}
              </span>
              {index < steps.length - 1 ? (
                <Arrow className="size-4 rtl:-scale-x-100" />
              ) : null}
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure
      className={cn('@container w-full', className)}
      role="img"
      aria-label={label}
    >
      <div className="flex flex-col items-stretch gap-2 @xl:flex-row @xl:items-center @xl:gap-0">
        {steps.map((step, index) => (
          <div
            key={step}
            className="flex min-w-0 flex-1 flex-col items-center gap-2 @xl:flex-row"
          >
            <div className="flex w-full flex-1 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-3 text-center text-xs font-medium text-[var(--text)] @xl:min-h-20">
              <span className="text-pretty">{step}</span>
            </div>
            {index < steps.length - 1 ? (
              <Arrow className="size-5 rotate-90 @xl:mx-1 @xl:rotate-0 @xl:rtl:-scale-x-100" />
            ) : null}
          </div>
        ))}
      </div>
    </figure>
  );
}
