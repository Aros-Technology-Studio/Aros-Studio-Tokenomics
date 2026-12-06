import Link from 'next/link';
import { HorizonHero } from '../components/horizon/horizon-hero';
import { HorizonOrbits } from '../components/horizon/horizon-orbits';
import { Fade, HoleGlyph, Lines, Statement } from '../components/horizon/kit';
import {
  LpCards,
  LpHead,
  LpLab,
  LpLog,
  LpMail,
  LpMore,
  LpRows,
  LpSections,
  LpTiers,
  LpWordmark,
  bulletsOf,
  cardsOf,
  sectionsOf,
} from '../components/landing/landing';
import { Card, CtaLink } from '../components/ui/pack-page';
import { Inline } from '../components/ui/rich-text';
import { SimulatorWindow } from '../components/ui/simulator-window';
import { loadContentPack } from '../lib/content-pack';
import { listPosts } from '../lib/blog';
import { getLocale } from '../lib/i18n/server';

/**
 * The portal as one landing page in the Kerrfield template's shape
 * (owner direction 2026-12-03): the former public pages are sections here,
 * and the deeper copy of each opens in place. Copy comes from the existing
 * home page, TECHNOlogic page, simulator page and content packs, unchanged.
 */
// Georgian: headings stay English, body copy and buttons translate (owner direction).
const COPY = {
  en: {
    enter: 'Enter the portal',
    how: 'How it works',
    gate: (
      <>
        No positive <strong>Proof of Transaction</strong> verdict, no value. There is no
        pre-mine and no free issuance — every AST token earns its place on NodeChain through
        the same confirmed path.
      </>
    ),
    records:
      'AST records already-confirmed institutional value as a living token — and NodeChain remembers every move of it.',
    tlLead: 'The lifecycle logic behind institutional assets — two engines under one method.',
    simLead:
      'One institutional process, two routes: how it runs today, and how it runs when the same institutions are connected through AFC. Illustrative model.',
    more: 'Read more',
    open: 'Open',
  },
  ka: {
    enter: 'პორტალში შესვლა',
    how: 'როგორ მუშაობს',
    gate: (
      <>
        დადებითი <strong>Proof of Transaction</strong> ვერდიქტის გარეშე ღირებულება არ
        არსებობს. არც წინასწარი გამოშვებაა და არც უფასო ემისია — ყოველი AST ტოკენი თავის
        ადგილს NodeChain-ზე ერთი და იმავე დადასტურებული გზით იმსახურებს.
      </>
    ),
    records:
      'AST უკვე დადასტურებულ ინსტიტუციურ ღირებულებას ცოცხალ ტოკენად აღრიცხავს — NodeChain კი მის ყოველ მოძრაობას იმახსოვრებს.',
    tlLead: 'ინსტიტუციური აქტივების სასიცოცხლო ციკლის ლოგიკა — ორი ძრავა, ერთი მეთოდი.',
    simLead:
      'ერთი ინსტიტუციური პროცესი, ორი მარშრუტი: როგორ მიმდინარეობს დღეს და როგორ — როცა იგივე ინსტიტუციები AFC-ით არიან დაკავშირებული. საილუსტრაციო მოდელი.',
    more: 'მეტის ნახვა',
    open: 'გახსნა',
  },
};

// The five steps of the PoT chain (same labels as the previous chain diagram).
const STAGES = [
  { name: 'process', radius: 12 },
  { name: 'proof · PoT', radius: 9.8 },
  { name: 'mint', radius: 7.6 },
  { name: 'commission', radius: 5.6 },
  { name: 'reserve', radius: 3.6 },
];

