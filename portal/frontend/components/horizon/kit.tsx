'use client';

/**
 * Small parts of the Kerrfield UI kit (template MhUI): headings whose lines
 * fall into place, groups that fade up, a word-by-word statement and the
 * black-hole glyph. The hidden state is armed only on the client, below the
 * fold, with motion allowed — otherwise the content is simply there.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** In view, with a polling fallback (hidden tabs never emit scroll events). */
function useInView(ref: React.RefObject<HTMLElement | null>, margin = 0.85) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const check = () => {
      if (done) return;
      const r = el.getBoundingClientRect();
      if (r.top < (window.innerHeight || 800) * margin && r.bottom > 0) {
        setSeen(true);
        done = true;
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const iv = window.setInterval(check, 250);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      window.clearInterval(iv);
    };
  }, [ref, margin]);
  return seen;
}

/** Arm the hidden state only when the element starts below the fold. */
function useArmed(ref: React.RefObject<HTMLElement | null>, margin: number) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    if (el.getBoundingClientRect().top > (window.innerHeight || 800) * margin) setArmed(true);
  }, [ref, margin]);
  return armed;
}

/** Heading split into lines that fall in (stretched, blurred, then settle). */
export function Lines({
  lines,
  as: Tag = 'h2',
  className = '',
  style,
  delay = 0,
}: {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'div' | 'p';
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const seen = useInView(ref, 0.9);
  const armed = useArmed(ref, 0.9);
  const state = armed ? (seen ? 'mh-in' : 'mh-pre') : '';
  return (
    <Tag ref={ref} className={`${className} ${state}`} style={{ margin: 0, textWrap: 'balance', ...style } as CSSProperties}>
      {lines.map((l, i) => (
        <span key={i} className="mh-mask">
          <span className="mh-line" style={{ animationDelay: `${delay + i * 0.12}s` }}>
            {l}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Group that fades up once in view. */
export function Fade({ children, delay = 0, className = '', style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.92);
  const armed = useArmed(ref, 0.92);
  return (
    <div ref={ref} className={`${className} ${armed && !seen ? 'mh-pre' : ''}`} style={style}>
      <div className="mh-fade" style={{ transitionDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}

/** Small CSS black hole: dark disc, thin photon ring, tilted disk line. */
export function HoleGlyph({ size = 22, style }: { size?: number; style?: CSSProperties }) {
  const s = size;
  return (
    <span aria-hidden="true" className="mh-glyph" style={{ width: s, height: s, ...style }}>
      <span
        style={{
          position: 'absolute',
          left: -s * 0.35,
          right: -s * 0.35,
          top: '50%',
          height: Math.max(1, s * 0.07),
          marginTop: -Math.max(0.5, s * 0.035),
          background: 'linear-gradient(90deg, transparent, #ECE8E1 30%, #fff 50%, #ECE8E1 70%, transparent)',
          borderRadius: 4,
          opacity: 0.85,
          filter: 'blur(.3px)',
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: '#030304',
          boxShadow: `0 0 0 ${Math.max(1, s * 0.05)}px rgba(236,232,225,.9), 0 0 ${s * 0.6}px rgba(236,232,225,.35)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          left: -s * 0.12,
          right: -s * 0.12,
          top: '50%',
          height: s * 0.5,
          marginTop: -s * 0.02,
          borderRadius: '0 0 50% 50%',
          borderBottom: `${Math.max(1, s * 0.05)}px solid rgba(236,232,225,.55)`,
          opacity: 0.8,
        }}
      />
    </span>
  );
}

/**
 * Statement (template "MhStatement"): the text lights up word by word as the
 * section crosses the screen; a black-hole glyph turns with the scroll.
 */
export function Statement({ kicker, text, glyphAfter }: { kicker: string; text: string; glyphAfter?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(true);
  useEffect(() => {
    setStill(reducedMotion());
    let raf = 0;
    const calc = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const v = clamp((vh - r.top) / (vh + r.height));
      setP((o) => (Math.abs(o - v) > 0.0005 ? v : o));
    };
    const loop = () => {
      calc();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const words = text.split(/\s+/).filter(Boolean);
  const k = seg(p, 0.18, 0.62) * (words.length + 6);
  return (
    <section ref={ref} className="mh-statement" aria-label={kicker}>
      <div className="mh-statement__grid">
        <div className="mh-kicker mh-statement__kicker">{kicker}</div>
        <p className="mh-statement__text">
          {words.map((wd, i) => (
            <span key={i}>
              <span style={{ opacity: still ? 1 : 0.16 + 0.84 * clamp(k - i), transition: 'opacity .25s linear' }}>{wd}</span>{' '}
              {glyphAfter === i && (
                <span className="mh-statement__glyph" style={{ transform: `rotate(${p * 90}deg)` }}>
                  <HoleGlyph size={38} />{' '}
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
