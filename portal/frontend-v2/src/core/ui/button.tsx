import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

export const button = tv({
  base: [
    'relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap',
    'transition-[transform,background-color,box-shadow,color] duration-150 ease-out',
    'active:not-disabled:scale-[0.96] disabled:pointer-events-none disabled:opacity-50',
    'outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  ],
  variants: {
    intent: {
      primary: 'bg-brand text-on-brand shadow-brand hover:bg-brand/90',
      secondary: 'bg-surface-elevated text-foreground shadow-ring hover:shadow-ring-hover',
      ghost: 'text-muted-foreground hover:bg-surface hover:text-foreground',
    },
    size: {
      sm: 'px-4 text-sm',
      md: 'px-5 text-sm',
      lg: 'min-h-12 px-7 text-base',
    },
    full: { true: 'w-full' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
});

type ButtonVariants = VariantProps<typeof button>;

type ButtonProps = ButtonVariants &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
  };

export const Button = ({ intent, size, full, className, children, type = 'button', ...props }: ButtonProps) => (
  <button type={type} className={button({ intent, size, full, class: className })} {...props}>
    {children}
  </button>
);

type ButtonLinkProps = ButtonVariants & {
  href: string;
  children: ReactNode;
  className?: string;
};

export const ButtonLink = ({ href, intent, size, full, className, children }: ButtonLinkProps) => (
  <Link href={href} className={button({ intent, size, full, class: className })}>
    {children}
  </Link>
);
