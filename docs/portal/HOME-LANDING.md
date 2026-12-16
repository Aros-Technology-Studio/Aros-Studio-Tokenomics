# Portal home — landing page (owner-approved 2026-12-05)

## What it is

The portal home (`/`) is a single static page, `portal/frontend/public/home.html`, served through a
`beforeFiles` rewrite in `portal/frontend/next.config.ts` (`/` → `/home.html`). It replaces the
rendered `app/page.tsx` at that address; every other route is unchanged.

The page carries its own header and footer (same five sections as the site header) and uses only
the live portal copy and brand assets from `public/brand/`. Visual reference: a dark, scroll-driven
landing with one travelling object and gradient headings (owner direction).

## Structure (top to bottom)

1. **Hero** — "Any institutional asset in any jurisdiction", *Enter the portal* (`/login`) and
   *How it works* (`/technologic`). A record block lies under the heading with the 3D Aros Studio
   mark standing on it.
2. **Scroll story** — the block rises, travels left/right and flips to a new face per scene:
   - One gate. Every token, the same five steps (process → proof · PoT → mint → commission → reserve);
   - **TECHNOlogic**, with its three parts: Aros Studio Tokenomics (`/technologic/ast`),
     Aros Financial Core (`/technologic/afc`), Settlement Simulator (`/simulator`).
3. **NodeChain orbit** — "Lifecycle logic for institutional assets."; the five steps orbit NodeChain.
   While scrolling, rings and steps spread outwards and the NodeChain mark grows; the motion lasts
   until the blog cards are on screen.
4. **Resources · Blog** — the three posts from `content-packs/blog/` (links to `/resources/blog/<slug>`).
5. **Aros Studio** — fan of three record blocks (AST · Aros Studio · AFC), *Enter the portal*.

Motion respects `prefers-reduced-motion`. Layout is checked at 1440, 1024 and 390 px.

## Release

The page ships inside the `portal-ui` image (`COPY public`) and the rewrite is baked at build time.
A release of the home page needs these files on top of what runs in production:
`portal/frontend/public/home.html`, `portal/frontend/next.config.ts`,
`portal/frontend/app/layout.tsx` and `portal/frontend/app/fonts/` (self-hosted fonts, so the
build never fetches from Google)
(see `SETTLEMENT-SIMULATOR.md` §10 for the droplet procedure; rebuild `portal-ui` with `--no-deps`).

Rollback: remove `public/home.html` and the `beforeFiles` entry, rebuild `portal-ui`.

## Resources = Blog (2026-12-05)

`/resources` (and `/resources/blog`) is a static page in the same style, `portal/frontend/public/resources.html`;
each article is `public/blog-pages/<slug>.html`, served by `/resources/blog/:slug`. All are generated from
`content-packs/blog/*.en.md` (front matter: title, date, summary, author, order, tags, optional
`videos: url | url`) and from `content-packs/blog/videos.json` (`[{"title","summary","url"}]`, YouTube, Vimeo or a
direct mp4 link). The page shows only the blog and the videos: documentation, white paper, deep dive, system page,
key terms and FAQ are no longer linked from it (their routes still exist).

The Blog index shows the Videos block first and the Articles cards below it. A card opens into a translucent
reading panel over the page (the page stays visible behind it; Esc, the close button or a click outside closes it,
`#<slug>` deep-links). An article can have a Georgian version, `content-packs/blog/<slug>.ka.md`
(front matter: title, summary), shown through an English / ქართული switch in the panel. The standalone
`/resources/blog/:slug` pages stay available. Articles may contain tables and images (`public/blog-media/`).
The full text of a source document is always published; nothing is trimmed.

Add an article or video: edit the pack, regenerate the pages, copy them into `public/`, rebuild `portal-ui`.
Release files: `public/resources.html`, `public/blog-pages/`, `next.config.ts`. English only.
Rollback: remove the three rewrites in `next.config.ts` and the generated files.


## Revision 2026-12-16 — TECHNOlogic laboratory replaces the five-step AST scene

- **Kept:** the TECHNOlogic navigation link, the `/technologic` page and the hero "How it works" button stay as they are.
- **Scene 1:** the heading is "TECHNOlogic" with the line "Laboratory of technological possibilities". The paragraph says: we take modern technological achievements and widen how they can be applied, test our ideas, analyse the results and arrive at a mathematically logical, best formula.
- **Five laboratory steps** replace the process / PoT / mint / commission / reserve / NodeChain tiles and the card chain: 1 new technology, 2 new view on its possibilities, 3 testing, 4 analysis, 5 final (best) formula.
- **Card face 1:** the "Proof of Transaction" label and the AST mark are replaced by "TECHNOlogic"; the chain labels read: new technology, new view, testing, analysis, final formula; the bottom line reads "Laboratory of technological possibilities".
- Georgian twin `home.ka.html` carries the same structure; wording needs native review.
- Out of scope: the orbit section below the story still carries the AST lifecycle words; scenes 3 to 5 keep their AST / AFC / Simulator content.

### Scene 2 (TECHNOlogic) — text removed

- The line under the TECHNOlogic heading is removed in both languages.
- "Aros Studio" in the scene eyebrow and on the card is replaced by the Aros Studio logo.
- The card's bottom text label ("AST · AFC · Simulator") is removed; the AST and AFC marks stay.

### Scene 3 (AST) — supporting text

