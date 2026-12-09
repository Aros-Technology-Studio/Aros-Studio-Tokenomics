# Portal — full Georgian version

Status: spec (owner request 2026-12-06: "translate the whole portal into Georgian").
Georgian (`ka`) becomes a complete second language next to English; the EN / ქარ
switch is restored on every page once its content is translated.

## Rules

- Faithful translation only. No new facts, numbers, sources or claims; nothing
  is shortened or "improved". Figures, names, tickers, ISO codes, API paths and
  brand names stay as in the source (AST, AFC, NodeChain, TECHNOlogic, Aros Studio).
- Every string in the source must have a Georgian counterpart; a string that is
  intentionally left in English (brand, code, identifier) is listed in the
  coverage table below.
- Financial / legal wording is machine-assisted and must be reviewed by a native
  Georgian speaker before it is presented as final. The portal does not mark
  this in the UI; the review is tracked in this document.

## Language selection

- One cookie, `ast.locale` (`en` | `ka`), already used by Next pages and the
  simulator overlay. The switch writes it and reloads.
- Static pages (served from `public/`) get a Georgian twin file. `next.config.ts`
  routes to the twin with a `has: cookie ast.locale=ka` rewrite placed before the
  English rule.
- Next pages use `lib/i18n/messages.ts` (`ka`) and `lib/i18n/ka-text.ts`.
- The Settlement Simulator keeps its overlay `public/embed/sim-i18n.js`.

## Coverage

| Surface | Mechanism | Owner step |
|---|---|---|
| Home (`/`) | `public/home.ka.html` | Home |
| Blog index + articles (`/resources*`) | existing `.lang-ka` blocks + twins | Blog |
| Header, footer, login, NodeChain, tokenization wizard, Error page, cabinet | `messages.ts`, `ka-text.ts` | Next app |
| Settlement Simulator | `sim-i18n.js` dictionary | Simulator |

## Review log

Native-speaker review of financial and legal terms: pending.

## Follow-up (2026-12-08)

- The printable certificate (`lib/certificate-print.ts`) translates its fixed
  labels through the UI translator; text supplied by the server stays as sent
  unless a Georgian entry exists.
- The simulator currency list keeps ISO codes and uses the browser's Georgian
  currency names (`Intl.DisplayNames`); browsers without Georgian locale data
  show English names.
