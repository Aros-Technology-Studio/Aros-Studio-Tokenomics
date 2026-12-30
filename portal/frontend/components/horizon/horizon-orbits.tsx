'use client';

/**
 * Pinned orbit section (Kerrfield template "HorizonOrbits"). Starts as a
 * top-down diagram of the disk with labelled orbits; as you scroll the camera
 * tips over, the diagram becomes the live black hole and a bright mote falls
 * inward orbit by orbit until it reaches the horizon.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import { createHorizon, DEFAULT_STATE, type HorizonState, type HorizonRenderer } from '../../lib/horizon/core';

const ACC = '#B9A9FF';
const INK = '#ECE8E1';
const GROUND = '#030304';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const eInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eOut = (x: number) => 1 - Math.pow(1 - x, 3);

export type OrbitStage = { name: string; radius: number; line?: ReactNode };

function orbitState(p: number, t: number, aspect: number): HorizonState {
  const s: HorizonState = {
    ...DEFAULT_STATE,
    textOff: [0, 0],
    tint: [...DEFAULT_STATE.tint] as HorizonState['tint'],
    warm: [...DEFAULT_STATE.warm] as HorizonState['warm'],
  };
  const tilt = eInOut(seg(p, 0.08, 0.78));
  s.t = t + 80;
  s.mass = 1;
  s.camElev = 1.5 - (1.5 - 0.1) * tilt;
  s.camDist = 44 - 16 * tilt;
  s.camAz = 0.35 * (1 - tilt);
  s.fovY = aspect < 1 ? 0.95 : 0.66;
  s.shiftX = aspect < 1 ? 0 : 0.3;
  s.shiftY = aspect < 1 ? 0.18 : 0.02;
  s.textAlpha = 0;
  s.diskOut = 14;
  s.diskGain = 0.32 + 0.6 * tilt;
  s.particleGain = 0.55 + 0.45 * tilt;
  s.starGain = 0.8;
  s.bloom = 0.6;
  s.exposure = 0.95;
  s.spin = 0.6;
  s.fade = eOut(seg(p, 0.0, 0.08)) * (1 - seg(p, 0.96, 1));
  return s;
}

const pad2 = (i: number) => String(i + 1).padStart(2, '0');

type Props = {
  kicker: string;
  heading: string[];
  lead?: ReactNode;
  stages: OrbitStage[];
  label?: string;
};

export function HorizonOrbits({ kicker, heading, lead, stages, label = 'How it works' }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const root = rootRef.current;
    if (!canvas || !stage || !root) return;
    const R: HorizonRenderer | null = createHorizon(canvas, { particles: 4200 });
    if (!R) return;
    let alive = true;
    let raf = 0;
    let size = { w: 0, h: 0 };
    const t0 = performance.now();
    const N = stages.length;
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
      return clamp(-r.top / Math.max(1, r.height - (window.innerHeight || size.h)));
    };
    const frame = (t: number, p: number) => {
      if (!fit()) return;
      const s = orbitState(p, t, size.w / size.h);
      R.render(s);
      const sp = seg(p, 0.12, 0.92) * N;
      const active = Math.min(N - 1, Math.floor(sp));
      const tilt = eInOut(seg(p, 0.08, 0.78));
      const svg = svgRef.current;
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${size.w} ${size.h}`);
        const paths = svg.querySelectorAll<SVGPathElement>('path[data-orbit]');
        const tags = svg.querySelectorAll<SVGGElement>('g[data-tag]');
        const dots = svg.querySelectorAll<SVGCircleElement>('circle[data-q]');
        stages.forEach((st, i) => {
          let d = '';
          for (let k = 0; k <= 72; k++) {
            const a = (k / 72) * Math.PI * 2;
            const pr = R.project(s, [Math.cos(a) * st.radius, 0, Math.sin(a) * st.radius]);
            d += (k ? 'L' : 'M') + (pr[0] * size.w).toFixed(1) + ' ' + (pr[1] * size.h).toFixed(1);
          }
          const on = i === active;
          const path = paths[i];
          if (path) {
            path.setAttribute('d', d);
            path.setAttribute('stroke', on ? ACC : INK);
            path.setAttribute('stroke-opacity', String((on ? 1 : 0.4) * (1 - 0.7 * tilt)));
            path.setAttribute('stroke-width', on ? '1.5' : '1');
            path.setAttribute('stroke-dasharray', on ? '0' : '1 4');
          }
          const tag = tags[i];
          if (tag) {
            const la = -0.55 + i * 0.12;
            const pr = R.project(s, [Math.cos(la) * st.radius, 0, Math.sin(la) * st.radius]);
            tag.setAttribute('transform', `translate(${(pr[0] * size.w).toFixed(1)} ${(pr[1] * size.h).toFixed(1)})`);
            tag.style.opacity = String((on ? 1 : 0.45) * (1 - 0.6 * tilt));
          }
        });
        // the mote spirals inward, orbit by orbit
        const qi = clamp(sp / N);
        const rOuter = stages[0].radius + 2;
        const rInner = 1.6;
        dots.forEach((c, j) => {
          const rj = rOuter + (rInner - rOuter) * clamp(qi - j * 0.018);
          const aj = t * 0.35 + (1 / Math.sqrt(rj)) * 9 - j * 0.09;
          const pr = R.project(s, [Math.cos(aj) * rj, 0, Math.sin(aj) * rj]);
          c.setAttribute('cx', (pr[0] * size.w).toFixed(1));
          c.setAttribute('cy', (pr[1] * size.h).toFixed(1));
          c.setAttribute('opacity', String((1 - j / dots.length) * (qi > 0.995 ? 0 : 1)));
        });
      }
      const copy = copyRef.current;
      if (copy) {
        copy.querySelectorAll<HTMLElement>('[data-stage]').forEach((k, i) => {
          const d = sp - (i + 0.5);
          const on = i === active;
          k.style.opacity = on ? '1' : '0';
          k.style.transform = `translateY(${on ? 0 : d > 0 ? -18 : 18}px)`;
          k.style.filter = on ? 'none' : 'blur(6px)';
        });
        copy.querySelectorAll<HTMLElement>('[data-step]').forEach((k, i) => {
          k.dataset.on = i === active ? '1' : i < active ? '2' : '0';
        });
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${seg(p, 0.12, 0.92)})`;
    };
    const loop = () => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const r = root.getBoundingClientRect();
      if (r.bottom < -50 || r.top > (window.innerHeight || 900) + 50) return;
      frame((performance.now() - t0) / 1000, scrollP());
    };
    frame(0, scrollP());
    raf = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      R.dispose();
    };
  }, [stages]);

  return (
    <section ref={rootRef} className="mo-root" aria-label={label}>
      <div ref={stageRef} className="mo-stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        <svg ref={svgRef} aria-hidden="true" width="100%" height="100%">
          {stages.map((_, i) => (
            <path key={'o' + i} data-orbit={i} fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {stages.map((st, i) => {
            const text = `${pad2(i)} ${st.name} · r${st.radius.toFixed(1)}`;
            return (
              <g key={'t' + i} data-tag={i}>
                <circle r="3.5" fill={GROUND} stroke={INK} strokeWidth="1.2" />
                <line x1="3" y1="-3" x2="30" y2="-30" stroke={INK} strokeOpacity=".6" />
                <rect x="30" y="-43" width={Math.max(150, text.length * 8.6 + 28)} height="24" rx="12" fill="rgba(3,3,4,.72)" stroke="rgba(236,232,225,.22)" />
                <text x="44" y="-27" fill={INK} className="mo-tagtext">
                  {text}
                </text>
              </g>
            );
          })}
          {Array.from({ length: 14 }).map((_, j) => (
            <circle
              key={'q' + j}
              data-q={j}
              r={j === 0 ? 4 : 2.6 - j * 0.12}
              fill={j === 0 ? '#fff' : ACC}
              style={{ filter: j === 0 ? `drop-shadow(0 0 8px ${ACC})` : 'none' }}
            />
          ))}
        </svg>
        <div className="mo-head">
          <div className="mh-kicker">{kicker}</div>
          <h2>
            {heading.map((l, i) => (
              <span key={i} style={{ display: 'block' }}>
                {l}
              </span>
            ))}
          </h2>
          {lead && <p className="mo-lead">{lead}</p>}
        </div>
        <div ref={copyRef} className="mo-copy">
          <div className="mo-steps">
            {stages.map((st, i) => (
              <div key={i} className="mo-step" data-step={i} data-on={i === 0 ? '1' : '0'}>
                <i />
                {pad2(i)} {st.name}
              </div>
            ))}
          </div>
          <div className="mo-cards">
            {stages.map((st, i) => (
              <div key={i} className="mo-card" data-stage={i} style={{ opacity: i === 0 ? 1 : 0 }}>
                <div className="mo-card__name">{st.name.charAt(0).toUpperCase() + st.name.slice(1)}</div>
                {st.line && <p>{st.line}</p>}
              </div>
            ))}
          </div>
          <div className="mo-bar">
            <div ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
