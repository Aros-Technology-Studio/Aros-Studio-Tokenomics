import type { ReactNode } from 'react';
import { EventStream, PixelMark } from './event-stream';

/**
 * Hero in the Sluice template look: a dot-matrix event stream band across the
 * top, then a pixel kicker, a very large headline whose last line (or last word)
 * takes the accent colour, and the lead with the calls to action.
 */
export function accentLast(lines: string[]): ReactNode[] {
  if (lines.length > 1) {
    return lines.map((l, i) => (
      <span key={i} className={i === lines.length - 1 ? 'sl-acc' : undefined}>
        {l}
        {i < lines.length - 1 ? ' ' : ''}
      </span>
    ));
  }
  const words = (lines[0] ?? '').split(' ');
  if (words.length < 2) return [<span key="0">{lines[0]}</span>];
  return [
    <span key="0">{words.slice(0, -1).join(' ')} </span>,
    <span key="1" className="sl-acc">
      {words[words.length - 1]}
    </span>,
  ];
}

export function SluiceKicker({ children }: { children: ReactNode }) {
  return (
    <div className="sl-kicker">
      <PixelMark />
      <span>{children}</span>
    </div>
  );
}

export function SluiceHero({
  kicker,
  headline,
  body,
  actions,
}: {
  kicker?: string;
  headline: string[];
  body?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="sl-hero">
      <div className="sl-hero__stream">
        <EventStream />
      </div>
      <div className="sl-hero__copy">
        {kicker ? <SluiceKicker>{kicker}</SluiceKicker> : null}
        <h1 className="sl-hero__h1">{accentLast(headline)}</h1>
        {body || actions ? (
          <div className="sl-hero__row">
            {body ? <div className="sl-hero__body">{body}</div> : <div />}
            {actions ? <div className="sl-hero__ctas">{actions}</div> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
