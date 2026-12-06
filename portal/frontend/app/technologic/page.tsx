import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero } from '../../components/sluice/page-hero';
import { getLocale } from '../../lib/i18n/server';

export const metadata: Metadata = { title: 'TECHNOlogic' };

/**
 * TECHNOlogic — brand hub. Splits into AST and AFC, each with About + Resources.
 * Kerrfield look: live black hole hero, then three kit cards with line art.
 */
// Georgian: brand names and card titles stay English, the rest translates.
const COPY = {
  en: {
    lead: 'The lifecycle logic behind institutional assets — two engines under one method.',
    sim: 'The same process today and with AFC / AST, side by side.',
    simGo: 'Open the simulator →',
    ast: 'Process token-economy: valuation recorded after confirmed work. NodeChain is the source of truth.',
    afc: 'The process of executing the Aros API Contract between independent, licensed parties. It coordinates — it never holds funds.',
    go: 'About · Resources →',
  },
  ka: {
    lead: 'ინსტიტუციური აქტივების სასიცოცხლო ციკლის ლოგიკა — ორი ძრავა, ერთი მეთოდი.',
    sim: 'ერთი და იგივე პროცესი დღეს და AFC / AST-ით — გვერდიგვერდ.',
    simGo: 'სიმულატორის გახსნა →',
    ast: 'პროცესული ტოკენ-ეკონომიკა: შეფასება აღირიცხება დადასტურებული სამუშაოს შემდეგ. NodeChain ჭეშმარიტების წყაროა.',
    afc: 'Aros API კონტრაქტის შესრულების პროცესი დამოუკიდებელ, ლიცენზირებულ მხარეებს შორის. ის კოორდინაციას უწევს — სახსრებს არასოდეს ინახავს.',
    go: 'შესახებ · რესურსები →',
  },
};

const strip = (s: string) => s.replace(/\s*→$/, '');

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
      <path d="M0 5h12.5M8.5 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export default async function TechnologicPage() {
  const t = COPY[await getLocale()];
  return (
    <div className="mh-pack">
      <PageHero
        lensedText="TECHNOlogic"
        kicker="Aros Studio"
        headline={['TECHNOlogic']}
        body={t.lead}
        actions={
          <Link href="/simulator" className="mh-btn">
            <span>{strip(t.simGo)}</span>
            <span className="mh-dot" />
          </Link>
        }
      />

      <section className="mh-pcards">
        <div className="mh-pcards__grid mh-tl-grid" data-count={3}>
          <Link href="/simulator" className="mh-pcard mh-card mh-reveal mh-tl-feature">
            <svg width="88" height="88" viewBox="0 0 120 120" aria-hidden="true" className="mh-draw">
              <g fill="none" stroke="rgba(236,232,225,0.64)" strokeWidth="1">
                <ellipse cx="60" cy="60" rx="54" ry="16" />
                <circle cx="60" cy="60" r="22" />
                <path d="M38 64 C 46 84, 74 84, 82 64" />
              </g>
            </svg>
            <div className="mh-pcard__text">
              <div className="mh-pcard__tag">Simulator</div>
              <h3>Settlement Simulator</h3>
              <p>{t.sim}</p>
            </div>
            <span className="mh-ghost">
              <span>{strip(t.simGo)}</span>
              <Arrow />
            </span>
          </Link>
          <Link href="/technologic/ast" className="mh-pcard mh-card mh-reveal">
            <img src="/brand/ast-mark-white.png" alt="AST" className="mh-tl-mark" width={56} height={30} />
            <div className="mh-pcard__text">
              <div className="mh-pcard__tag">AST</div>
              <h3>Aros Studio Tokenomics</h3>
              <p>{t.ast}</p>
            </div>
            <span className="mh-ghost">
              <span>{strip(t.go)}</span>
              <Arrow />
            </span>
          </Link>
          <Link href="/technologic/afc" className="mh-pcard mh-card mh-reveal">
            <img src="/brand/afc-mark-white.png" alt="AFC" className="mh-tl-mark" width={56} height={32} />
            <div className="mh-pcard__text">
              <div className="mh-pcard__tag">AFC</div>
              <h3>Aros Financial Core</h3>
              <p>{t.afc}</p>
            </div>
            <span className="mh-ghost">
              <span>{strip(t.go)}</span>
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
