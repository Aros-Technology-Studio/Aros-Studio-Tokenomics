# Settlement Simulator — particle edition (v6)

**Status:** Spec v0.2 — visual re-skin only. Draft for owner review.
**Date:** 2026-12-05 (v0.1: 2026-12-04, built on the wrong base and withdrawn)
**Owner decision captured:** 2026-12-04 (chat with product owner).
**Parent spec:** `docs/portal/SETTLEMENT-SIMULATOR.md` (scenarios, steps, timings, metrics, results, notes).
**Source:** `docs/portal/simulator-source/v6/`, built over `v6/base-2026-11-15.html` — the 15 November simulator, verbatim. Owner direction 2026-12-05: the base is the 15 November simulator; names, scenario content, step order and speed stay exactly as in it (including the owner's 2026-12-03 retime); only the look changes.
**Output:** `portal/frontend/public/embed/settlement-simulator-particles.html` (static, presentation only). The current embed `settlement-simulator.html` is **not** replaced until the owner approves.

## 1. Rule: change the look, not the simulator

The particle edition runs the same scenario registry, the same steps in the same order, the same captions, simulated clock (with the owner’s 2026-12-03 retime), metrics, result window, notes, own-data inputs, Today / With AFC routes, playback controls (Play/Pause, Step, Restart, Speed 0.5–4×, Space, Escape), deep links (`#key`), the embed height message and the "watched" marks. Nothing is removed. Only the presentation changes:

| Element | 15 November (current) | v6 (particle edition) |
|---|---|---|
| Ground | White window | Deep black field with a slow star field (decorative) |
| Topic list | Grid of cards with group chips | The same cards and chips, **stacked behind each other on a semicircle**; mouse-wheel or trackpad scroll, a finger swipe or drag, a tap on a side card, or an arrow key turns the arc; there are no arrow buttons; tapping the front card opens the topic |
| Topic + own data, route choice | White screens | Same content and fields, dark glass styling |
| Play stage | 2.5D SVG diagram: nodes, paths, envelopes, coins drawn as a scheme | **No scheme.** One particle figure that **morphs from each step into the next** (3D point cloud, Photon-style) |
| Caption, clock, step rail, metrics | Below the diagram | Same text, over the lower part of the stage |
| Result window | Translucent white | Same content, dark glass |

The SVG stage is still built by the engine (it drives state); it is hidden, not deleted.

## 2. Step → figure

Every engine step is tagged with the kit call that created it. The figure for the step:

| Kit call | Meaning | Figure |
|---|---|---|
| `pulse` | Institution acts / event | Sphere (institution); for event-only scenarios the figure follows the event wording (table below) |
| `hold` | Funds frozen | Padlock, shackle closing |
| `release` | Hold released | Padlock, shackle opening |
| `check` | Parallel checks | Two rotating rings: violet (compliance) and blue (accounts) |
| `stamp` | Checks passed | Stamp card with double rule and ✓ |
| `badge` | Result marks | ✓ mark |
| `travel` | Message / document / goods move | Envelope, paper document or box, drifting across the stage |
| `coins` | Funds move | Coin stack in the currency colour (USD green, EUR blue, ArosCoin gold, other silver), drifting across |
| `api` | Call to the AFC layer | Rising column into a flat layer |
| `onePass` | AFC one pass | Flat layer with rings and a scanning plane |
| `combined` | Combined AFC evidence | Stamp card |
| `pot` | PoT record | Gold coin |
| `add` (custom) | Scenario-specific | Trefoil knot |

Event wording for `pulse` steps whose node has no institution role (government / capital-markets fragments): payment, cash, proceeds, fund, coupon, redemption → coins; approval, sign, confirm, evidence, receipt, certificate → stamp; request, order, mandate, submit, message, notice, declaration → envelope; hold, block, freeze, reserve → padlock; check, screen, verify, review, assess, inspect → rings; token, allocation, issue, mint, record, register, registry → hexagon (asset token); otherwise the figures rotate through sphere, torus, trefoil, helix, so consecutive events never repeat a shape.

The focus label under the figure names the institution (or `A → B` for a move). Colour family: Today — white to warm red; With AFC — white to green.

## 3. Motion and access

- Morph: each particle eases from its old point to its new point with a small per-particle delay, so one action flows into the next. Duration follows the step (shorter of 60 % of the step or 900 ms).
- `prefers-reduced-motion`: no idle rotation, no star drift, morphs are near-instant; playback still works.
- Carousel: buttons with labels, arrow keys, visible focus, counter (`03 / 12`); only the front card is in the tab order as "open".
- Performance: about 2,400 particles on desktop, 1,200 under 700 px wide; one canvas.

## 4. Out of scope

No change to scenarios, steps, timings, wording, inputs, metrics or notes. No backend calls; presentation only (parent spec §6 applies).
