# Settlement Simulator — fan edition (v6)

**Status:** Spec v0.5 — topic-card screen only. Draft for owner review.
**Date:** 2026-12-05 (v0.1 2026-12-04 and v0.2 2026-12-05 changed more than the owner asked and are withdrawn)
**Parent spec:** `docs/portal/SETTLEMENT-SIMULATOR.md` (scenarios, steps, timings, metrics, results, notes).
**Source:** `docs/portal/simulator-source/v6/`. The owner's v5 file (the 15 November simulator `v6/base-2026-11-15.html` plus the owner's v5 visual layer) is rebuilt exactly; only the topic-card screen is new.
**Output:** `portal/frontend/public/embed/settlement-simulator-particles.html` (static, presentation only). The current embed `settlement-simulator.html` is **not** replaced until the owner approves.

## 1. Rule: change only the topic fan

Owner direction 2026-12-05: names, scenario content, step order, speed and the playback inside each scenario stay exactly as in the owner's v5 file. That includes:

- the 2026-12-03 retime (`retime.js`): Today automated checks in minutes, With AFC = 11 s of AFC time from the institution's request, institutions' own steps counted separately; clock label "AFC time · from the institution's request";
- the v5 dark look (`v5skin.css`) on every screen, and the full-screen button (`fsbtn.js`);
- the v5 playback engine (`v5engine.js`): dark dotted drawings on the Today route, the particle view on the With AFC route (institution → core → anchors → NodeChain "AST" → recipient).

- the core-node label of the With AFC view, as written in the owner's file. Product-owner ruling 2026-12-05: keep it; `.github/scripts/canon-gate.sh` excludes only `v5engine.js` and the built simulator files (`settlement-simulator-particles.html`, `settlement-simulator-gradient.html`) from the firewall for this label.

## 2. What changes: the topic cards

| Element | Owner's v5 file | v6 |
|---|---|---|
| Topic list | v5 card fan | The same cards and chips, **stacked on a semicircle**; the front card is upright, the others lean out to both sides, smaller and darker |
| Turning | — | Mouse wheel or trackpad scroll (vertical or horizontal), finger swipe or mouse drag with snap and momentum, arrow keys. **No arrow buttons** |
| Opening | Tap a card | A tap on a side card brings it to the front; a tap on the front card opens the topic |
| Counter | — | `03 / 13` under the fan, with the hint "Scroll or swipe to turn the cards. Tap the front card to open it." |

## 2a. Participant icons and the With AFC view (owner direction 2026-12-05, v0.5)

The owner found the dot pictograms unreadable and the With AFC view too busy. Amends §1 for these points only; steps, captions, timing and the particle core stay as they are.

- **Icons everywhere.** Every node in every scenario (Today and With AFC) shows a crisp line icon chosen from its label: bank, public institution, anchor, wallet, person, group of people, company, shop, card rails, exchange, blockchain network, verifier/audit (shield), cash agent, custody vault, document, donor funds. NodeChain shows "AST" in solid gold type.
- **With AFC.** The sender, both anchors, NodeChain and the recipient are crisp icons in rings. Removed: the flickering background points, the gold particle stream, the expanding flash around the core, and the screen-wide scatter at the start (the core now grows out of its centre). Kept: the particle core (its label as in the owner's file), its agent hierarchy and the moving head that shows where the action goes.
- **Lines follow the action.** No connection is drawn before its action. While a step runs, the moving head draws its line from sender to receiver; the line then stays. A participant lights up when the head reaches it.

## 3. Access and motion

- Only the front card is in the tab order; the others are `aria-hidden`. The counter is `aria-live="polite"`.
- Touch: horizontal swipes turn the fan; vertical swipes still scroll the page.
- Motion (v0.4, after owner report of lag 2026-12-05): one animation-frame loop eases the fan toward its target and writes only `transform` and `opacity`; no CSS transitions or filters on the cards (side cards are darkened by an overlay whose opacity changes). One mouse-wheel notch turns exactly one card; trackpad scroll turns the fan continuously and settles on the nearest card. At the first or last card, scrolling further outward scrolls the page instead of trapping it.
- `prefers-reduced-motion`: the fan settles almost instantly.
- Narrow screens (< 640 px): smaller cards and a tighter angle.

## 4. Out of scope

No change to scenarios, steps, timings, wording, inputs, metrics, notes or playback. No backend calls; presentation only (parent spec §6 applies).
