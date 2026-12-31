'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useI18n } from '../../lib/i18n/context';
import { LangSwitch } from './lang-switch';

/**
 * Single shared navigation — transparent, fixed to the top of every page.
 * Identical to the home page header: logo left, TECHNOlogic · Investment · Company · Resources · Contact centred, language + portal entry right.
 * The same header on every page, NodeChain included, so there is always a way back.
 * Turns solid-glass on scroll for legibility over the iridescent backdrop.
 */

const NAV_ITEMS: { label: string; href: string }[] = [
  { label: 'Aros Financial Core', href: '/technologic' },
  { label: 'Investment', href: '/investment' },
  { label: 'Company', href: '/company' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '#contacts' },
];

// Routes that live inside the authenticated cabinet — the cabinet's own
// left sidebar is the in-app navigation there, so on mobile this header's
// burger/drawer (marketing nav) is redundant and gets hidden by CSS.
const CABINET_PREFIXES = [
  '/dashboard',
  '/wallet',
  '/history',
  '/setting',
  '/tokenization',
  '/assets',
];

export function AppHeader() {
  const pathname = usePathname();
  const { tx } = useI18n();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const inCabinet = CABINET_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + '/'),
  );

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`site-nav${solid ? ' solid' : ''}`}
      data-open={open ? 'true' : 'false'}
      data-cabinet={inCabinet ? 'true' : 'false'}
    >
      <Link href="/" className="site-nav__brand" aria-label={tx('Aros Studio Tokenomics — home')}>
        <img src="/brand/aros-infinity-white.png" alt="Aros Studio" width={128} height={80} />
      </Link>

      <nav className="site-nav__links" aria-label={tx('Main')}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          if (item.href === '/technologic' || item.href.startsWith('#')) {
            return (
              <a key={item.href} href={item.href} data-active="false">
                {tx(item.label)}
              </a>
            );
          }
          return (
            <Link key={item.href} href={item.href} data-active={active ? 'true' : 'false'}>
              {tx(item.label)}
            </Link>
          );
        })}
      </nav>

      <div className="site-nav__actions">
        <LangSwitch />
        {!inCabinet && pathname !== '/login' && (
          <Link href="/login" className="site-nav__enter">
            {tx('Login')}
          </Link>
        )}
        <button
          type="button"
          className="site-nav__burger"
          aria-label={tx('Toggle menu')}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* tap-outside-to-close scrim behind the right-side mobile drawer */}
      <div
        className="site-nav__scrim"
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
