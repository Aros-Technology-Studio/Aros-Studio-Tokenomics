'use client';

import Link from 'next/link';
import { Fragment, useRef, useState, type PointerEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChainDiagram } from '../ui/chain-diagram';
import { Reveal } from '../ui/reveal';
import { CHAIN_STEPS, MARQUEE_BOTTOM, MARQUEE_TOP, PRINCIPLES, TAGLINE_LINES } from './home-content';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DESKTOP = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
const MOBILE = '(max-width: 899px) and (prefers-reduced-motion: no-preference)';
const ANY_MOTION = '(prefers-reduced-motion: no-preference)';
const FINE_POINTER = '(hover: hover) and (pointer: fine)';
const INTRO_SEEN_KEY = 'ast-home-intro-seen';

/** Emil: play the intro once per browser session, not on every visit. */
const shouldPlayIntro = () => {
  try {
    if (sessionStorage.getItem(INTRO_SEEN_KEY)) return false;
    sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // storage blocked: play the intro
  }
  return true;
};

/** Pointer tilt for a 3D surface: rotates toward the cursor, springs back on leave. */
const tiltTo = (event: PointerEvent<HTMLElement>, strength: number) => {
  if (event.pointerType !== 'mouse' || !window.matchMedia(FINE_POINTER).matches) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  gsap.to(target, { rotateY: x * strength, rotateX: -y * strength, duration: 0.5, ease: 'power3.out' });
};

const tiltReset = (event: PointerEvent<HTMLElement>) => {
  gsap.to(event.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
};

const MarqueeRow = ({ words, direction }: { words: readonly string[]; direction: 'left' | 'right' }) => (
  <div className="hm-marquee__row" data-direction={direction} aria-hidden="true">
    {[0, 1, 2].map((copy) => (
      <span key={copy} className="hm-marquee__chunk">
        {words.map((word) => (
          <span key={word} className="hm-marquee__word">
            {word}
            <i className="hm-marquee__dot">✦</i>
          </span>
        ))}
      </span>
    ))}
  </div>
);

const FlipCard = ({ front, back, index }: { front: string; back: string; index: number }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="hm-flip" onPointerMove={(e) => tiltTo(e, 10)} onPointerLeave={tiltReset}>
      <button
        type="button"
        className="hm-flip__inner"
        data-flipped={flipped ? 'true' : 'false'}
        aria-pressed={flipped}
        aria-label={`${front}: ${back}`}
        onClick={() => setFlipped((value) => !value)}
      >
        <span className="hm-flip__face hm-flip__front">
          <span className="hm-flip__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="hm-flip__title">{front}</span>
          <span className="hm-flip__hint">Turn ↻</span>
        </span>
        <span className="hm-flip__face hm-flip__back">
          <span className="hm-flip__body">{back}</span>
        </span>
      </button>
    </div>
  );
};

