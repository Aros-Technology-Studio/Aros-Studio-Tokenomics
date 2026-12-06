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
