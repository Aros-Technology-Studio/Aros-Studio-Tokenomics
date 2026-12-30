'use client';

import Link from 'next/link';
import { useI18n } from '../../lib/i18n/context';

/**
 * Right rail of the cabinet: a place for links and discussion topics.
 * Links point only at pages that exist today. Discussion topics have no
 * source yet, so the block states that plainly instead of showing invented items.
 */
const LINKS: { label: string; href: string }[] = [
  { label: 'Videos', href: '/resources#videos' },
  { label: 'Settlement Simulator', href: '/simulator' },
  { label: 'National payment rails are multiplying. The links between them are not.', href: '/resources/blog/national-payment-rails' },
  { label: 'Budget flows', href: '/resources/blog/budget-flows' },
  { label: 'Where there is no road today', href: '/resources/blog/where-there-is-no-road-today' },
];

export function CabinetRail() {
  const { tx } = useI18n();
  return (
    <aside className="cabinet-rail" aria-label={tx('Links and discussions')}>
      <section className="cabinet-rail__block">
        <h3>{tx('Links')}</h3>
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{tx(l.label)}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="cabinet-rail__block">
        <h3>{tx('Discussion topics')}</h3>
        <p className="cabinet-rail__empty">{tx('Topics for discussion will appear here.')}</p>
      </section>
    </aside>
  );
}
