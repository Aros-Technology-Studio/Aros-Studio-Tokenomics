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

## Revision 2026-12-16 — first text step and Explanation overlay

- **AFC card stays** exactly as it is.
- **First text step** (the one right after the "TECHNOlogic" headline) becomes the owner-provided sentence: "Institutional process infrastructure: it takes value from one form and jurisdiction and moves it into the desired form and jurisdiction." (Georgian is the owner's wording; English is translated from it.) The other two text steps are unchanged for now.
- **Explanation link.** Directly under that sentence a small pill-shaped link reads "Explanation" (Georgian: განმარტება). It is clickable only while that step is visible.
- **Overlay.** Clicking it opens a dark glass dialog with the owner-provided text: the cross-border transfer example, what AFC can do (three numbered points), the effect on fees and speed, and the closing paragraph about any asset type. Close by the × button, a click outside the panel, or the Escape key; focus returns to the link. Works with reduced motion too.
- **Claims need review.** The text carries performance figures (settlement in 11–57 seconds, fees reduced at least twofold, 2–5 days today). They are the owner's wording; before the page goes public they need a source and a legal review.
- Applies to `technologic.html` and `technologic.ka.html`. Static presentation only.

### Second text step and "Learn more" (same day)

- **Spacing.** The gap between consecutive text steps in the scroll story is shortened (steps now follow each other at 0.7 of a screen instead of one full screen).
- **Second text step** becomes the owner-provided block: heading "Neutral, secure and institutionally compatible process infrastructure, which provides:" followed by three points: controlled and fast interaction between fiat and tokenized assets; simplified integration for internal and external financial institutions; deployment without legislative, regulatory or architectural changes.
- **Learn more link** directly under that block (Georgian: ვრცლად) opens a second dialog, built like the Explanation dialog, with three questions and answers: what "neutral" means; what the security guarantees rest on (no custody, RallBack with the AI hierarchy led by LacMusa under zero trust, KYC/AML and participants' internal regulation; the Bank A to crypto-wallet example); what "institutionally compatible" means (AFC is a contract-execution process whose only regulator is international business law). Spelling "RallBack" is kept as the owner wrote it.
- **Claims need review.** The dialog states: any asset is "100% insured", a transaction returns to the initiator "within a hundredth of a second", and institutions integrate without extra licences or criteria. These are the owner's statements. They are not backed by a canon rule and need a source and a legal review (AFC legal review) before the page goes public.

### Third text step and readability (same day)

- **Third text step** (the last one, pinned) becomes the owner-provided "How it works" block: a licensed institution (a bank, a treasury or a central bank) calls AFC programmatically through a standardized API; AFC executes the process, taking value in its source form (fiat, CBDC, cryptocurrency, tokenized asset or bond) and delivering it in the form and jurisdiction the recipient needs; AFC executes and records the process, the initiator is always a licensed institution, and AFC itself does not hold or move funds. Georgian heading: მუშაობის მექანიზმი.
- **Readability fix.** A text step is now fully visible only after it has risen above the card (it used to be fully visible while the card was still crossing the middle of the screen, which made both unreadable). Fade-in starts higher (from 0.44 of the screen height) and the pinned last step sits a little higher (0.38).

### Dimmed, blurred backdrop behind the text steps (same day, final)

- The white fog is dropped (owner decision). Instead, while a text step is visible, everything behind it (colour bands and the AFC card) is darkened and blurred by one soft layer: darkest in the middle of the screen, lighter at the edges, no frame. The layer fades in and out with the text and never takes clicks. With reduced motion it is not used.
- Text is white. The second line of every step uses the home-page gradient (peach, pink, violet, periwinkle); the blue accent is removed. Bullets carry the pink of the gradient.
- The overlay dialogs are unchanged (dark glass panels).

### Bigger headings, tighter layout (same day)

- The main line of each of the three text steps is larger (step 1 up to 56 px, step 2 up to 50 px, step 3 up to 88 px at wide screens; Georgian is set a little smaller because its words are longer) with tighter line spacing and balanced line breaks.
- Gaps between the heading, the bullets or paragraphs, the pill button and the grey caption are reduced so each step reads as one compact block.

### Finer type in the explanation dialogs (same day)

- The text inside the "Explanation" and "Learn more" dialogs is smaller (14 px) and lighter (weight 300); the dialog title and the question lines are lighter too (weight 500). The font links now also load weight 300 of Inter and Noto Sans Georgian.

### Third step shows only its heading (same day)

- The third text step keeps only its heading ("How it works") and a small pill button ("Explanation"); the two paragraphs move into a third dialog (`#expl3`), exactly like the first two steps. Same fonts, close controls and keyboard behaviour. Copy is unchanged.

### Static cards below the scroll story (same day)

- After the scroll story ends (the pinned stage releases), the page continues with a plain black section holding three **static** cards. No scroll animation, no pinning; only a light lift and brighter border on hover. They sit in one row on wide screens and stack on narrow ones. The page still has no footer.
- Each card opens a dialog (same panel, fonts and close controls as the Explanation dialogs). Owner-provided card titles (Georgian; English is translated):
  1. "Where and how AFC is used" (სად და როგორ გამოიყენება AFC)
  2. "How the picture changes with AFC" (როგორ იცვლება სურათი AFC-ით)
  3. "AFC for the public sector — technical documentation" (AFC სახელმწიფო სექტორისთვის — ტექნიკური დოკუმენტაცია)
- The dialog bodies are not written yet: the owner will supply the explanations later. Until then each dialog shows its title and one neutral line ("Details will be added here." / «აქ დაემატება დეტალები.»). No invented content.

### Card 1 dialog content: cross-border payments (same day)

- The dialog of card 1 ("Where and how AFC is used") now carries the owner-provided text on cross-border transactions. It is a wide dialog that scrolls. Dialog heading: "Cross-border transactions" (Georgian: ტრანსსასაზღვრო გადახდები), as in the owner's text.
- Sections, in the owner's order: 1.1 what a cross-border transaction is (definition, market-segments table, two-layer architecture, terminology table); 1.2 who works in the field and how (market structure, players table, 2025 stablecoin regulation table); 1.3 how jurisdiction affects the process (compliance flow, constraints table, speed-factors table); 1.4–1.5 solutions and their effectiveness (table and two conclusions); 1.6 the problem of two parallel financial worlds; 1.7 what remains unsolved, including an "Explanation" expander whose text is the question "What does reconciliation mean?" (the owner has not supplied an answer yet).
- The owner's Mermaid diagrams are drawn as plain HTML/CSS blocks (no script or CDN dependency): a root node with children, two parallel lanes (messaging and settlement), a market-structure grid, and a compliance flow. Wording inside the diagrams is the owner's; Georgian is verbatim, English is translated.
- Tables are dark, scroll horizontally on narrow screens, and use the same thin type as the other dialogs.
- Not verified by us: every figure and claim in this text (SWIFT/GPI shares, Wise, Kinexys, CCTP, Travel Rule coverage, Bybit loss, MiCA/GENIUS/FATF dates, World Bank average cost). They come from the owner's text and must be source-checked before public launch. Cards 2 and 3 are unchanged.

### Card 2 dialog content: how the picture changes with AFC (same day)

- The dialog of card 2 ("How the picture changes with AFC") carries the owner-provided text: AFC works at the unresolved point; it replaces no rail; the licensed initiator calls it through a standardized API; AFC splits the process into stages and assigns each to a licensed executor (Fiat Anchor, Crypto Anchor) with one audit trail; AFC holds no value, converts nothing in its own name and starts no transaction; it is an orchestration layer, not competition with SWIFT, GPI or national instant payment systems. Standard-width dialog, same type as the others.
- Georgian is verbatim from the owner. English is translated. The owner's text reads "AIP Gatawey"; the English uses "API Gateway" and the Georgian keeps the owner's spelling until she confirms.
- Card 1 keeps the longer cross-border text. Card 3 is unchanged.

### Card 3 dialog content: AFC for the public sector, technical documentation (same day)

- The dialog of card 3 ("AFC for the public sector — technical documentation") carries the owner-provided technical specification: summary and design principles (invariants I1–I5, layered stack), the cross-border B2G corridor, subsidies and targeted payments, treasury reconciliation, a state-controlled stablecoin gateway, an export settlement hub, international grants, a regional interbank corridor, CBDC interoperability, public procurement with escrow, geopolitically resilient settlement, national audit-first protocol, the Digital Treasury Sandbox pilot, a state asset registry, cross-cutting modules, appendices, and the architecture chapter with three diagrams and the transaction cycle.
- Georgian is verbatim from the owner's file. English is translated. A contents list at the top links to the chapters inside the dialog.
- **Diagrams** (Mermaid in the source) are pre-rendered at build time to inline SVG with a dark theme: no script or CDN is loaded by the page. Pastel `style … fill` lines in the source are dropped so labels stay readable on dark. **Formulas** (LaTeX in the source) are pre-rendered to MathML (native in current browsers, no fonts or CSS needed). Code and API samples are shown as preformatted text.
- Two source typos are corrected only inside formulas so they render (an unclosed brace after `\text{pass` and `\text{forge`). All other source wording is kept, including spellings such as "Detereministic".
- Open points for the owner before public launch (recorded, not decided here): (1) the document describes AFC-side escrow, minting and burning of stablecoin vouchers, and settlement contracts that move funds, while the canon states AFC never holds funds and the portal never mints; (2) it states targets and claims (finality ≤ 2 s, 99.99% availability, 1k TPS, netting 60–85%, pilot durations) that are not verified; (3) it names `wGEL`, `wXOF`, `wEUR-gov` and an "ArosCoin" process emission/burn.

### Tighter scroll and flip-open cards (same day)

- The scroll story is shorter: story height 290vh (was 390vh), text steps spaced 0.5 viewport heights apart (was 0.7), and the static cards sit closer to the last text (smaller top padding of the card section).
- The three cards are small squares that always stay in one row (no stacking on narrow screens; on phones they just shrink).
- Opening a card flips it: the card rotates about the vertical axis while growing into its dialog, and closing reverses it. Plain pill dialogs open without the flip. Reduced-motion users get no animation.
- Dialog type is smaller and thinner (12.5 px body, weight 300).

### Round of adjustments after the long texts (same day)

- Step headings are larger in both languages (English up to 70 / 62 / 112 px, Georgian up to 60 / 54 / 104 px at wide screens); Georgian is no longer left much smaller than English.
- Text steps sit closer together (0.4 viewport heights apart; story height 265vh) and the pinned AFC card is placed higher on screen.
- The bullet list of the second step is centred and set in a smaller type (11–13.5 px).
- Cards 2 and 3 now hold the long owner-provided documents (card 2: the short "how the picture changes" text first, then the interbank operations, budget flows and CBDC interoperability document; card 3: the public-sector technical documentation). Diagrams are pre-rendered SVG, formulas MathML. Georgian is verbatim, English is translated. Figures and claims in these texts are the owner's and are not source-verified.

### Provides-list as three colour cards; larger titles on the bottom cards (same day)

- The three bullet points under the second text ("controlled and fast interaction…", "simplified integration…", "the ability to deploy…") are no longer a list. They are three small cards in one row under the heading, each with a different soft colour (peach to pink, pink to lilac, lilac to blue) and a numbered badge. Below 700 px they stack so the text stays readable. The "Learn more" button stays under the cards.
- The titles on the three static cards at the end of the scroll are larger (about 1.6x) in both languages; the cards stay squares in one row and the Georgian titles stay a step smaller so long words fit.
- No new claims; the card texts are the owner's three points, unchanged.

### Smaller type in the opening explanations, diagrams fit one view (same day)

- Owner feedback: the dialog text (the "Explanation" / "Learn more" dialogs and above all the three big dialogs of the bottom cards) is still too large, and diagrams are stretched so a diagram needs several scrolls and is never seen as one picture.
- Type: dialog body 11.5 px (thin weight kept); in the three wide dialogs body 11 px, sub-headings 14 / 10.5 px, tables 10.5 px, hand-built diagram nodes 10.5 px, code 10.5 px. On phones one step smaller.
- Diagrams: each diagram is scaled (aspect ratio kept) so the whole picture fits the dialog width and about 74% of the window height, i.e. it is visible in one view. A diagram that would have to shrink below half size (a very tall vertical chain) is not shrunk further; it stays readable at its natural width inside its own scroll frame of 74% window height. On phones (≤720 px) the old behaviour stays: natural width with sideways scroll.
- No diagram, text or figure was changed, only presentation.

### Colour cards: readable text (same day)

- The three colour cards under the second heading get larger, bolder, centred text (about 16 px at 1440 px width, weight 600; Georgian one step smaller so long words fit). The number badge is centred above the text. The cards keep their colours and the stacked layout below 700 px.

### Even smaller dialog type (same day)

- Owner asked for a still smaller font in the opening dialogs. Previous sizes: 11.5 px (small dialogs), 11 px (three wide dialogs). New sizes: small dialogs 10.5 px; wide dialogs body 9.5 px, sub-headings 12 px and 9.5 px, tables 9 px, diagram nodes 9 px, code 9 px; phones one half-step lower (10 px / 9 px). Thin weight kept.

### Smaller type inside diagrams (same day)

- Owner feedback: the labels inside the diagrams were still large. The diagram engine draws labels at 16 px; small diagrams were shown at full size, so their text stayed at 16 px, much larger than the dialog text.
- Rule now: every diagram is shown at no more than 60% of its drawn size, so its labels read at about 9.6 px, the same as the dialog body text. Wider diagrams still shrink further to fit one view. Very tall chains keep their own scroll frame but are also drawn at the capped size. Georgian and English use the same rule. Hand-built diagram boxes stay at 9 px. Diagram content is unchanged.

### Diagram size fixed in the markup, not by script (same day)

- Bug found from the owner's screenshots: in her viewer the size script did not apply and the diagrams were drawn stretched to the full dialog width, so labels were about 28 px instead of 9 px. Cause: the diagram files carry `width="100%"`, so without the script they expand to the container, and the script's small-screen branch also cleared the engine's own width limit.
- Fix: the size script is removed. Each diagram's `<svg>` now carries an explicit width and height of 50% of its drawn size (labels about 8 px), with `max-width:100%` and automatic height, so it can only get smaller than that, never larger, whatever the viewer or window width. A diagram taller than 74% of the window sits in its own scroll frame (`.mm{max-height:74vh;overflow:auto}`); on phones the diagram keeps its size and scrolls sideways.
- The earlier "60%" rule and the "tall diagram" frame logic described above are superseded by this one.

Canon firewall: by product-owner ruling 2026-12-16, `.github/scripts/canon-gate.sh` exempts this spec and the two TECHNOlogic pages (EN and KA) from the name firewall only (owner-provided texts name LacMusa and the anchors). The vocabulary gate still scans them.

### Sequence diagrams drawn as images (same day)

- Bug seen on the live site in Safari: the four sequence diagrams of each language (corridor, export hub, transaction cycle and the card-2 diagram) showed their labels at full size inside half-size boxes, so labels overlapped and were cut off. Cause: Safari does not scale the text of an inline vector drawing together with its shapes when the drawing is shrunk by its width and height.
- Fix: these four diagrams are embedded as images (the same drawing, encoded in the page) at 50% of their drawn size. An image is scaled as a whole by every browser, so text and shapes always stay in proportion. Flow charts and state charts keep their inline drawing because their labels are page text, which Safari scales correctly and which Safari does not draw inside images. Content, colours and sizes are unchanged.

### Phone layout (same day)

- Checked on a 390 px phone. The three colour cards were tall enough to push the second heading under the header, so on screens up to 700 px they become compact rows (number badge left, text right, 13 px; Georgian 11.5 px).
- On phones the diagrams keep their half size and scroll sideways inside their frame instead of shrinking to the screen width, where their labels were about 4 px.
- The three bottom cards stay three squares in one row; dialogs fit the screen width (no sideways overflow).

### Text steps keep clear of the header (same day)

- On a phone the tall text steps (five-line headings, stacked cards) sat partly under the header in their fully visible position. The visible window of each step now depends on its own height: it is fully visible only while its top stays at least 76 px below the top edge, and the last step pins at the same limit. On large screens the limits are unchanged unless a step is unusually tall.
- On phones the Georgian "Enter the portal" button no longer wraps onto two lines (smaller type, no wrapping).

### Phone fit for the long documents and the colour of the top band (2026-12-16, owner feedback)

- **Documents in the three bottom dialogs fit the screen width on phones (up to 700 px).** No
  sideways scrolling inside a dialog. Tables fill the dialog width and their cells wrap their text;
  diagrams are scaled down to the dialog width (they keep their proportions and are no longer kept
  at half of the drawn size with a sideways scroll), and the diagram frame no longer scrolls
  inside itself. The trade-off is that the text inside a wide diagram becomes small on a phone.
- **The colour band behind the TECHNOlogic title looks on phones like it does on a computer.**
  Fourteen stripes squeezed into 390 px and a fixed blur of 34 px smeared into pale pink. Up to 700 px
  only seven stripes are shown (each about as wide, in proportion, as on a computer), the blur is
  20 px and the saturation is raised, so the orange, magenta, cyan and blue stay distinct.

### Page no longer jumps after an overlay, shorter scroll, footer back (2026-12-16, owner feedback)

- **No jump after closing an overlay.** Cause: closing an overlay moved keyboard focus back to the
  button that opened it, and a browser scrolls a focused button into view; when the page had moved
  on in the meantime (or the button had left the screen), the page jumped back to it. Rules:
  focusing never scrolls (`preventScroll`); while an overlay is open the page position is pinned and
  pointer or touch scrolling outside the overlay panel does nothing; on closing, the page returns to
  exactly the position it had when the overlay was opened. The page no longer hides its scrollbar
  while an overlay is open (that shifted the layout by the scrollbar width).
- **Shorter scroll between the texts.** The text steps follow each other 30% of the screen height
  apart (was 40%), the first one arrives earlier, and the whole pinned scroll is shorter
  (215% of the screen height instead of 265%).
- **The last text and the three bottom cards share one screen.** The bottom card row overlaps the
  lower part of the pinned scene, so when the last text is in place the three cards are visible below it.
- **Footer restored.** The page ends with the same footer as the home page (logo, navigation links,
  copyright line, large moving wordmark). This reverses the earlier decision to drop the footer from
  this page.

