import type { ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

export const badge = tv({
  slots: {
    root: 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs whitespace-nowrap',
    dot: 'size-1.5 rounded-full',
  },
  variants: {
    tone: {
      ok: { root: 'bg-ok/10 text-ok', dot: 'bg-ok' },
      warn: { root: 'bg-warn/10 text-warn', dot: 'bg-warn' },
      danger: { root: 'bg-danger/10 text-danger', dot: 'bg-danger' },
      brand: { root: 'bg-brand/10 text-brand', dot: 'bg-brand' },
      neutral: { root: 'bg-foreground/5 text-muted-foreground', dot: 'bg-muted-foreground' },
    },
  },
  defaultVariants: { tone: 'neutral' },
});

export type BadgeTone = NonNullable<VariantProps<typeof badge>['tone']>;

type BadgeProps = { tone?: BadgeTone; children: ReactNode; className?: string };

export const Badge = ({ tone, children, className }: BadgeProps) => {
  const { root, dot } = badge({ tone });
  return (
    <span className={root({ class: className })}>
      <span className={dot()} aria-hidden="true" />
      {children}
    </span>
  );
};
