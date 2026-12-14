'use client';

import { createElement } from 'react';
import { useReveal } from '@/lib/use-reveal';
import { cn } from '@/lib/utils';

type Tag = 'div' | 'section' | 'ul' | 'li' | 'article' | 'p';

/** Fade + 16px rise when 20% in view; children stagger by 0.06s. */
export function Reveal({
  children,
  className,
  as = 'div',
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
} & React.HTMLAttributes<HTMLElement>) {
  const { ref, visible } = useReveal<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      className: cn('reveal-group', visible && 'is-visible', className),
      ...rest,
    },
    children,
  );
}

export function RevealItem({
  children,
  className,
  as = 'div',
  index = 0,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  index?: number;
} & React.HTMLAttributes<HTMLElement>) {
  return createElement(
    as,
    {
      className: cn('reveal', className),
      style: { '--reveal-index': index } as React.CSSProperties,
      ...rest,
    },
    children,
  );
}
