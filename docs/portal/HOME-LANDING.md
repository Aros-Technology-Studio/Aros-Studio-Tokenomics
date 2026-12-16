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
