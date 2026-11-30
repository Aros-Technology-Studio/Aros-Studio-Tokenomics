'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '../utils';

const ITEMS = [
  { label: 'Cabinet', href: '/cabinet', icon: '◎' },
  { label: 'Tokenization', href: '/tokenization', icon: '＋' },
  { label: 'Assets', href: '/assets', icon: '▤' },
] as const;

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export const CabinetNav = () => {
  const pathname = usePathname();
  return (
    <nav aria-label="Cabinet" className="flex gap-1 overflow-x-auto lg:flex-col">
      {ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(pathname, item.href) ? 'page' : undefined}
          className={cn(
            'flex min-h-11 items-center gap-3 rounded-2xl px-4 text-sm whitespace-nowrap transition-colors duration-150',
            'outline-none focus-visible:ring-2 focus-visible:ring-brand',
            isActive(pathname, item.href)
              ? 'bg-surface-elevated text-foreground shadow-ring'
              : 'text-muted-foreground hover:bg-surface hover:text-foreground',
          )}
        >
          <span aria-hidden="true" className="w-4 text-center text-brand">
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
};
