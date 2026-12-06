import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ContentPack, PackCard, PackSection } from '../../lib/content-pack';
import { Inline } from './rich-text';
import { PageHero } from '../sluice/page-hero';
import { Fade, HoleGlyph, Lines } from '../horizon/kit';

/**
 * Public page rendered from a content pack, in the Kerrfield template look
 * (owner direction 2026-12-03 — "the same as the home page"):
 *   hero    → live black hole with the page name lensed behind it
 *   section → two columns: sticky number + title on the left, text on the right
 *   cards   → kit cards with line art that draws in as they arrive
 *   doors   → closing card(s) with the calls to action
 * Copy comes from the pack unchanged.
 */

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M0 5h12.5M8.5 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function CtaLink({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  const inner = primary ? (
    <>
      <span>{label}</span>
      <span className="mh-dot" />
    </>
  ) : (
    <>
      <span>{label}</span>
      <Arrow />
    </>
  );
  const cls = primary ? 'mh-btn' : 'mh-ghost';
  if (isExternal(href)) {
    return (
      <a className={cls} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

/* Line art for cards (template safety cards), drawn in as the card arrives. */
const ART: ((c: string) => ReactNode)[] = [
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <circle cx="60" cy="60" r="44" />
      <circle cx="60" cy="60" r="28" />
      <circle cx="60" cy="60" r="12" />
      <path d="M60 4v24M60 92v24M4 60h24M92 60h24" />
    </g>
  ),
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <path d="M10 110 L110 10" strokeDasharray="3 4" />
      <path d="M10 110 C 40 96, 70 56, 110 14" />
      <path d="M10 10v100h100" />
    </g>
  ),
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <rect x="30" y="18" width="60" height="84" rx="4" />
      <rect x="22" y="26" width="60" height="84" rx="4" />
      <path d="M34 50h36M34 62h36M34 74h24" />
    </g>
  ),
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <path d="M60 10 L100 24 V58 C100 84 82 102 60 112 C38 102 20 84 20 58 V24 Z" />
      <path d="M42 60l12 12 24-26" />
    </g>
  ),
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <ellipse cx="60" cy="60" rx="54" ry="16" />
      <circle cx="60" cy="60" r="22" />
      <path d="M38 64 C 46 84, 74 84, 82 64" />
    </g>
  ),
  (c) => (
    <g fill="none" stroke={c} strokeWidth="1">
      <circle cx="22" cy="60" r="8" />
      <circle cx="60" cy="30" r="8" />
      <circle cx="60" cy="90" r="8" />
      <circle cx="98" cy="60" r="8" />
      <path d="M29 56 L53 34M29 64 L53 86M67 34 L91 56M67 86 L91 64" />
    </g>
  ),
];

export function Card({ card, index }: { card: PackCard; index: number }) {
  return (
    <article className="mh-pcard mh-card mh-reveal">
      <svg width="88" height="88" viewBox="0 0 120 120" aria-hidden="true" className="mh-draw">
        {ART[index % ART.length]('rgba(236,232,225,0.64)')}
      </svg>
      <div className="mh-pcard__text">
        {card.tag ? <div className="mh-pcard__tag">{card.tag}</div> : null}
        {card.title ? <h3>{card.title}</h3> : null}
        {card.body ? (
          <p>
            <Inline text={card.body} />
          </p>
        ) : null}
      </div>
      {card.button_label && card.button_href ? (
        <div className="mh-pcard__go">
          <CtaLink href={card.button_href} label={card.button_label} />
        </div>
      ) : null}
    </article>
  );
}

function groupFlow(flow: PackSection['flow']): { kind: 'p' | 'li'; items: string[] }[] {
  const out: { kind: 'p' | 'li'; items: string[] }[] = [];
  for (const f of flow) {
    const last = out[out.length - 1];
    if (f.kind === 'li' && last && last.kind === 'li') last.items.push(f.text);
    else out.push({ kind: f.kind, items: [f.text] });
  }
  return out;
}

