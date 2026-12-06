# NodeChain — public journal (separate surface)

Status: specified 2026-12-06. Replaces the cabinet-only NodeChain page and the
bare `/explore` page. Presentation and read-only edge proxy; no change to
NodeChain itself (Core Canon §4.1).

## Purpose

NodeChain is the sole source of truth. Its journal must be readable by
anyone, at any time, without an account. It is a product surface of its own,
not a tab of the institutional portal.

## Requirements

1. **Public always.** No login, no session, no institution key, no cookies
   required. No page or endpoint of the journal ever redirects to sign-in.
2. **Read-only.** No append, mint, genesis or any write path is reachable from
   the journal (existing guarantee of `v1/public/nodechain/*`).
3. **Stays up.** The edge proxy keeps the last good snapshot of status, tip
   and the latest 200 nodes (memory, optionally a file). When Core is not
   reachable it serves that snapshot with `stale: true` and `asOf`; the UI
   says "Showing the last confirmed state as of <time>". It never shows an
   empty or error-only page while a snapshot exists.
4. **Open to all.** `GET` endpoints only; CORS open for `GET`; per-IP rate
   limit generous enough for normal browsing and aggressive polling is
   refused with `429` and `Retry-After`.
5. **Separate from the portal.** Own route group `/nodechain` with its own
   header (NodeChain wordmark, link "Institution portal"), no cabinet
   sidebar. The cabinet menu item "NodeChain" links to the public journal.
6. **Terminology.** "Nodes" (height-linked), never "blocks".

## Views

| Route | Content |
|-------|---------|
| `/nodechain` | Tip height and hash, record count, chain integrity (verified / failed, with time), live feed of the latest nodes (auto-refresh every 10 s), search box |
| `/nodechain/height/:height` | One node: type, process, writer and role, UTC time, previous and envelope hashes, payload summary, signatures |
| `/nodechain/record/:recordId` | Same, addressed by record id |
| `/nodechain/process/:processId` | Process timeline: every node of the process in order, with a link to each node |
| search | Accepts a height (integer), a record id, or a process id and routes to the matching view |

Every node view has: "Technical details" toggle (hashes, signatures), "Copy
link", "Download JSON". A "Verify chain" action calls `verify` and shows the
result with its timestamp.

## Data

Existing endpoints, unchanged contract: `GET /v1/public/nodechain/{status,
tip, verify, nodes, records/height/:h, records/id/:id, processes/:id}`.
Additions: response fields `stale` and `asOf` when served from the snapshot.
Open item for owner review: which payload fields may be shown publicly
(default: only what the public endpoint already returns; institution secrets
and document contents are never part of it).

## Design

Same dark AST theme as the rest of the portal (`styles/design.css`).
English only until the Georgian version is translated.

## Acceptance

- Opening `/nodechain` in a private window with no cookies shows the tip and
  the latest nodes.
- With Core stopped, the page still renders from the snapshot and says so.
- Search by height, record id and process id each opens the right view.
- No write route exists; `tsc`, build and the canon gates pass.
