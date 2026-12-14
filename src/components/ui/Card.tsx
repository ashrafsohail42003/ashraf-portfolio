import { cn } from '@/lib/utils';

export function Card({
  children,
  className,
  hover = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={cn('card-base', hover && 'card-hover', className)}
      {...props}
    >
      {children}
    </div>
  );
}
