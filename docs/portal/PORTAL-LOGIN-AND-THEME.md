# Portal sign-in and design theme

Status: specified 2026-12-06. Presentation only.

## Scope

1. Sign-in page `/login` (`portal/frontend/app/(auth)/login/page.tsx`).
2. A single theme stylesheet (`portal/frontend/styles/design.css`) imported
   last in `app/layout.tsx`, applied to every Next.js page: header, footer,
   cabinet sidebar, dashboard, tokenization, assets, history, forms.

Not in scope: static pages under `public/` (home, Resources, Blog), which
already use the design; backend; auth contract.

## Sign-in page

- Two fields: **Login** and **Password**. The password is masked, with a
  Show/Hide toggle. No prefilled values and no hint text with credentials.
- No institution dropdown, no edge/core health banners, no Retry/recheck
  controls and no operator commands on the page.
- Submit sends `POST {api}/v1/auth/login` with
  `{ "institutionId": <login, trimmed>, "token": <password> }` — the existing
  contract. On success the session is stored as before and the user goes to
  `/dashboard`. A visitor who already has a session is redirected there.
- Errors are shown in one inline message: invalid credentials (HTTP 401/403)
  or "temporarily unavailable" (network failure or any other error). Raw
  server messages are never shown.
- Pilot access: login `pilot`, password `pilot` (existing allowlist entry).
- Texts are in the i18n catalog (EN, RU, KA) under `login.*`.

## Home-to-sign-in transition

- On the static home page (`public/home.html`), when the pink AST card
  ("Aros Studio Tokenomics") is facing the visitor, it is clickable. A click
  grows a copy of the card from its on-screen rectangle to the full viewport
  (about 0.85 s), the title fades in, and `/login?from=ast` opens.
- `/login?from=ast` starts covered by the same full-screen gradient; the cover
  then contracts into the sign-in panel and fades out. Without the query
  parameter the page renders normally. With reduced motion, both steps are
  skipped.
- Layout: description on the left (AST name and the existing home-page copy),
  institution sign-in panel on the right; stacked on narrow screens.

## Header and footer

Every Next.js page uses the same header as the static home page: logo on the
left, TECHNOlogic · Investment · Company · Resources · Contact centred, and on
the right the "Enter the portal" pill (the language switch is removed until the Georgian version is translated) (the pill is
hidden on `/login` and inside the cabinet). The footer matches the home
footer (logo and copyright on the left, links in a column on the right).

## Design theme

Tokens (same as the static pages): background `#000`; ink `#F4F4F6`; muted
`#A3A3AD`; line `rgba(255,255,255,.08)`; gradient `#FFC3B5 → #F39BB8 →
#C79BF2 → #8F98FF`. Surfaces are glass with a thin gradient outline; primary
buttons are white pills; secondary buttons are translucent pills; inputs have
a translucent fill and a violet focus ring. The theme is always dark (it
does not follow the system colour scheme). Fonts remain self-hosted.

## Acceptance

- `/login` shows only the form described above; pilot/pilot signs in.
- Cabinet pages render on the dark theme with no light-theme remnants.
- `npx tsc --noEmit`, `next build` and the canon gates pass.

## Simulator page heading

The `/simulator` page keeps the simulator in its frame. Its heading matches the
full-screen simulator (`/embed/settlement-simulator.html`): eyebrow
"Aros Technologic · AFC & AST", gradient headline "Settlement Simulator", short
lead, with the same fade-in. The embed file itself is unchanged.

## Sign-in register (2026-12-09)

Every sign-in attempt is recorded by the portal edge: time, mode (`password`,
`mtls`, `oidc`), result (`ok` or the failure code), the institution id that was
tried, client IP (first `X-Forwarded-For` entry) and user agent. The secret
(token / password) is never stored or logged.

- Storage: append-only JSON Lines at `AST_LOGIN_AUDIT_FILE` (default
  `data/login-audit.jsonl`), plus the last 500 entries kept in memory. The file
  is not a source of truth for tokenization state; it is a security register only.
