# Portal UI v2 — preview

Redesigned institutional portal UI, built for product-owner review.
Spec: [`docs/portal/V2-UI-PREVIEW-SPEC.md`](../../docs/portal/V2-UI-PREVIEW-SPEC.md).

**Status: preview.** Fixture data only, no BFF/Core calls, no mint. `portal/frontend/` stays the live UI.

## Stack

Next.js 15 (App Router) · Tailwind CSS v4 (semantic tokens in `app/globals.css`) ·
`tailwind-variants` (`tv()` recipes) · GSAP + `@gsap/react` (`useGSAP` stagger enter).

## Run

```bash
npm install
npm run build && npm start   # http://localhost:3300
```

## Routes

`/` · `/login` · `/cabinet` · `/tokenization` · `/tokenization/[processId]` · `/assets`

## Layout

```
app/                 routes (thin; Next requires default exports here only)
src/core/ui          Button, Card, Badge, Kpi, Field, SectionHeading, PreviewMarker
src/core/motion      Stagger (useGSAP, reduced-motion aware)
src/core/layout      SiteHeader, SiteFooter, CabinetNav
src/core/fixtures    PREVIEW fixture processes + status metadata
src/features/*       landing, auth, cabinet, tokenization, assets
```
