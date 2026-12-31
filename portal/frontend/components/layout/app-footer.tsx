'use client';

import Link from 'next/link';
import { useI18n } from '../../lib/i18n/context';

/**
 * Shared dark footer — visible on every page, sits above the global backdrop.
 */
export function AppFooter() {
  const { tx } = useI18n();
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
        <span>&copy; 2026 Aro&apos;s Design Studio L.L.C. · Wilmington, Delaware 19808, US · Since 2023</span>
      </span>
      <address id="contacts" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontStyle: 'normal' }}>
        <a href="mailto:info@arosfinancialcore.com">info@arosfinancialcore.com</a>
        <a href="mailto:info@arostechnologic.com">info@arostechnologic.com</a>
        <a href="https://www.arostechnologic.com" target="_blank" rel="noopener noreferrer">www.arostechnologic.com</a>
        <a href="https://portal.arosfinancialcore.com">portal.arosfinancialcore.com</a>
      </address>
      <span style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
        <a href="/technologic">Aros Financial Core</a>
        <Link href="/investment">{tx('Investment')}</Link>
        <Link href="/company">{tx('Company')}</Link>
        <Link href="/resources">{tx('Resources')}</Link>
        <a href="#contacts">{tx('Contact')}</a>
      </span>
    </footer>
  );
}