- Read access: `GET /v1/auth/logins` with `X-Session-Id` returns the last 50
  entries for the signed-in institution only. The Setting page of the cabinet
  shows them as "Sign-in history".
- Pilot access: the pilot account is configured on the server through
  `AST_INSTITUTION_SECRETS_JSON` (or the secrets file); no credentials are
  hard-coded in the repository. With `AST_ALLOW_DEMO=0` the account exists only
  if configured there.

## Home page: NodeChain mark

The NodeChain mark in the orbit section of the home page (`/` and its Georgian
twin) is a link to the public journal at `/nodechain`.

## Cabinet frame, NodeChain return path and motion (2026-12-09)

Presentation only, under `portal/frontend/`. No change to admission, PoT, attestation,
idempotency, OCR, mint, auth rules, invariants or formulas.

### NodeChain keeps the cabinet around it

- NodeChain stays public and read-only. Anyone can open it without signing in.
- When an institution is signed in, every `/nodechain/*` page is shown inside the same
  frame as the cabinet: the left menu (NodeChain · Cabinet · Wallet · Tokenization ·
  Assets · Setting · Log out) stays on screen, so leaving the journal never needs the
  browser's back button.
- The NodeChain header shows "Back to cabinet" (to `/dashboard`) to a signed-in
  institution and "Institution portal" (to `/login`) to a visitor.
- The page content keeps the same position in the tree with or without the frame, so
  signing state resolving after load does not remount or refetch the journal.

### Centred frame and right rail

- The frame is one centred block: left menu (220 px) · content (up to 1040 px) · right
  rail (220 px). The rail mirrors the menu's width, so the content sits in the middle.
- The right rail has two blocks:
  - **Links**: only pages that exist today (Videos, Settlement Simulator, three blog
    articles).
  - **Discussion topics**: no source exists yet, so the block says that topics will
    appear there. Nothing is invented. A real source needs its own spec first.
- Below 1240 px the rail is hidden; below 900 px the left menu becomes the existing drawer.

### Colour and motion

- A slow aurora (two soft gradients) drifts behind the cabinet.
- Cards and KPI tiles lift on hover with a soft violet glow; KPI tiles carry a moving
  gradient line and gradient numerals; the active menu item has a gradient marker.
- Content blocks enter one after another (fade and rise, 0.7 s, staggered).
- `prefers-reduced-motion: reduce` turns all of the above motion off.

### Acceptance

- Signed in: `/nodechain` and its sub-pages show the left menu; "Back to cabinet" works.
- Signed out: NodeChain looks and works as before.
- Dashboard content is horizontally centred at 1440 px wide; rail visible at ≥ 1240 px.
- Georgian: every new label has a Georgian form.
- Out of scope here (owner to supply): the layout and effects of the Resources texts.

## Sizes on phones and small screens (2026-12-16, owner feedback "the portal works badly in sizes")

Defects measured at 390 px and at laptop widths:

- The round "⋮" button that opens the cabinet menu sat on top of the page content (it covered the
  "← Cabinet" link and the hero card). Rule: on screens up to 900 px the cabinet content starts
  below the button, and the button sits at the right, on the side the drawer opens from.
- The right rail (links, discussion topics) was hidden below 1240 px, so on phones, tablets and small
  laptops those links could not be reached at all. Rule: below 1240 px the rail is not hidden; it
  moves under the page content, full width, with its two blocks side by side when there is room and
  stacked on a phone.
- On the sign-in page the about text came before the form, so on a phone the form was below the fold.
  Rule: on screens up to 900 px the form comes first and the about text after it.
- The header sign-in entry is a plain text link "Login" ("შესვლა"), not a white pill, and it stays
  visible on phones next to the language switch and the menu button.
- No change to routes, the sign-in contract, sessions or the edge API.
- The footer link list is left-aligned on screens up to 900 px (it was right-aligned and ragged when it wrapped).