- Only the paragraph beside the AST card changes; the heading, eyebrow, link and the card itself stay.
- New text (owner-provided wording): tokenization of institutional assets, on-chain funds, a decentralized immutable record, and servicing across the whole asset lifecycle.
- Georgian twin carries the same meaning; wording needs native review.

### Scene headings — one size

- The scene 1 heading override is removed: all five scene headings use the same size (English 66 px at 1440 px width; Georgian 42 px because Georgian words are long).

### Scene 4 (AFC) — supporting text

- Only the paragraph beside the AFC card changes; heading, eyebrow, link and the card stay.
- New text (owner-provided Georgian wording, English translated from it): institutional process infrastructure that takes value from one form and jurisdiction and moves it into the desired form and jurisdiction.
- The former line "It coordinates — it never holds funds." is no longer on this scene; the prohibition itself is unchanged in the canon.

### Scene 5 card (Simulator) — title

- The small label "Settlement Simulator" on the card becomes a large gradient title "TECHNOlogic Simulator" (TECHNO in capitals, logic in lower case), in the same gradient style as the headings beside the cards.
- The scene heading beside the card is not changed. The card line "The same process, side by side." and the two bars stay, the line is set smaller.
- The same card face is reused in the closing fan, so it changes there too. Georgian: "TECHNOlogic სიმულატორი" (the brand word stays in Latin).
- The scene 5 text beside the card stays visible until the card leaves (it no longer fades early).

### Phone navigation and plain "Login" link (same day, owner feedback)

Problems seen on a phone (390 px): the five navigation links were hidden below 860 px with no
button to open them, so there was no navigation on the home page, the resources pages and the
TECHNOlogic pages; the white pill "Enter the portal" in the header took the width of the screen;
on the home page the scene heading was partly hidden behind the card.

Rules:

- Every static page with the shared header (`home.html`, `home.ka.html`, `resources.html`,
  `technologic.html`, `technologic.ka.html`, the four `blog-pages/*.html`) shows a menu button
  (three bars, turns into a cross) at the right of the header on screens up to 860 px wide.
  Tapping it opens a dark glass panel under the header with the five links (TECHNOlogic,
  Investment, Company, Resources, Contact) in the page language. The panel closes on a link tap,
  on a tap outside it, on Escape, and when the screen becomes wider than 860 px.
- The header sign-in entry is a plain text link, "Login" (Georgian "შესვლა"), with no white pill, on
  all pages that carry the header, including the Next.js header (`site-nav__enter`). The two white
  buttons inside the hero ("Enter the portal", "How it works") and the closing block are page content,
  not header, and stay as they are.
- On phones the scene heading is smaller and the scene text sits below the card, so the card never
  covers it.
- No change to routes, the sign-in form, sessions or the edge API.

### Video caption (2026-12-16, owner feedback)

The caption of the AFC promo film on the Resources page no longer shows the editing-program file
name "My Movie 2". It reads "Aros Financial Core" (English and Georgian), and the same title is set in
`content-packs/blog/videos.json`. The video file itself is not re-encoded; its internal title tag
still holds the old name and is not shown on the site.

### Second video on the Resources page (2026-12-16, owner request)

The Resources page lists a second, short film next to the first one in the Videos block: the Georgian
version "AFC - KA" (1 min 1 s, 1080p). The file is stored as `public/blog-media/afc-short-ka.mp4`
(the same H.264 and AAC streams as the owner's upload, repackaged as MP4 for browsers, subtitles track
dropped, internal title "Aros Financial Core") with a poster frame `afc-short-ka.jpg`. The two videos
stand side by side in two equal columns and one below the other up to 900 px wide. Caption of the new one:
"Aros Financial Core · short film" (Georgian "Aros Financial Core · მოკლე ვიდეო"), "1:01 · 1080p". It is also listed in
`content-packs/blog/videos.json`.


### Animated icons above the research articles (Resources page, 2026-12-16, owner request)

- Each of the four article cards on `resources.html` gets a small animated line icon above the date tag. The icon is inline SVG (no image file, no script), drawn with the home palette (`--g1`…`--g4` gradient strokes on the dark card), about 64 px tall, left-aligned.
- Icons tell the article's idea in one loop:
  1. "Where there is no road today": two islands with a dashed gap and a small dot that crosses the water, waves moving underneath.
  2. "National payment rails": parallel rails with pulses travelling along each one; the rails never meet.
  3. "Volume at the boundary between systems": bars that rise and fall in turn above a thin baseline.
  4. "Budget flows": one source splitting into three branches with dots flowing out.
- Motion is CSS only (transform / opacity / stroke-dashoffset), 3–6 s loops, paused under `prefers-reduced-motion` (the existing global rule removes animation; the icon then stays as a still picture).
- Icons are decorative: `aria-hidden="true"`, no text, same markup for English and Georgian.
- No new canon vocabulary and no claims; the card texts do not change.

- Follow-up (same day, owner request): the icons are larger (up to 250 px wide), and the small date/topic tag line above each article title on the cards is removed; a card shows only the icon, the title and the short text. The date and tags stay inside the opened article.
- Follow-up (same day, owner request): the icon fills the full card width and about half the card height (viewBox 120×90, width 100%).
- Follow-up (same day): the icon bleeds to the card edges (width = card width, viewBox 120×84) so the animation takes about half of the card height.
