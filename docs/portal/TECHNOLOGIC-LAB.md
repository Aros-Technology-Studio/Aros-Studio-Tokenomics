# TECHNOlogic: science and technology laboratory page

Status: specified 2026-12-10. Presentation only, static page under `portal/frontend/public/`.
No change to admission, PoT, attestation, idempotency, OCR, mint, auth, invariants or formulas.

## Purpose

`/technologic` is the laboratory of the project: where the lifecycle logic behind
institutional assets is shown. Owner decision (2026-12-10): NodeChain and AFC will each get
their own domain later, connected to the rest; for now their entries here are links only.

## Look

Owner-approved reference: a colourful animated backdrop (blurred vertical colour bands,
orange, magenta, blue, slowly swaying), a floating glass pill navigation, a very large white
headline centred, black pill buttons, cards that dissolve into the white page at the bottom,
and large text whose words turn from grey to black while scrolling. The reference is a
third-party template: only the style language is used; code, images and texts are not copied.

## Where the backdrop appears

1. **Home page, TECHNOlogic scene.** The same animated bands fade in behind the TECHNOlogic
   scene while it is on screen and fade out when the scene ends. The rest of the home page is
   unchanged.
2. **`/technologic` page.** Clicking TECHNOlogic (menu, footer, "How it works") opens a page
   built on this backdrop.

## Page content: an AFC scroll story (owner decision 2026-12-10, revised)

Only Aros Financial Core is shown; no portal, simulator, AST or NodeChain buttons or blocks.
All texts are already used on the portal; nothing new is claimed.

- **Stage.** One pinned full-height stage over a scroll distance of about 6 screens. The
  colourful animated bands fill the stage at the start and give way to white as the user scrolls.
- **Card (revised 2026-12-10, second time).** One card only: the AFC card exactly as on the home page
  (landscape 400 by 330 px at 820 px window height; same face: deep blue to periwinkle, AFC mark,
  "Aros Financial Core", "It coordinates — it never holds funds.", five lights, "Aros API Contract").
  Same size as the home card, not the phone size. The card is copied whole from the home page with all its
  properties: nine stacked slab layers (real thickness, visible edge-on), front and back faces at ±9 px depth,
  1 px rim and inner highlight, moving sheen tied to the turn, deep shadow and the soft purple glow behind it.
- **Dark mode.** The page is dark: black background, light text, accent words keep their colours.
  The colour bands and the bottom of the card dissolve into a black mist (soft drifting dark layer),
  not into white.
- **Motion.** The card starts in the middle of the screen, then moves down to the bottom edge while turning
  once around its vertical axis (3D), and stays pinned there, fading into the white page. Scroll is smoothed;
  no wobble.
- **Text steps.** Three text blocks take turns above the pinned card: "The process of executing
  the Aros API Contract" · "between independent, licensed parties." · "It coordinates — it
  never holds funds." The AFC card stays pinned at the bottom, fading into the white page.
- **Header and footer.** Glass pill navigation with the EN/KA switch (no portal button);
  black footer with the same links.

## Language

English and Georgian twins: `technologic.html` and `technologic.ka.html`; the Georgian one is
served when the cookie `ast.locale=ka` is set, like the home page. Georgian wording reuses the
home page's Georgian and needs the same native-speaker review.

## Motion and access

- Bands sway, cards float, scroll drives the card and text sequence, content rises in on load.
- `prefers-reduced-motion: reduce` stops all motion; text stays fully readable.
- With reduced motion the stage is not pinned: hero, five cards and the three text blocks are
  simply stacked and fully readable.

## Acceptance

- Menu "TECHNOlogic" opens `/technologic` with the animated backdrop; EN and KA both work.
- The home TECHNOlogic scene shows the backdrop only while visible.
- No horizontal scroll at 375 px; reduced motion respected.


## Revision 2026-12-15 — navigation, footer and headline

- **Navigation:** the page uses the exact same header as the home page (full-width bar, logo, TECHNOlogic / Investment / Company / Resources / Contact, EN / KA switch, "Enter the portal" pill). The separate floating glass pill is removed.
- **Footer:** removed from this page. The page ends with the pinned stage; nothing is repeated below it.
- **Headline:** the hero headline and the grey caption under each phrase read "TECHNOlogic". "Aros Financial Core" appears only on the card itself and in the phrases about the contract.
- Applies to both `technologic.html` and `technologic.ka.html`.
