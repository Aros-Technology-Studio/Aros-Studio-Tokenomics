import type { InputHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils';

const control = cn(
  'min-h-11 w-full rounded-2xl bg-background/60 px-4 text-sm text-foreground shadow-ring',
  'transition-[box-shadow] duration-150 ease-out placeholder:text-subtle-foreground',
  'outline-none hover:shadow-ring-hover focus-visible:ring-2 focus-visible:ring-brand',
);

type FieldProps = { label: string; hint?: string; children: ReactNode };

export const Field = ({ label, hint, children }: FieldProps) => (
  <label className="flex flex-col gap-2">
    <span className="text-sm font-medium">{label}</span>
    {children}
    {hint && <span className="text-xs text-subtle-foreground">{hint}</span>}
  </label>
);

export const TextInput = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn(control, className)} {...props} />
);

export const SelectInput = ({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn(control, 'appearance-none', className)} {...props}>
    {children}
  </select>
);
