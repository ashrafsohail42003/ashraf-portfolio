import { cn } from '@/lib/utils';

/**
 * The brand mark's geometry: a cube drawn as a node graph. The back square
 * sits up and to the right of the front one, and depth comes from nothing
 * but scale and opacity — the near nodes are larger and solid, the far ones
 * smaller and faded — so the shape stays readable down to a 16px favicon.
 *
 * `color` lets a caller paint the mark in a single ink (the hero disc, the
 * intro screen); by default it inherits the accent.
 */
export function CubeGraph({ color = 'var(--accent)' }: { color?: string }) {
  return (
    <g>
      <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 9h15v15H16z" opacity="0.45" />
        <path d="M9 16 16 9M24 16 31 9M24 31l7-7M9 31l7-7" opacity="0.6" />
        <path d="M9 16h15v15H9z" strokeWidth="1.6" />
      </g>
      <g fill={color}>
        <circle cx="16" cy="9" r="2.1" opacity="0.55" />
        <circle cx="31" cy="9" r="2.1" opacity="0.55" />
        <circle cx="31" cy="24" r="2.1" opacity="0.55" />
        <circle cx="16" cy="24" r="2.1" opacity="0.55" />
        <circle cx="9" cy="16" r="2.9" />
        <circle cx="24" cy="16" r="2.9" />
        <circle cx="24" cy="31" r="2.9" />
        <circle cx="9" cy="31" r="2.9" />
      </g>
    </g>
  );
}

/** The mark on its rounded tile, for the navbar, the footer and the résumé. */
export function LogoMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn('size-9', className)}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10"
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <g transform="translate(20 20) scale(0.82) translate(-20 -20)">
        <CubeGraph />
      </g>
    </svg>
  );
}
