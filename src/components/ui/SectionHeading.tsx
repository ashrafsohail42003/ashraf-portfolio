import { cn } from '@/lib/utils';
import { Eyebrow } from './Eyebrow';

/** Two-tone heading: first line in --text, second line in --accent. */
export function SectionHeading({
  eyebrow,
  top,
  accent,
  id,
  className,
  as: As = 'h2',
}: {
  eyebrow: string;
  top: string;
  accent?: string;
  id?: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <As id={id} className="section-title text-balance">
        <span className="block text-[var(--text)]">{top}</span>
        {accent ? (
          <span className="block text-[var(--accent)]">{accent}</span>
        ) : null}
      </As>
    </div>
  );
}
