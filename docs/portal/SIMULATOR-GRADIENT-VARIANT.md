# Settlement Simulator — gradient variant (style study)

**Status:** Approved by the product owner 2026-12-05 ("I like it, it is better; record it"). On 2026-12-05 the owner ruled "on the portal we fix the new simulator": this variant is now the portal simulator (`portal/frontend/public/embed/settlement-simulator.html`, served at `/simulator`).
**Owner request:** take the look and the transitions of a reference site (a Framer payments-app template, payer.framer.website) and apply them to the simulator. Style reference only: no text, logo, image or asset of that site is copied.
**Source:** `docs/portal/simulator-source/v6/gradient/` (`gradient.css`, `build.py`). Built on top of the v6 build, so scenarios, texts, step order, timing and playback are identical.
**Build (portal, production title):** `python3 docs/portal/simulator-source/v6/gradient/build.py portal/frontend/public/embed/settlement-simulator.html --live`
**Build (review copy):** `python3 docs/portal/simulator-source/v6/gradient/build.py portal/frontend/public/embed/settlement-simulator-gradient.html`

## 1. Look (notes taken from the reference)

| Element | Reference | Applied to the simulator |
|---|---|---|
| Ground | Pure black; soft violet-pink glow rising from the bottom | `#000`; fixed radial glow at the page bottom |
| Headline | Very large, weight 600, tight tracking (≈ −0.06 em), gradient text | "Settlement Simulator" page title in the gradient |
| Gradient | Coral `#F99D9F` → rose `#E49CBB` → periwinkle `#9199FF` (light end `#FADFE0`) | Title, front card name and edge, progress bar, With AFC tag, hover edges |
| Panels | `#101010` / `#1D1D1D` cards, 1 px `#2D2D2D` borders, large radii | Frame, setup card, route cards, topic cards, result window |
| Header | Frosted pill: black 50 %, 5 px backdrop blur, radius 34 | Frame bar |
| Buttons | White pill with black text; dark pills for secondary | Primary / Continue white pills; others `#1D1D1D` pills; chips as pills |
| Orbit motif | Thin concentric rings around a centre, icons on them | Three hairline rings slowly turning behind the With AFC view |

## 2. Transitions and animation (notes)

1. **Blur-in rise.** Blocks appear from `opacity 0`, `translateY(24px)`, `blur(10px)` to sharp, 0.8–0.9 s, ease `cubic-bezier(.16,1,.3,1)`. Used for every screen change and for the page head on load.
2. **Stagger.** Children of a screen enter one after another, 60 ms apart; the two route cards 100 ms apart.
3. **Perspective rise.** The reference lays a phone flat (`perspective(700px) rotateX(50deg)`) and stands it up while scrolling. The topic fan enters the same way: from `rotateX(48deg)`, 80 px lower, slightly smaller and blurred, to upright in 1.1 s.
4. **Slow orbit.** Rings around the centre turn continuously (90 s per turn).
5. **Hover lift.** Cards rise 4 px and gain a gradient edge and a soft periwinkle shadow.
6. **Continue nudge.** The existing pulse keeps its rhythm, in the gradient colours.
7. `prefers-reduced-motion`: all of the above are switched off.

## 3. Out of scope

No change to scenarios, steps, wording, inputs, metrics, timing or the playback drawings.
