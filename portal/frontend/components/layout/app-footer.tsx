'use client';

import Link from 'next/link';
import { useI18n } from '../../lib/i18n/context';

/**
 * Shared dark footer — visible on every page, sits above the global backdrop.
 */
export function AppFooter() {
  const { tx } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
          className="footer-logo"
          src="/brand/ast-mark-white.png"
          alt="Aros Studio Tokenomics"
          width={102}
          height={54}
        />
        <span>&copy; {year} Aros Studio Tokenomics</span>
      </span>
      <span style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
        <a href="/technologic">Aros Financial Core</a>
        <Link href="/investment">{tx('Investment')}</Link>
        <Link href="/company">{tx('Company')}</Link>
        <Link href="/resources">{tx('Resources')}</Link>
        <Link href="/contact">{tx('Contact')}</Link>
      </span>
    </footer>
  );
}
