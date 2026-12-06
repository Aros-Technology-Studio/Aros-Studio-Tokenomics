import type { ReactNode } from 'react';
import type { ContentPack, PackCard, PackSection } from '../../lib/content-pack';
import { Inline } from '../ui/rich-text';
import { CtaLink, Section } from '../ui/pack-page';
import { Fade, HoleGlyph, Lines } from '../horizon/kit';

/**
 * Building blocks of the single landing page (owner direction 2026-12-03):
 * the Kerrfield template's section shapes, filled only with portal copy.
 * Every "open more" is a native <details>, so it works without JavaScript.
 */

const pad = (n: number) => String(n).padStart(2, '0');

/** Section head: numbered kicker, two-line heading on the left, lead on the right. */
export function LpHead({ n, kicker, heading, lead }: { n: number; kicker: string; heading: string[]; lead?: ReactNode }) {
  return (
    <div className="lp-head">
      <div>
        <Fade>
          <div className="mh-kicker">
            {pad(n)} · {kicker}
          </div>
        </Fade>
        <Lines as="h2" className="lp-head__h" lines={heading} />
      </div>
      {lead ? (
        <Fade delay={0.15}>
          <p className="lp-head__lead">{lead}</p>
        </Fade>
      ) : null}
    </div>
  );
}

/** "Measured, not claimed" rows: tag + title, opening to the body. */
export function LpRows({ cards, open }: { cards: PackCard[]; open?: string }) {
  return (
    <div className="lp-rows">
      {cards.map((c, i) => (
        <details key={c.id} className="lp-row mh-reveal">
          <summary>
            <span className="lp-row__n">{pad(i + 1)}</span>
            <span className="lp-row__t">
              {c.tag ? <span className="lp-row__tag">{c.tag}</span> : null}
              <span className="lp-row__title">{c.title}</span>
            </span>
            <span className="lp-row__bar" aria-hidden="true">
              <i />
            </span>
            <span className="lp-plus" aria-label={open ?? 'Open'} />
          </summary>
          {c.body ? (
            <div className="lp-row__body">
              <p>
                <Inline text={c.body} />
              </p>
              {c.button_label && c.button_href ? <CtaLink href={c.button_href} label={c.button_label} /> : null}
            </div>
          ) : null}
        </details>
      ))}
    </div>
  );
}

/** A plain list of sections, numbered from `start`. */
export function LpSections({ sections, start = 1 }: { sections: PackSection[]; start?: number }) {
  return (
    <>
      {sections.map((s, i) => (
        <Section key={s.id} section={s} n={start + i} />
      ))}
    </>
  );
}

/** The "open more" drawer under a landing section. */
export function LpMore({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="lp-more">
      <summary>
        <span>{label}</span>
        <span className="lp-plus" aria-hidden="true" />
      </summary>
      <div className="lp-more__body">{children}</div>
    </details>
  );
}

/** Safety-style cards: line art, title, body. */
export function LpCards({ cards }: { cards: PackCard[] }) {
  const art = [
    <g key="a" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="60" cy="60" r="44" /><circle cx="60" cy="60" r="28" /><circle cx="60" cy="60" r="12" /><path d="M60 4v24M60 92v24M4 60h24M92 60h24" /></g>,
    <g key="b" fill="none" stroke="currentColor" strokeWidth="1"><path d="M60 10 L100 24 V58 C100 84 82 102 60 112 C38 102 20 84 20 58 V24 Z" /><path d="M42 60l12 12 24-26" /></g>,
    <g key="c" fill="none" stroke="currentColor" strokeWidth="1"><rect x="30" y="18" width="60" height="84" rx="4" /><rect x="22" y="26" width="60" height="84" rx="4" /><path d="M34 50h36M34 62h36M34 74h24" /></g>,
    <g key="d" fill="none" stroke="currentColor" strokeWidth="1"><path d="M10 110 L110 10" strokeDasharray="3 4" /><path d="M10 110 C 40 96, 70 56, 110 14" /><path d="M10 10v100h100" /></g>,
    <g key="e" fill="none" stroke="currentColor" strokeWidth="1"><ellipse cx="60" cy="60" rx="54" ry="16" /><circle cx="60" cy="60" r="22" /></g>,
  ];
  return (
    <div className="lp-cards" data-count={cards.length}>
      {cards.map((c, i) => (
        <article key={c.id} className="lp-card mh-card mh-reveal">
          <svg width="64" height="64" viewBox="0 0 120 120" aria-hidden="true" className="mh-draw lp-card__art">
            {art[i % art.length]}
          </svg>
          <div className="lp-card__text">
            {c.tag ? <div className="lp-card__tag">{c.tag}</div> : null}
            <h3>{c.title}</h3>
            {c.body ? (
              <p>
                <Inline text={c.body} />
              </p>
            ) : null}
          </div>
          {c.button_label && c.button_href ? <CtaLink href={c.button_href} label={c.button_label} /> : null}
        </article>
      ))}
    </div>
  );
}

