# Settlement Simulator — source

Source of truth for the portal embed `portal/frontend/public/embed/settlement-simulator.html`.

- `simulator.html` — engine, scenario registry and the main scenario (`fc`). Scenarios `payment` and `fx2` are `hidden:true` until their With-AFC tracks are rewritten.
- `v2/` — frame UI (CSS, markup, app script) and `build.py`.
- `gen_portal.py` — wraps the built page for the portal.

Build the portal embed (run from this folder):

    python3 v2/build.py simulator.html /tmp/v2-portal.html gov/*.js
    python3 gen_portal.py /tmp/v2-portal.html ../../../portal/frontend/public/embed/settlement-simulator.html

The fragments include government, treasury and capital markets cases. Historical deep-link keys are preserved.

## Particle edition (v6, draft for owner review)

Spec: `docs/portal/SIMULATOR-PARTICLE-EDITION.md`. Base: `v6/base-2026-11-15.html`, the 15 November simulator verbatim (97f73de). Scenarios, steps, captions, inputs, counters and the result window come from that file unchanged. Added on top: the owner's 2026-12-03 retime (`v6/retime.js`, verbatim), the dark skin (`v6/skin.css`), the particle stage (`v6/stage.js`) and the topic fan turned by scroll or swipe (`v6/fan.js`).

    python3 v6/build.py ../../../portal/frontend/public/embed/settlement-simulator-particles.html

The live embed `settlement-simulator.html` is not replaced until the owner approves the switch.
