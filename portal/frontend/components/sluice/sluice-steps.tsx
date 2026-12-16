'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { EventStream } from './event-stream';
import { SluiceKicker, accentLast } from './sluice-hero';

/**
 * "How it works" in the Sluice template look: section head (kicker, heading
 * with the accent on the last line, lead on the right), numbered stage tabs
 * that advance on their own, and a dot-matrix stream underneath.
 */
export function SluiceSteps({
  kicker,
  heading,
  lead,
  stages,
}: {
  kicker: string;
  heading: string[];
  lead?: ReactNode;
  stages: { name: string }[];
}) {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setOn((i) => (i + 1) % stages.length), 1800);
    return () => window.clearInterval(id);
  }, [stages.length]);
  return (
    <section className="sl-sec sl-steps">
      <div className="sl-sec__head">
        <div>
          <SluiceKicker>{kicker}</SluiceKicker>
          <h2 className="sl-h2">{accentLast(heading)}</h2>
        </div>
        {lead ? <p className="sl-sec__lead">{lead}</p> : null}
      </div>
      <div className="sl-steps__tabs" role="list">
        {stages.map((s, i) => (
          <button key={s.name} type="button" role="listitem" className="sl-steps__tab" data-on={i === on ? '1' : '0'} onClick={() => setOn(i)}>
            <span className="sl-steps__n">{String(i + 1).padStart(2, '0')}</span>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="sl-steps__stream">
        <EventStream lanes={24} pinch={140} speed={18} noise={120} arc={false} seed={41} />
      </div>
    </section>
  );
}

/** A full-width stream band, used under closing sections. */
export function SluiceBand({ height = 360 }: { height?: number }) {
  return (
    <div className="sl-band" style={{ height }}>
      <EventStream />
    </div>
  );
}
