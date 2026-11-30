import type { HTMLAttributes, ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

// Concentric radius: outer 24px (rounded-3xl) = inner 16px (rounded-2xl) + 8px padding (p-2).
export const card = tv({
  base: 'rounded-3xl bg-surface shadow-ring backdrop-blur-xl transition-[box-shadow] duration-150 ease-out',
  variants: {
    padding: { none: '', sm: 'p-2', md: 'p-6', lg: 'p-8' },
    interactive: { true: 'hover:shadow-ring-hover' },
  },
  defaultVariants: { padding: 'md' },
});

type CardProps = VariantProps<typeof card> &
  HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
  };

export const Card = ({ padding, interactive, className, children, ...props }: CardProps) => (
  <div className={card({ padding, interactive, class: className })} {...props}>
    {children}
  </div>
);
