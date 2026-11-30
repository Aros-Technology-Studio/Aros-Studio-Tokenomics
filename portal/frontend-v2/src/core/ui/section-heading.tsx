import type { ReactNode } from 'react';

type SectionHeadingProps = { eyebrow?: string; title: string; children?: ReactNode; actions?: ReactNode };

export const SectionHeading = ({ eyebrow, title, children, actions }: SectionHeadingProps) => (
  <div className="flex flex-wrap items-end justify-between gap-6">
    <div className="flex max-w-2xl flex-col gap-2">
      {eyebrow && (
        <span data-stagger className="font-mono text-xs tracking-widest text-brand uppercase">
          {eyebrow}
        </span>
      )}
      <h1 data-stagger className="text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h1>
      {children && (
        <p data-stagger className="text-muted-foreground">
          {children}
        </p>
      )}
    </div>
    {actions && (
      <div data-stagger className="flex flex-wrap gap-3">
        {actions}
      </div>
    )}
  </div>
);
