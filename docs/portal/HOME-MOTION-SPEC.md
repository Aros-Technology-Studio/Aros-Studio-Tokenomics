# Home page — motion redesign spec

**Status:** in review (PR). **Scope:** `portal/frontend` home route `/` only.
**Date:** 2026-11-30 · **Requested by:** product owner.

## 1. Direction (product owner)

- Bring back the **big Aros logo** as the hero (the `aros-infinity-white.png` lockup used
  in the October 2026 hero).
- The page must be **captivating to scroll**: as much motion as possible — transitions,
  3D card turns and flips, scroll-driven effects.
- The parallel `portal/frontend-v2` preview is rejected and removed.

## 2. Non-goals

- No change to any other route, the cabinet, BFF, OpenAPI, or Core. Presentation only.
- No new product claims. Copy reuses the Canon: PoT is the only gate (§4.2), NodeChain is the
  sole source of truth (§4.1), no pre-mine / free emission (§III.5, §X), AST does not
  appraise assets (§I), commission is paid post-factum (§III.2).

## 3. Sections and motion

| # | Section | Motion |
|---|---------|--------|
| 1 | Hero: big logo + tagline | Intro: logo rises from depth (scale, rotateX, blur → sharp), halo pulse, idle float; tagline split by word with staggered 3D flip-in. Scroll (scrub): logo tilts back, scales up and dissolves while tagline lifts. Pointer: logo tilts toward cursor. |
| 2 | Kinetic marquee | Two bands of large outline words moving in opposite directions, driven by scroll position. |
| 3 | "One gate. Every token, the same five steps." | Desktop: section pins; five step cards travel horizontally, each turning from `rotateY(-70°)` to flat as it reaches centre; progress rail fills. Mobile: vertical stack, each card flips in on `rotateX`. |
| 4 | Principles | Grid of 3D flip cards: front = principle, back = Canon basis. Flip on scroll entry (staggered), on hover and on tap/keyboard. Pointer tilt. |
| 5 | Chain diagram | Existing `ChainDiagram`, revealed with a clip-path wipe. |
| 6 | Closing CTA | Headline scrubs from scaled/blurred to sharp; CTA button pops in. |

Five steps follow `ChainDiagram`: process → proof (PoT) → mint → commission → reserve.

## 4. Engineering rules (hzblj-skills: gsap-react, gsap-scroll-trigger, ui-motion, ui-interactions)

- GSAP + ScrollTrigger via `useGSAP` with a scoped ref; plugins registered once at module scope.
- Scrubbed tweens use `ease: 'none'`; every ScrollTrigger declares `trigger`, `start`, `end`.
- `gsap.matchMedia()` splits desktop (pinned horizontal) and mobile (vertical) layouts and
  turns every animation off under `prefers-reduced-motion: reduce` (content stays visible).
- Animate `transform`, `opacity`, `filter`, `clip-path` only. No `transition: all`.
- Flip cards are buttons (`aria-pressed`), keyboard-operable, 44 px minimum hit area.

## 5. Acceptance

1. `npm run build` passes in `portal/frontend`.
2. Desktop (1440) and mobile (390) render with no horizontal page overflow and no page errors.
3. Reduced-motion users see all content without animation.
4. Canon guards pass (`run-all-guards.sh`, `canon-gate.sh`).
