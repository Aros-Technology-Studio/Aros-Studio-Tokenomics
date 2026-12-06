'use client';

/**
 * Home hero (Kerrfield template "HorizonHero"): a live black hole whose gravity
 * bends the brand name behind it. Intro: one point of light, then gravity
 * switches on and the name wraps into an Einstein ring. Scroll: you fall in.
 * Pointer: slide the lens across the name. Press and hold (or Space): deepen.
 * The site header stays the navigation; this component draws no nav of its own.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import {
  createHorizon,
  drawTextSheet,
  DEFAULT_STATE,
  type HorizonState,
  type HorizonRenderer,
} from '../../lib/horizon/core';

const DISPLAY = `"Instrument Sans", "Inter", system-ui, sans-serif`;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const eInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eOut = (x: number) => 1 - Math.pow(1 - x, 3);
const eOutQuint = (x: number) => 1 - Math.pow(1 - x, 5);
const eIn = (x: number) => x * x * x;

function heroState(t: number, p: number, mx: number, my: number, aspect: number, intro: boolean, boost = 0): HorizonState {
  const it = intro ? t : 99;
  const s: HorizonState = {
    ...DEFAULT_STATE,
    textOff: [0, 0],
    tint: [...DEFAULT_STATE.tint] as HorizonState['tint'],
    warm: [...DEFAULT_STATE.warm] as HorizonState['warm'],
  };
  s.t = t + 40;
  s.mass = eInOut(seg(it, 0.9, 3.4));
  s.diskOut = 3.35 + 9.9 * eOut(seg(it, 0.5, 3.6));
  s.diskGain = 0.25 + 0.75 * eOut(seg(it, 0.15, 1.6));
  s.textAlpha = eOut(seg(it, 0.35, 1.5));
  s.particleGain = eOut(seg(it, 1.8, 3.8));
  s.starGain = eOut(seg(it, 0.6, 2.4));
  s.fade = eOut(seg(it, 0.0, 0.7));
  const portrait = aspect < 1;
  s.camDist = (portrait ? 40 : 31) + 9 * (1 - eOutQuint(seg(it, 0.2, 4.2)));
  s.fovY = portrait ? 0.9 : 0.62;
  s.shiftY = portrait ? 0.42 : 0.17;
  const fp = eIn(clamp(p));
  s.camDist = s.camDist - (s.camDist - 4.2) * fp;
  s.camElev = 0.085 - 0.05 * fp + my * 0.03;
  s.camAz = mx * 0.07;
  s.shiftY = s.shiftY * (1 - eInOut(clamp(p * 1.2)));
  s.textAlpha *= 1 - seg(p, 0.35, 0.7);
  s.fade *= 1 - eIn(seg(p, 0.72, 1.0));
  s.textOff = [mx * 2.6, -my * 1.5];
  s.textScale = portrait ? 0.95 : 0.62;
  s.bloom = 0.6 + 0.25 * boost;
  s.exposure = 0.95 + 0.12 * boost;
  s.mass *= 1 + 0.55 * boost;
  s.camDist -= 5 * boost * (1 - fp);
  s.spin = 1 + 1.6 * boost;
  return s;
}

type Props = {
  /** The name lensed around the hole. */
  lensedText: string;
  /** Small mono label above the headline. */
  kicker?: string;
  /** Headline lines. */
  headline: string[];
  body?: ReactNode;
  actions?: ReactNode;
  holdHint?: string;
  scrollHint?: string;
};

