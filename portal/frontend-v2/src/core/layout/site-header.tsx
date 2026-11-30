import Link from 'next/link';
import { ButtonLink } from '../ui';

const NAV_ITEMS = [
  { label: 'TECHNOlogic', href: '/' },
  { label: 'Institutions', href: '/' },
  { label: 'Investment', href: '/' },
  { label: 'Resources', href: '/' },
] as const;

export const SiteHeader = () => (
  <header className="sticky top-0 z-30 border-b border-border/50 bg-background/60 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-6">
      <Link href="/" aria-label="Aros Studio Tokenomics — home" className="flex min-h-11 items-center gap-3">
        <img src="/brand/aros-infinity-white.png" alt="" width={48} height={30} className="h-7 w-auto" />
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">Aros Studio Tokenomics</span>
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex min-h-11 items-center rounded-full px-3 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <ButtonLink href="/login" size="sm" intent="secondary">
        Institution sign-in
      </ButtonLink>
    </div>
  </header>
);
