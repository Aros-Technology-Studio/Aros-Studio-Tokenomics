# Settlement Simulator — source

Source of truth for the portal embed `portal/frontend/public/embed/settlement-simulator.html`.

- `simulator.html` — engine, scenario registry and the main scenario (`fc`). Scenarios `payment` and `fx2` are `hidden:true` until their With-AFC tracks are rewritten.
- `v2/` — frame UI (CSS, markup, app script) and `build.py`.
- `gen_portal.py` — wraps the built page for the portal.

Build the portal embed (run from this folder):

    python3 v2/build.py simulator.html /tmp/v2-portal.html gov/*.js
    python3 gen_portal.py /tmp/v2-portal.html ../../../portal/frontend/public/embed/settlement-simulator.html

The fragments include government, treasury and capital markets cases. Historical deep-link keys are preserved.

## Fan edition (v6, draft for owner review)

Spec: `docs/portal/SIMULATOR-PARTICLE-EDITION.md`. Rebuilds the owner's v5 file exactly — the 15 November simulator (`v6/base-2026-11-15.html`, verbatim, 97f73de), the 2026-12-03 retime (`v6/retime.js`), the v5 look (`v6/v5skin.css`), the v5 playback engine with the With AFC particle view (`v6/v5engine.js`) and the full-screen button (`v6/fsbtn.js`). The only new part is the topic-card fan turned by scroll or swipe (`v6/fan.css`, `v6/fan.js`). Build: `python3 docs/portal/simulator-source/v6/build.py portal/frontend/public/embed/settlement-simulator-particles.html`.

The portal simulator (`settlement-simulator.html`) is the gradient variant of this build since 2026-12-05 (owner ruling); see `docs/portal/SIMULATOR-GRADIENT-VARIANT.md` for the `--live` build.

    python3 v6/build.py ../../../portal/frontend/public/embed/settlement-simulator-particles.html

The live embed `settlement-simulator.html` is not replaced until the owner approves the switch.