export function HorizonHero({
  lensedText,
  kicker,
  headline,
  body,
  actions,
  holdHint = 'Hold to deepen',
  scrollHint = 'Scroll to fall in',
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const distRef = useRef<HTMLSpanElement>(null);
  const massRef = useRef<HTMLSpanElement>(null);
  const incRef = useRef<HTMLSpanElement>(null);
  const curRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const root = rootRef.current;
    const ui = uiRef.current;
    if (!canvas || !stage || !root || !ui) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const intro = !reduced;
    const R: HorizonRenderer | null = createHorizon(canvas);
    if (!R) {
      ui.style.opacity = '1';
      return;
    }
    let raf = 0;
    let alive = true;
    let introT0 = performance.now();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, px: -100, py: -100, cx: -100, cy: -100, inside: false };
    const hold = { v: 0, vel: 0, target: 0 };
    let size = { w: 0, h: 0 };

    const fit = () => {
      const w = stage.offsetWidth;
      const h = stage.offsetHeight;
      if (w < 2 || h < 2) return false;
      if (w !== size.w || h !== size.h) {
        size = { w, h };
        R.resize(w, h, window.devicePixelRatio || 1);
      }
      return true;
    };
    const scrollP = () => {
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight || size.h;
      return clamp(-r.top / Math.max(1, r.height - vh));
    };
    const applyUI = (t: number, p: number, s: HorizonState) => {
      const inA = intro ? eOut(seg(t, 2.4, 3.6)) : 1;
      ui.style.opacity = String(inA * (1 - seg(p, 0.05, 0.4)));
      const h1 = h1Ref.current;
      if (h1) {
        // spaghettification: the headline stretches toward the hole as you fall
        const q = eIn(seg(p, 0.02, 0.5));
        h1.style.transform = `translateY(${-q * 180}px) scaleY(${1 + q * 2.4}) scaleX(${1 - q * 0.35})`;
        h1.style.filter = q > 0.001 ? `blur(${q * 6}px)` : 'none';
      }
      if (massRef.current) massRef.current.textContent = s.mass.toFixed(2);
      if (incRef.current) incRef.current.textContent = (90 - (s.camElev * 180) / Math.PI).toFixed(1);
      if (distRef.current) distRef.current.textContent = s.camDist.toFixed(1).padStart(4, '0');
    };
    const frame = (t: number, p: number, mx: number, my: number) => {
      if (!fit()) return;
      const s = heroState(t, p, mx, my, size.w / size.h, intro, hold.v);
      if (reduced) s.spin = 0.15;
      R.render(s);
      applyUI(t, p, s);
    };

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      mouse.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      mouse.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      mouse.px = e.clientX - r.left;
      mouse.py = e.clientY - r.top;
      mouse.inside = e.pointerType === 'mouse' && mouse.px >= 0 && mouse.py >= 0 && mouse.px <= r.width && mouse.py <= r.height;
      const tgt = e.target as HTMLElement | null;
      if (curRef.current) curRef.current.dataset.hot = tgt?.closest?.('a,button') ? '1' : '0';
    };
    const interactive = (e: Event) => !!(e.target as HTMLElement | null)?.closest?.('a,button,input');
    const onDown = (e: PointerEvent) => {
      if (interactive(e) || e.button !== 0) return;
      hold.target = 1;
    };
    const onUp = () => {
      hold.target = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.target !== stage) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        hold.target = e.type === 'keydown' ? 1 : 0;
      }
    };

    frame(0, 0, 0, 0);
    const startup = async () => {
      try {
        await Promise.race([document.fonts.load(`500 200px "Instrument Sans"`), new Promise((r) => setTimeout(r, 2500))]);
      } catch {
        /* fonts API unavailable: draw with the fallback face */
      }
      if (!alive) return;
      R.setText(drawTextSheet([lensedText], DISPLAY, 400, -0.03));
      introT0 = performance.now();
      window.addEventListener('pointermove', onMove, { passive: true });
      stage.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      stage.addEventListener('keydown', onKey);
      stage.addEventListener('keyup', onKey);
      let last = performance.now();
      const loop = (now: number) => {
        if (!alive) return;
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        // critically damped spring toward the pointer
        const k = 26;
        const c = 2 * Math.sqrt(k) * 0.92;
        mouse.vx += (k * (mouse.tx - mouse.x) - c * mouse.vx) * dt;
        mouse.vy += (k * (mouse.ty - mouse.y) - c * mouse.vy) * dt;
        mouse.x += mouse.vx * dt;
        mouse.y += mouse.vy * dt;
        // hold spring, slightly underdamped so the release breathes
        const hk = 18;
        const hc = 2 * Math.sqrt(hk) * 0.8;
        hold.vel += (hk * (hold.target - hold.v) - hc * hold.vel) * dt;
        hold.v = clamp(hold.v + hold.vel * dt, -0.1, 1.15);
        // lensing cursor: a ring that squashes tangentially near the hole
        const cur = curRef.current;
        if (cur) {
          mouse.cx += (mouse.px - mouse.cx) * Math.min(1, dt * 22);
          mouse.cy += (mouse.py - mouse.cy) * Math.min(1, dt * 22);
          const aspect = size.w / Math.max(1, size.h);
          const hx = size.w * 0.5;
          const hy = size.h * (0.5 - (aspect < 1 ? 0.42 : 0.17) * 0.5);
          const dx = mouse.cx - hx;
          const dy = mouse.cy - hy;
          const near = clamp(1 - Math.hypot(dx, dy) / (size.h * 0.42));
          const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
          const hs = 1 - 0.45 * hold.v;
          cur.style.opacity = mouse.inside && scrollP() < 0.3 ? '1' : '0';
          cur.style.transform = `translate(${mouse.cx}px, ${mouse.cy}px) rotate(${ang}deg) scale(${(1 - 0.45 * near * near) * hs}, ${(1 + 0.9 * near * near) * hs})`;
        }
        const r = root.getBoundingClientRect();
        if (r.bottom < -50 || r.top > (window.innerHeight || 900) + 50) return;
        frame((now - introT0) / 1000, scrollP(), mouse.x, mouse.y);
      };
      raf = requestAnimationFrame(loop);
    };
    void startup();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('keydown', onKey);
      stage.removeEventListener('keyup', onKey);
      R.dispose();
    };
  }, [lensedText]);

  return (
    <div ref={rootRef} className="mh-hero">
      <div
        ref={stageRef}
        className="mh-hero__stage"
        tabIndex={0}
        aria-label={`${lensedText}: live black hole. Hold Space to deepen.`}
      >
        <canvas ref={canvasRef} className="mh-hero__canvas" aria-hidden="true" />
        <div ref={curRef} className="mh-hero__cursor" aria-hidden="true" />
        <span className="mh-sr">{lensedText}</span>
        <div ref={uiRef} className="mh-hero__ui">
          <div className="mh-hero__frame" aria-hidden="true" />
          {(['tl', 'tr', 'br', 'bl'] as const).map((c) => (
            <svg key={c} className={`mh-hero__tick mh-hero__tick--${c}`} viewBox="0 0 14 14" aria-hidden="true">
              <path d="M0.5 14 V0.5 H14" fill="none" stroke="currentColor" strokeOpacity=".7" strokeWidth="1" />
            </svg>
          ))}
          <div className="mh-hero__telemetry mh-mono" aria-hidden="true">
            <div>
              Distance <span ref={distRef}>26.0</span> r<sub>s</sub>
            </div>
            <div>
              Mass <span ref={massRef}>1.00</span> M
            </div>
            <div>
              Inclination <span ref={incRef}>85.1</span>°
            </div>
          </div>
          <div className="mh-hero__block">
            <div className="mh-hero__main">
              {kicker && <div className="mh-kicker mh-hero__kicker">{kicker}</div>}
              <h1 ref={h1Ref} className="mh-hero__h1">
                {headline.map((l, i) => (
                  <span key={i}>{l}</span>
                ))}
              </h1>
            </div>
            {(body || actions) && (
              <div className="mh-hero__side">
                {body && <div className="mh-hero__body">{body}</div>}
                {actions && <div className="mh-hero__ctas">{actions}</div>}
              </div>
            )}
          </div>
          <div className="mh-hero__bar mh-mono" aria-hidden="true">
            <span className="mh-hero__fallcue" />
            <span className="mh-hero__hint">{holdHint} · </span>
            {scrollHint}
          </div>
        </div>
      </div>
    </div>
  );
}