export function Section({ section, n }: { section: PackSection; n: number }) {
  return (
    <section className="mh-psec" id={section.id}>
      <div className="mh-psec__grid">
        <div className="mh-psec__side">
          <div className="mh-kicker">{String(n).padStart(2, '0')}</div>
          {section.title ? <Lines as="h2" className="mh-psec__title" lines={[section.title]} /> : null}
          {section.lead ? (
            <p className="mh-psec__lead">
              <Inline text={section.lead} />
            </p>
          ) : null}
        </div>
        <div className="mh-psec__body">
          {groupFlow(section.flow).map((g, i) =>
            g.kind === 'p' ? (
              <p key={i} className="mh-psec__p mh-reveal">
                <Inline text={g.items[0]} />
              </p>
            ) : (
              <ul key={i} className="mh-psec__list">
                {g.items.map((b, j) => (
                  <li key={j} className="mh-row mh-reveal">
                    <span className="mh-psec__num">{String(j + 1).padStart(2, '0')}</span>
                    <span>
                      <Inline text={b} />
                    </span>
                  </li>
                ))}
              </ul>
            ),
          )}
          {section.callout ? (
            <p className="mh-psec__callout mh-reveal">
              <Inline text={section.callout} />
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function PackPage({
  pack,
  children,
  minimal = false,
  lens,
}: {
  pack: ContentPack;
  children?: ReactNode;
  /** Hero + card grids only; text sections and doors stay in the pack, unrendered. */
  minimal?: boolean;
  /** Short name lensed around the black hole (defaults to the page title). */
  lens?: string;
}) {
  const h = pack.hero;
  const title = h.h1 ?? pack.page;
  const hasPrimary = !!(h.cta_primary_label && h.cta_primary_href);
  const hasSecondary = !!(h.cta_secondary_label && h.cta_secondary_href);
  let sectionNo = 0;
  return (
    <div className="mh-pack">
      <PageHero
        lensedText={lens ?? title}
        kicker={h.eyebrow}
        headline={[title]}
        body={h.lead ? <Inline text={h.lead} /> : undefined}
        actions={
          hasPrimary || hasSecondary ? (
            <>
              {hasPrimary ? <CtaLink href={h.cta_primary_href!} label={h.cta_primary_label!} primary /> : null}
              {hasSecondary ? <CtaLink href={h.cta_secondary_href!} label={h.cta_secondary_label!} /> : null}
            </>
          ) : undefined
        }
      />

      {pack.blocks.map((b, i) => {
        if (b.kind === 'cards') {
          return (
            <section key={i} className="mh-pcards">
              <div className="mh-pcards__grid" data-count={Math.min(b.cards.length, 6)}>
                {b.cards.map((c, j) => (
                  <Card key={c.id} card={c} index={j} />
                ))}
              </div>
            </section>
          );
        }
        if (minimal) return null;
        sectionNo += 1;
        return <Section key={i} section={b.section} n={sectionNo} />;
      })}

      {children ? <section className="mh-pchildren">{children}</section> : null}

      {pack.doors.length && !minimal ? (
        <section className="mh-close" aria-label="Next steps">
          <div className="mh-close__doors" data-count={pack.doors.length}>
            {pack.doors.map((d, i) => (
              <div key={d.id} className="mh-close__card mh-card">
                <div className="mh-grain" />
                {i === 0 ? <HoleGlyph size={22} style={{ position: 'absolute', right: 56, top: 60 }} /> : null}
                <Fade>
                  <div className="mh-kicker">{h.eyebrow ?? title}</div>
                </Fade>
                {d.title ? <Lines as="h2" className="mh-close__h mh-close__h--door" lines={[d.title]} /> : null}
                {d.body ? (
                  <Fade delay={0.1}>
                    <p className="mh-close__p">
                      <Inline text={d.body} />
                    </p>
                  </Fade>
                ) : null}
                {d.button_label && d.button_href ? (
                  <Fade delay={0.2}>
                    <div className="mh-close__ctas">
                      <CtaLink href={d.button_href} label={d.button_label} primary />
                    </div>
                  </Fade>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