export const HomeMotion = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(ANY_MOTION, () => {
        // 1 · Hero intro: logo rises out of depth, tagline words flip in.
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: !shouldPlayIntro() });
        intro
          .from('.hm-hero__halo', { scale: 0.2, opacity: 0, duration: 2.2 })
          .from(
            '.hm-hero__logo',
            { scale: 0.55, rotateX: 65, y: 120, opacity: 0, filter: 'blur(16px)', duration: 2 },
            0.1,
          )
          .from(
            '.hm-word',
            { yPercent: 110, rotateX: -90, opacity: 0, duration: 1.2, stagger: 0.07 },
            0.9,
          )
          .from('.hm-hero__cue', { opacity: 0, y: -10, duration: 0.8 }, 1.8);
        if (intro.paused()) intro.progress(1);

        gsap.to('.hm-hero__float', { y: -18, rotate: 1.5, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        gsap.to('.hm-hero__halo', { scale: 1.12, opacity: 0.75, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

        // 1b · Hero on scroll: logo tilts back, grows and dissolves; tagline lifts away.
        gsap
          .timeline({ scrollTrigger: { trigger: '.hm-hero', start: 'top top', end: 'bottom top', scrub: true } })
          .to('.hm-hero__stage', { rotateX: 38, scale: 1.45, yPercent: -18, opacity: 0, filter: 'blur(14px)', ease: 'none' }, 0)
          .to('.hm-hero__title', { yPercent: -120, opacity: 0, ease: 'none' }, 0)
          .to('.hm-hero__cue', { opacity: 0, ease: 'none' }, 0);

        // 2 · Kinetic marquee driven by scroll position.
        gsap.utils.toArray<HTMLElement>('.hm-marquee__row').forEach((row) => {
          const toLeft = row.dataset.direction === 'left';
          gsap.fromTo(
            row,
            { xPercent: toLeft ? 0 : -33.333 },
            {
              xPercent: toLeft ? -33.333 : 0,
              ease: 'none',
              scrollTrigger: { trigger: '.hm-marquee', start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });

        // 3 · Section headings: word-by-word 3D reveal.
        gsap.utils.toArray<HTMLElement>('.hm-heading').forEach((heading) => {
          gsap.from(heading.querySelectorAll('.hm-hword'), {
            yPercent: 120,
            rotateX: -80,
            opacity: 0,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: heading, start: 'top 95%', end: 'top 55%', scrub: true },
          });
        });

        // 4 · Principles: flip cards turn in one after another.
        gsap.from('.hm-flip', {
          rotateY: -100,
          z: -300,
          opacity: 0,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: '.hm-principles__grid', start: 'top 95%', end: 'center 60%', scrub: true },
        });

        // 5 · Chain diagram: clip-path wipe.
        gsap.fromTo(
          '.hm-chain__frame',
          { clipPath: 'inset(0 100% 0 0 round 28px)' },
          {
            clipPath: 'inset(0 0% 0 0 round 28px)',
            ease: 'none',
            scrollTrigger: { trigger: '.hm-chain', start: 'top 75%', end: 'center 55%', scrub: true },
          },
        );

        // 6 · Closing: headline sharpens from a huge blur, CTA pops.
        gsap.fromTo(
          '.hm-close__title',
          { scale: 1.6, opacity: 0, filter: 'blur(20px)', letterSpacing: '0.2em' },
          {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            letterSpacing: '-0.02em',
            ease: 'none',
            scrollTrigger: { trigger: '.hm-close', start: 'top 85%', end: 'center 55%', scrub: true },
          },
        );
        gsap.from('.hm-close__cta', {
          scale: 0.9,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.hm-close__cta', start: 'top 100%', end: 'top 75%', scrub: true },
        });
      });

      // 3 · Five steps — desktop: pinned horizontal track with turning cards.
      mm.add(DESKTOP, () => {
        const track = root.current?.querySelector<HTMLElement>('.hm-steps__track');
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth + 96;

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.hm-steps',
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('.hm-step').forEach((card) => {
          gsap.fromTo(
            card,
            { rotateY: -70, z: -260, opacity: 0.25 },
            {
              rotateY: 0,
              z: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scroll,
                start: 'left 100%',
                end: 'left 45%',
                scrub: true,
              },
            },
          );
        });

        gsap.fromTo(
          '.hm-steps__rail-fill',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.hm-steps', start: 'top top', end: () => `+=${distance()}`, scrub: true },
          },
        );
      });

      // 3 · Five steps — mobile: vertical stack, each card flips in.
      mm.add(MOBILE, () => {
        gsap.utils.toArray<HTMLElement>('.hm-step').forEach((card) => {
          gsap.from(card, {
            rotateX: -75,
            y: 80,
            opacity: 0,
            transformOrigin: '50% 0%',
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 100%', end: 'top 65%', scrub: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const splitHeading = (text: string) =>
    text.split(' ').map((word, index) => (
      <Fragment key={`${word}-${index}`}>
        <span className="hm-hword-mask">
          <span className="hm-hword">{word}</span>
        </span>{' '}
      </Fragment>
    ));

  return (
    <div ref={root} className="hm">
      {/* 1 · HERO */}
      <section className="hm-hero">
        <div className="hm-hero__stage">
          <div className="hm-hero__halo" aria-hidden="true" />
          <div className="hm-hero__float" onPointerMove={(e) => tiltTo(e, 18)} onPointerLeave={tiltReset}>
            <img
              className="hm-hero__logo"
              src="/brand/aros-infinity-white.png"
              alt="Aros Studio"
              width={414}
              height={258}
            />
          </div>
        </div>
        <h1 className="hm-hero__title">
          {TAGLINE_LINES.map((line) => (
            <span key={line} className="hm-line">
              {line.split(' ').map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="hm-word-mask">
                    <span className="hm-word">{word}</span>
                  </span>{' '}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
        <div className="hm-hero__cue" aria-hidden="true">
          <span>Scroll</span>
          <span className="hm-hero__cue-line" />
        </div>
      </section>

      {/* 2 · KINETIC MARQUEE */}
      <section className="hm-marquee" aria-label="AST in short: Proof of Transaction, NodeChain, any asset, any jurisdiction.">
        <MarqueeRow words={MARQUEE_TOP} direction="left" />
        <MarqueeRow words={MARQUEE_BOTTOM} direction="right" />
      </section>

      {/* 3 · FIVE STEPS */}
      <section className="hm-steps">
        <div className="hm-steps__intro">
          <h2 className="hm-heading">{splitHeading('One gate. Every token, the same five steps.')}</h2>
          <div className="hm-steps__rail" aria-hidden="true">
            <span className="hm-steps__rail-fill" />
          </div>
        </div>
        <ol className="hm-steps__track">
          {CHAIN_STEPS.map((step) => (
            <li
              key={step.index}
              className="hm-step"
              style={{ ['--step-accent' as string]: step.accent }}
              onPointerMove={(e) => tiltTo(e, 12)}
              onPointerLeave={tiltReset}
            >
              <span className="hm-step__index">{step.index}</span>
              <span className="hm-step__orb" aria-hidden="true" />
              <h3 className="hm-step__title">{step.title}</h3>
              <p className="hm-step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4 · PRINCIPLES (flip cards) */}
      <section className="hm-principles">
        <h2 className="hm-heading">{splitHeading('Rules that never bend.')}</h2>
        <p className="hm-principles__lead">Turn a card to see the canon behind it.</p>
        <div className="hm-principles__grid">
          {PRINCIPLES.map((principle, index) => (
            <FlipCard key={principle.front} front={principle.front} back={principle.back} index={index} />
          ))}
        </div>
      </section>

      {/* 5 · CHAIN */}
      <section className="hm-chain">
        <h2 className="hm-heading">{splitHeading('NodeChain remembers every move.')}</h2>
        <div className="hm-chain__frame">
          <Reveal as="div">
            <ChainDiagram />
          </Reveal>
        </div>
      </section>

      {/* 6 · CLOSING */}
      <section className="hm-close">
        <h2 className="hm-close__title">
          Lifecycle logic
          <br />
          for institutional assets.
        </h2>
        <p className="hm-close__lead">
          AST records <strong>already-confirmed institutional value</strong> as a living token — and{' '}
          <strong>NodeChain</strong> remembers every move of it.
        </p>
        <Link href="/login" className="btn-primary hm-close__cta">
          Enter the portal
        </Link>
      </section>
    </div>
  );
};
