# Portal UI v2 — Preview Spec

**Status:** PREVIEW (for product-owner review). Not production, not a replacement decision.
**Location:** `portal/frontend-v2/` (parallel to `portal/frontend/`, which stays the live UI).
**Date:** 2026-11-30

## 1. Goal

Show a redesigned institutional portal UI so the product owner can decide whether to
replace, merge into, or discard against the current `portal/frontend/`. The preview is
built on the **hzblj-skills** engineering + UI-polish rules (Tailwind tokens, `tv()`
variants, GSAP motion, interaction/typography/surface polish, named exports, feature
folders).

## 2. Non-goals (hard)

- No mint, no token issuance, no SoT writes. Portal is edge only (Canon, `AGENTS.md`).
- No change to `portal/backend/`, OpenAPI, or the live `portal/frontend/`.
- No production deploy. Data in the preview is **fixture data**, labelled as such on screen.
- No new Canon semantics: terms (PoT, NodeChain, `submitted_to_core`, `awaiting_core`)
  are reused as the current UI uses them.

## 3. Screens in scope

| Route | Screen | Source of truth for content |
|-------|--------|-----------------------------|
| `/` | Landing — hero, PoT five-step gate, closing CTA | `portal/frontend/app/page.tsx` |
| `/login` | Institution login (demo credentials prefilled) | `portal/frontend/app/(auth)/login` |
| `/cabinet` | KPIs, Core reachability banner, process table with status filter | `(dashboard)/dashboard` |
| `/tokenization` | 3-step wizard: asset → evidence package → review & hand-off | `(dashboard)/tokenization` |
| `/tokenization/[processId]` | Status pipeline (admission → hashing → hand-off → Core → PoT) | `(dashboard)/tokenization/[processId]` |
| `/assets` | Read-only claim list (not wallet balances) | `(dashboard)/assets` |

Out of scope for the preview: wallet, setting, nodechain explorer, marketing sub-pages,
i18n switcher, simulator embed.

## 4. Visual system

- Dark only (current brand). Fonts: Sora (UI), IBM Plex Mono (ids, hashes, numbers).
- Semantic tokens as CSS variables mapped through Tailwind v4 `@theme`:
  `background`, `surface`, `surface-elevated`, `foreground`, `muted-foreground`,
  `border`, `brand`, `brand-2`, `on-brand`, `ok`, `warn`, `danger`.
  Values derive from `portal/frontend/styles/theme.css` (`--accent #8fb6ff`,
  `--accent-2 #c69bff`, `--ok`, `--warn`, `--danger`).
- Surfaces: ring shadow (`--shadow-border`) instead of hard borders on cards; concentric
  radius (`outer = inner + padding`).
- Typography: `text-balance` on headings, `text-pretty` on body, `tabular-nums` on all
  KPIs, valuations, timestamps.
- Background: static radial nebula (CSS gradients) — no WebGL in the preview.

## 5. Interaction & motion rules

- Press feedback `active:not-disabled:scale-[0.96]`; never `transition: all`.
- `focus-visible` ring on every interactive element; 44×44 minimum hit area.
- Enter: split & stagger (~100 ms, `opacity 0→1`, `y 12→0`, `blur 4→0`) via GSAP
  `useGSAP` with scoped refs; exit shorter (~150 ms, `-12px`).
- `prefers-reduced-motion: reduce` → no GSAP enter animations.
- Disabled/loading keep control width stable.

## 6. Code structure (single-app adaptation of the hzblj `project` skill)

```
portal/frontend-v2/
  app/                     # Next.js routes — thin; default export required by Next
  src/core/ui/             # Button, Card, Badge, Kpi, Field, Stepper … (tv() recipes)
  src/core/utils/          # cn(), formatters
  src/core/motion/         # Stagger (useGSAP wrapper)
  src/features/<name>/     # landing, auth, cabinet, tokenization, assets
    index.ts               # public API
    <Name>.tsx             # main component
    components/ hooks/ consts/
```

Rules: named exports everywhere except Next route files; features import only from
`src/core/*` and never from another feature's internals; no `any`.

## 7. Acceptance for the preview

1. `npm run build` passes in `portal/frontend-v2/`.
2. All six routes render; screenshots at desktop (1440) and mobile (390) widths are
   delivered to the product owner.
3. Every screen with fixture data shows a "Preview data" marker.
4. Nothing in the preview can submit to the BFF or Core.

Passing these criteria means **"preview ready for review"**, not "portal v2 done".

## 8. Decision pending (product owner)

Replace `portal/frontend/` · merge selected screens/components into it · keep iterating
the preview · discard.
