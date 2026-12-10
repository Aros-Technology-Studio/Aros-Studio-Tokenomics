# Institutional portal — asset tokenization (new build)

Status: specified 2026-12-06. Replaces the demo cabinet. Edge only (Core
Canon, `docs/portal/ARCHITECTURE.md`): the portal never mints, never appraises
and is not a source of truth; every significant event is a NodeChain record.

## Purpose

A real working cabinet for an approved institution to tokenize an asset
through the fixed AST pipeline and to follow each process to its NodeChain
record. The public journal is a separate surface (`NODECHAIN-PUBLIC-JOURNAL.md`).

## Access

Sign-in with login and password (`POST /v1/auth/login`, unchanged). Session in
the browser as today. Every cabinet page requires a session; the public
journal does not.

## Pages

| Page | Purpose | Existing API |
|------|---------|--------------|
| Overview | Counters (total, at Core, awaiting Core), latest processes, next-action hints | `GET /v1/processes/stats`, `GET /v1/processes` |
| New tokenization | 4-step wizard (below) | `GET /v1/catalog/*`, `POST /v1/documents/{upload,hash,extract,verify-signature}`, `POST /v1/tokenization/start`, `POST /v1/processes` |
| Processes | Filterable list by status | `GET /v1/processes` |
| Process detail | Status, merged edge and Core state, documents, certificate, timeline of NodeChain nodes with links to the public journal, retry hand-off when allowed | `GET /v1/processes/:id`, `/certificate`, `POST /:id/documents`, `/:id/retry-handoff` |
| Assets | Register of this institution's tokenized assets and claims | `GET /v1/assets`, `/v1/assets/:claimId` |
| Settings | Institution profile (read-only), session, sign out | `GET /v1/auth/me` |

Wallet is not part of this build (no mint or transfer from the portal).

## New tokenization wizard

1. **Asset** — type from the catalog, name, jurisdiction, owner of record.
2. **Evidence** — upload documents; the portal shows the hash of each; the
   evidence requirements for the chosen type are listed and checked off.
3. **Valuation and signature** — submitted valuation (the institution's own,
   the portal appraises nothing) and the detached signature attestation, verified
   before submit.
4. **Review and submit** — summary; submit with a mandatory `Idempotency-Key`;
   on success go to the process detail page.

Rules: fail closed (any validation error blocks submit); the submitted
package is never edited in place after submit; wording follows the canon
vocabulary (no forbidden terms).

## Design

Dark AST theme, same header and footer as the home page. Cabinet has a left
menu: Overview · New tokenization · Processes · Assets · Settings · NodeChain
(opens the public journal) · Sign out.

## Delivery order

1. NodeChain public journal (own spec).
2. Cabinet shell, Overview, Processes, Process detail.
3. New tokenization wizard.
4. Assets and Settings; remove the old demo pages.

## Acceptance

- A signed-in pilot institution can complete the wizard and see the process
  appear in the list and, once at Core, in the public journal.
- No page offers mint, burn, transfer or wallet actions.
- Old demo pages and their menu items are gone; `tsc`, build and canon gates pass.