const RAIL = [
  ['01', 'How it works', '#how'],
  ['02', 'TECHNOlogic', '#technologic'],
  ['03', 'Institutions', '#institutions'],
  ['04', 'Simulator', '#simulator'],
  ['05', 'Investment', '#investment'],
  ['06', 'Resources', '#resources'],
  ['07', 'Contact', '#contact'],
] as const;

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
      <path d="M0 5h12.5M8.5 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export default async function LandingPage() {
  const locale = await getLocale();
  const t = COPY[locale];
  const ast = loadContentPack('technologic-ast', locale);
  const afc = loadContentPack('technologic-afc', locale);
  const inst = loadContentPack('institutions', locale);
  const inv = loadContentPack('investment', locale);
  const res = loadContentPack('resources', locale);
  const contact = loadContentPack('contact', locale);
  const posts = listPosts(locale).slice(0, 3);

  const labCards = [
    ...cardsOf(res)
      .filter((c) => ['r-ast', 'r-afc', 'r-wp'].includes(c.id))
      .map((c) => ({ ...c, img: `/landing/lab-${({ 'r-ast': 1, 'r-afc': 2, 'r-wp': 3 } as Record<string, number>)[c.id]}.jpg` })),
  ];
  const email = (contact.hero.cta_primary_href ?? 'mailto:info@arosstudio.com').replace(/^mailto:/, '').split('?')[0];

  return (
    <div className="lp">
      <nav className="lp-rail" aria-label="Sections">
        {RAIL.map(([n, label, href]) => (
          <a key={href} href={href}>
            <span>{n}</span>
            {label}
          </a>
        ))}
      </nav>

      <HorizonHero
        lensedText="Aros Studio"
        headline={['Any institutional asset', 'in any jurisdiction']}
        actions={
          <>
            <Link href="/login" className="mh-btn">
              <span>{t.enter}</span>
              <span className="mh-dot" />
            </Link>
            <a href="#how" className="mh-ghost">
              <span>{t.how}</span>
              <Arrow />
            </a>
          </>
        }
      />

      <Statement kicker="AST · NodeChain" text={t.records} glyphAfter={t.records.split(/\s+/).findIndex((w) => w.endsWith('—')) - 1} />

      <div id="how">
        <HorizonOrbits kicker={`01 · ${t.how}`} heading={['One gate. Every token,', 'the same five steps.']} lead={t.gate} stages={STAGES} />
      </div>

      {/* 02 · TECHNOlogic — AST and AFC as tabs, each opening its full page copy */}
      <section className="lp-sec" id="technologic">
        <LpHead n={2} kicker="TECHNOlogic" heading={['TECHNOlogic']} lead={t.tlLead} />
        <div className="lp-tabs">
          <input type="radio" name="tl" id="tl-ast" defaultChecked />
          <input type="radio" name="tl" id="tl-afc" />
          <div className="lp-tabs__bar" role="tablist">
            <label htmlFor="tl-ast">AST · Aros Studio Tokenomics</label>
            <label htmlFor="tl-afc">AFC · Aros Financial Core</label>
          </div>
          {[
            ['ast', ast],
            ['afc', afc],
          ].map(([id, pack]) => {
            const p = pack as typeof ast;
            return (
              <div key={id as string} className={`lp-tabs__panel lp-tabs__panel--${id}`}>
                <div className="lp-split">
                  <div>
                    <div className="lp-split__eyebrow">{p.hero.eyebrow}</div>
                    <h3 className="lp-split__h">{p.hero.h1}</h3>
                    {p.hero.lead ? (
                      <p className="lp-split__lead">
                        <Inline text={p.hero.lead} />
                      </p>
                    ) : null}
                    <div className="lp-split__ctas">
                      {p.hero.cta_primary_label && p.hero.cta_primary_href ? (
                        <CtaLink href={p.hero.cta_primary_href} label={p.hero.cta_primary_label} primary />
                      ) : null}
                    </div>
                  </div>
                  <LpRows cards={p.cards} open={t.open} />
                </div>
                <LpMore label={`${t.more} · ${p.hero.h1 ?? ''}`}>
                  <LpSections sections={p.sections} />
                </LpMore>
              </div>
            );
          })}
        </div>
      </section>

      {/* 03 · Institutions */}
      <section className="lp-sec" id="institutions">
        <LpHead n={3} kicker={inst.hero.eyebrow ?? 'Institutions'} heading={[inst.hero.h1 ?? 'Institutions']} lead={inst.hero.lead ? <Inline text={inst.hero.lead} /> : undefined} />
        <LpRows cards={cardsOf(inst)} open={t.open} />
        <div className="lp-ctas">
          {inst.hero.cta_primary_label && inst.hero.cta_primary_href ? <CtaLink href="#contact" label={inst.hero.cta_primary_label} primary /> : null}
        </div>
        <LpMore label={`${t.more} · ${inst.hero.h1 ?? ''}`}>
          <LpSections sections={sectionsOf(inst)} />
        </LpMore>
      </section>

      {/* 04 · Simulator ("Watch it think" in the template) */}
      <section className="lp-sec" id="simulator">
        <LpHead n={4} kicker="TECHNOlogic · Simulator" heading={['Settlement Simulator']} lead={t.simLead} />
        <div className="lp-demo">
          <SimulatorWindow src="/embed/settlement-simulator.html" title="settlement-simulator · illustrative model" />
        </div>
      </section>

      {/* 05 · Investment */}
      <section className="lp-sec" id="investment">
        <LpHead n={5} kicker={inv.hero.eyebrow ?? 'Investment'} heading={[inv.hero.h1 ?? 'Investment']} lead={inv.hero.lead ? <Inline text={inv.hero.lead} /> : undefined} />
        <LpCards cards={cardsOf(inv, 'diff-')} />
        <div className="lp-sub">
          <h3 className="lp-sub__h">{sectionsOf(inv, ['status'])[0]?.title}</h3>
          <LpLog items={bulletsOf(inv, 'status')} />
        </div>
        <div className="lp-sub">
          <h3 className="lp-sub__h">{sectionsOf(inv, ['participate'])[0]?.title}</h3>
          <LpTiers items={bulletsOf(inv, 'participate')} />
          {sectionsOf(inv, ['participate'])[0]?.callout ? (
            <p className="mh-psec__callout lp-callout">
              <Inline text={sectionsOf(inv, ['participate'])[0]!.callout!} />
            </p>
          ) : null}
        </div>
        <LpMore label={`${t.more} · ${inv.hero.h1 ?? ''}`}>
          <LpSections sections={sectionsOf(inv, ['problem', 'solution', 'model', 'risks'])} />
        </LpMore>
      </section>

      {/* 06 · Resources ("From the lab") */}
      <section className="lp-sec" id="resources">
        <LpHead n={6} kicker={res.hero.eyebrow ?? 'Resources'} heading={[res.hero.h1 ?? 'Resources']} />
        <LpLab cards={labCards} />
        <div className="lp-posts">
          {cardsOf(res)
            .filter((c) => ['r-dd', 'r-blog'].includes(c.id))
            .map((c, i) => (
              <Card key={c.id} card={c} index={i + 2} />
            ))}
          {posts.map((p) => (
            <a key={p.slug} className="lp-post mh-reveal" href={`/resources/blog/${p.slug}`}>
              <span className="lp-lab__tag">Blog</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
            </a>
          ))}
        </div>
        <LpMore label={`${t.more} · ${res.hero.h1 ?? ''}`}>
          <LpSections sections={sectionsOf(res)} />
        </LpMore>
      </section>

      {/* Closing line ("quote" in the template) */}
      <section className="lp-quote">
        <HoleGlyph size={26} style={{ margin: '0 auto 34px' }} />
        <Lines as="h2" className="lp-quote__h" lines={['Lifecycle logic for', 'institutional assets.']} />
        <Fade delay={0.2}>
          <div className="lp-quote__by mh-mono">Aros Studio</div>
        </Fade>
      </section>

      {/* 07 · Contact (email block) */}
      <section className="lp-sec" id="contact">
        <LpMail
          n={7}
          kicker={contact.hero.eyebrow ?? 'Contact'}
          heading={[contact.hero.h1 ?? 'Contact']}
          lead={contact.hero.lead ? <Inline text={contact.hero.lead} /> : undefined}
          email={email}
          placeholder={email}
          button={contact.hero.cta_primary_label ?? 'Email'}
        />
        <LpRows cards={cardsOf(contact)} open={t.open} />
        <LpMore label={contact.sections[0]?.title ?? t.more}>
          <LpSections sections={sectionsOf(contact)} />
        </LpMore>
      </section>

      <LpWordmark text="Aros Studio" />
    </div>
  );
}