/** Pricing-style tiers from a list of "**Name** — text" bullets. */
export function LpTiers({ items, featured = 0 }: { items: string[]; featured?: number }) {
  return (
    <div className="lp-tiers">
      {items.map((b, i) => {
        const m = /^\*\*(.+?)\*\*\s*[—-]\s*(.*)$/.exec(b);
        const name = m ? m[1] : '';
        const text = m ? m[2] : b;
        return (
          <article key={i} className="lp-tier mh-reveal" data-featured={i === featured ? 'true' : 'false'}>
            <div className="lp-tier__tag">{pad(i + 1)}</div>
            <h3>{name}</h3>
            <p>
              <Inline text={text} />
            </p>
          </article>
        );
      })}
    </div>
  );
}

/** Status rows: bold label left, text right (template's "stream" log rows). */
export function LpLog({ items }: { items: string[] }) {
  return (
    <div className="lp-log">
      {items.map((b, i) => {
        const m = /^\*\*(.+?)\*\*\s*[—-]\s*(.*)$/.exec(b);
        return (
          <div key={i} className="lp-log__row mh-reveal">
            <span className="lp-log__k">{m ? m[1] : pad(i + 1)}</span>
            <span className="lp-log__v">
              <Inline text={m ? m[2] : b} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** "From the lab" cards with a black hole thumbnail. */
export function LpLab({ cards }: { cards: (PackCard & { img: string })[] }) {
  return (
    <div className="lp-lab">
      {cards.map((c) => (
        <a key={c.id} className="lp-lab__card mh-reveal" href={c.button_href ?? '#'}>
          <span className="lp-lab__img" style={{ backgroundImage: `url(${c.img})` }} />
          {c.tag ? <span className="lp-lab__tag">{c.tag}</span> : null}
          <h3>{c.title}</h3>
          {c.body ? (
            <p>
              <Inline text={c.body} />
            </p>
          ) : null}
        </a>
      ))}
    </div>
  );
}

/** Bottom email block ("Ask it something hard" in the template): opens the visitor's mail app. */
export function LpMail({
  n,
  kicker,
  heading,
  lead,
  email,
  placeholder,
  button,
}: {
  n: number;
  kicker: string;
  heading: string[];
  lead?: ReactNode;
  email: string;
  placeholder: string;
  button: string;
}) {
  return (
    <div className="lp-mail">
      <div>
        <div className="mh-kicker">
          {pad(n)} · {kicker}
        </div>
        <Lines as="h2" className="lp-head__h" lines={heading} />
        {lead ? <p className="lp-mail__lead">{lead}</p> : null}
      </div>
      <form className="lp-mail__form" action={`mailto:${email}`} method="post" encType="text/plain">
        <input name="message" type="text" placeholder={placeholder} aria-label={placeholder} />
        <button type="submit" className="mh-btn mh-btn--sm">
          <span>{button}</span>
          <span className="mh-dot" />
        </button>
      </form>
    </div>
  );
}

/** Closing wordmark with the hole sitting on it, as in the template footer. */
export function LpWordmark({ text }: { text: string }) {
  return (
    <div className="lp-wordmark" aria-hidden="true">
      <span>{text}</span>
      <HoleGlyph size={150} style={{ position: 'absolute', left: '62%', top: '-8%' }} />
    </div>
  );
}

export const sectionsOf = (pack: ContentPack, ids?: string[]) =>
  pack.sections.filter((s) => !ids || ids.includes(s.id));
export const cardsOf = (pack: ContentPack, prefix?: string) =>
  pack.cards.filter((c) => !prefix || c.id.startsWith(prefix));
export const bulletsOf = (pack: ContentPack, id: string) => pack.sections.find((s) => s.id === id)?.bullets ?? [];
