# AST Core Canon

**Path:** `docs/AST-CORE-CANON.md` (sole full source of truth)  
**Aros Studio Tokenomics — Final Canon**  
**Version:** 1.0 (Final)  
**Date fixed:** 16 July 2026  
**Status:** Canonical. Changes only through a formal amendment procedure.  
**Language:** English (repository language)

This document is the **source of truth** for AST. All architecture, code, workflows, GitHub Actions, documentation, and agent decisions **must** conform to it. Any deviation is a canon violation.

Root [`CANON.md`](../CANON.md) is a discoverability pointer only.

---

## I. Mission of AST

AST exists to move **already confirmed institutional assets** into a digital network space, creating a reliable, immutable, and programmable registry of rights.

AST’s mission is not to create new value and not to appraise assets, but to **record accurately and reliably** an already existing institutional valuation and rights to the asset in the form of a token that continues to live and change together with the real asset.

---

## II. Nature of AST

AST is a **sovereign process token-economy**.  
It is a standalone legal entity, holds only its **own** value, and is subject to applicable licensing.

AST is **not** a custodian of third-party funds.  
AST is **not** a valuation organization.  
AST **is** the **infrastructure for recording and accompanying** tokenized rights.

---

## III. First principles (immutable)

1. Value arises **only** through a confirmed process (PoT).
2. Payment for executed work is made **only post-factum**.
3. Any significant action without a NodeChain record is **invalid**.
4. Execution is deterministic (same inputs → same result).
5. Emission is possible **only** as part of a confirmed process (pre-mine and free emission are forbidden).
6. What is earned is retained; speculative holding, farming, and staking are forbidden.
7. Circulation of ArosCoin is restricted until Release Phase.

---

## IV. Architectural canons

### 4.1. NodeChain

NodeChain is the **sole source of truth**.  
All significant events (tokenization, value change, transfer of rights, revaluation) **must** be recorded in NodeChain.  
A NodeChain record is the **only** thing that confers validity on an event.  
NodeChain is an append-only immutable ledger with ExecutionSnapshot and cryptographic chaining.

### 4.2. Proof of Transaction (PoT)

PoT is the **only gate** for the origin and change of value.  
Without a positive PoT verdict (`verified = 1`), value does not arise, does not change, and is not recognized as valid.  
PoT is institutional and process validation of the **fact of execution**, not consensus by hash power or stake.

#### PoT Criteria (P1–P4)

All four criteria apply to **every** process type in v1 (no per–asset-class subset).  
They are versioned with the canon semver.  
Evaluators: **quorum validators** + **Orchestrator** (coordination).  
Failure of **any** criterion → immediately `verified = 0` (with mandatory reason codes).  
Formal definitions live **in this canon** (not only in component docs).

| ID | Criterion |
|----|-----------|
| **P1** | The process is initiated in an allowed architectural context (valid institutional certificate + allowlist). |
| **P2** | The full sequence of execution stages has been completed. |
| **P3** | All significant states are recorded in NodeChain. |
| **P4** | The process is completed under the rules of the specific process type (deterministic result). |

`criteriaResult` for a positive verdict requires **all** of P1–P4 to pass.

### 4.3. The All-Seeing Eye

The All-Seeing Eye is an independent monitoring, audit, and alerting layer.  
It does **not** have veto or rollback rights.  
Its function is to **observe**, **record violations**, and **notify**.

### 4.4. Selective Custody

AST may hold **only its own funds** (reserves, commissions, own capitalization).  
Holding participants’ third-party funds is **forbidden**.

---

## V. RWA tokenization canons

### 5.1. Core rules

- AST does **not** appraise assets.
- AST accepts **only** an already confirmed institutional valuation.
- An asset is tokenized at the official price provided by the institution.
- After tokenization, AST (NodeChain) becomes the permanent registry of rights to that asset.

### 5.2. Primary tokenization process

1. The institution provides a document package containing the official asset valuation and a qualified digital signature.
2. The system verifies authenticity of the signature and documents.
   - Portal edge (admission only, never mints): institutional attestation and/or cryptographic **X.509 detached** verification of the document package hash against configured trust anchors (`docs/portal/QES-X509-D4.md`). Fail-closed order: chain must terminate at a configured trust anchor; only then is the detached signature verified under the leaf; optional institution-bind may still reject. A chain-error result is not a trust anchor. National QTSP/eIDAS profiles, CMS/PAdES-in-PDF, and OCSP/CRL remain residual.
   - Document assist may use optional OCR for image-only scans (`docs/portal/OCR-D5.md`); human confirmation remains mandatory; AST does not appraise.
   - Institution auth at the edge: shared secret (pilot), and/or proxy-terminated **mTLS** map, and/or **OIDC** bearer pilot hooks (`docs/portal/MTLS-OIDC-D6.md`). Full national IdP/JWKS remains residual.
   - Optional infra (Postgres index mirror, Redis session assist, Kafka/event out, JSON logs, K8s skeleton) must not become source of truth — journal remains SoT (`docs/infra/BLOCK-I.md`). Runtime stack remains NestJS (I6 S1).
   - Field go-live and external audit are owner ops after engineering packages (`docs/GO-LIVE-F1.md`, `docs/AUDIT-PREP-F2.md`, `docs/cutover/`); they do not change economic invariants.
   - Optional on-chain `ArosCoinView` may attest journal tip for explorers only — never free mint; never ERC-as-SoT (`docs/contracts/SOLIDITY-BLOCK-E.md`).
3. PoT confirms the fact that a confirmed valuation was provided.
4. NodeChain records creation of the token.
5. Primary minting of tokens occurs **strictly at the fixed institutional price**.

### 5.3. Lifecycle of a tokenized asset

After primary tokenization:

- The asset loses the ability to circulate fully in the traditional regime without updates in AST.
- Any significant event (rise/fall in value, transfer of rights, project development, etc.) **must** pass through AST.
- The traditional registry receives a mark that the asset is tokenized.

---

## VI. Token canons (AST Token Protocol)

### 6.1. Mission of the token

An AST token is a digital carrier of rights to a real asset.  
Its job is to reflect accurately the current state of rights and economic value of the asset in the network space.

### 6.2. Token architecture

AST defines its **own full protocol** — the **AST Token Protocol**.

Structure:

- **Canonical Layer** — token state always lives in NodeChain + PoT (sole source of truth).
- **Abstract Interface Layer** — AST’s own abstract token interface (not bound to Ethereum).
- **Representation Adapters** — plugins for compatibility with ERC-20, ERC-3643, ERC-1400, and any future standards.
- **Cross-Chain Layer** — abstract transport (support for any bridge protocols, current and future).

### 6.3. Token properties

- Future-proof (not dependent on a specific ERC standard).
- Maximally mobile and compatible.
- Fully preserves the AST canon.
- All critical operations (mint, burn, transfer, revaluation) pass through NodeChain + PoT.

### 6.4. Mechanism of token value change

- On confirmed **increase** in asset value → **new emission** of tokens.
- On confirmed **decrease** in asset value → **burn** of tokens.
- New emission is distributed **pro-rata to current holders**.
- Every supply change is bound to a specific confirmed process (PoT) and recorded in NodeChain.

### 6.5. Asset valuation

AST does **not** calculate asset value.  
AST accepts only an already confirmed institutional valuation and uses it as the basis for minting and subsequent changes.

---

## VII. Release Phase

### 7.1. Definition

Release Phase is a defined stage of system maturity at which the circulation regime for ArosCoin and asset tokens expands beyond internal roles (process unit and payment unit).

### 7.2. Activation conditions

Transition into Release Phase is possible **only** when both conditions hold at once:

- `reserveIndex > threshold`
- `velocity > target`

Where:

- `reserveIndex` — logarithmic measure of accumulated capitalization through confirmed work.
- `velocity` — measure of circulation activity.

### 7.3. Activation mechanism

- The `release_daemon` module continuously tracks metrics.
- When conditions hold, Release Phase activates automatically.
- Until activation, tokens exist only in internal roles (process unit + payment unit).
- After activation, a broader (external) circulation regime is possible.

### 7.4. Protection

Until Release Phase, any attempt to take process value into free market circulation is **architecturally blocked**.

---

## VIII. Implementation modules

### 8.1. Core modules

| Module | Purpose |
|--------|---------|
| `proof_of_transaction_engine` | PoT validation of the fact of execution |
| `nodechain_engine` | Process handling, ExecutionSnapshot assembly, validation and append |
| `tokenomics_service` | Emission / burn / accounting of ArosCoin and asset tokens |
| `settlement_controller` | Commission pool and post-factum payment distribution |
| `release_daemon` | Release Phase activation |
| `velocity_tracker` | Velocity calculation |
| `node_reputation_service` | Node reputation and weight |
| `resource_monitor` | Resource intensity and energy cost of operations |
| `ledger` | Append-only journal store (Transaction, ExecutionSnapshot) |

### 8.2. Module rules

- Each module implements strictly its own responsibility zone.
- Modules **must not** bypass NodeChain and PoT.
- All critical operations are logged in NodeChain.

---

## IX. Formulas and calculations

### 9.1. Confirmed volume

```
PoT_volume = Σ(tx.amount × tx.verified)
```

where `tx.verified = 1` only under a positive PoT verdict.

### 9.2. Process reserve index

```
reserveIndex = log10(1 + totalProcessVolume)
```

Soft growth reflecting long-term capitalization through confirmed work.

### 9.3. Internal value estimate (informational)

```
ArosCoin_internalPrice = base × reserveIndex
```

Used only for internal metrics. It is **not** a market price and is **not** used for minting (minting follows institutional valuation).

### 9.4. Transaction fee

```
fee = tx.amount × feeRate
```

### 9.5. Node payment (post-factum)

```
paymentToNode = (node_weight_in_tx × tx.fee) / Σ(node_weights)
```

### 9.6. Circulation velocity

```
velocity = processVolume_24h / circulatingSupply
```

### 9.7. Release Phase condition

```
ReleasePhase = (reserveIndex > threshold) ∧ (velocity > target)
```

### 9.8. Node reputation

```
nodeReputation = (Σ(successful_participations) / Σ(total_participations)) × uptimeFactor
```

### 9.9. Dynamic fee (optional)

```
dynamicFee = fee × (1 + overloadRate)
```

### 9.10. Token supply change principle

- On confirmed value **increase**:  
  `new_supply = current_supply × (1 + ΔValue / previous_value)`
- On confirmed value **decrease**:  
  `new_supply = current_supply × (1 − ΔValue / previous_value)`
- New emission / burn is distributed pro-rata to current holders.

---

## X. Hard prohibitions

- System self-appraisal of assets.
- Pre-mine and free emission.
- Staking, farming, passive income without execution.
- Holding third-party funds.
- All-Seeing Eye rights of **veto** and **rollback**.
- Bypassing NodeChain and PoT on any significant operation involving a tokenized asset.
- Speculative holding.

---

## XI. Invariants

- **I1.** Value arises only when `verified = 1` (PoT).
- **I2.** Every emission / burn is bound to a confirmed process.
- **I3.** Every significant event is recorded in NodeChain.
- **I4.** Determinism: same input → one result.
- **I5.** What is earned is retained; speculative holding is forbidden.
- **I6.** AST holds only its own funds.
- **I7.** The token always reflects the current confirmed value of the asset.
- **I8.** Until Release Phase, circulation is limited to internal roles.
- **I9.** New emission is always distributed pro-rata to current holders.

---

## XII. Operational defaults (v1)

These values are ratified for implementation defaults; changing them is a configuration or canon/governance matter as noted.

| Item | Default |
|------|---------|
| PoT confirmation timeout | 20 seconds |
| Orchestrator per-step timeout | 5-7 seconds (configurable) |
| Orchestrator process timeout | 30-60 seconds |
| Node suspend grace period | 60 min |
| Min ARO dust | 0.000000001 (10⁻⁹ ARO / 1 arx) |
| Commission split (nodes / AST) | 70% / 30% (ship default; configurable) |
| Sandbox example feeRate | 0.15% |
| Release config keys | `release.threshold`, `release.target` (numeric values config-only) |
| Primary ledger engine | RocksDB |
| Money library (TypeScript) | decimal.js |
| processId prefix pattern | `AST-{INST}-{YYYYMMDD}-` (+ UUIDv7 as defined in orchestrator pack) |
| Clock | **UTC only** |
| Environments | `local`, `test`, `sandbox`, `prod` |
| All-Seeing Eye analytic mirror max lag | 30 seconds |
| Kill switch / read-only mode | **yes** in v1 |
| PoT multi-node same institution | **1 vote total** per institutional certificate |
| Compensation after `verified = 1` | **not compensatable** |
| Mint succeeded, settlement failed | **retry settlement** (do not burn-compensate mint) |
| Oracle Gateway failure | **fail-closed** (process expired) |

## XIII. Closing

This document is the **final AST canon**.  
All architectures, code, workflows, GitHub Actions, documentation, and agent decisions **must** conform to it.  
Any deviation is a canon violation.

---

## XIV. Amendment log

Presentation-only portal changes are recorded here for traceability; entries
below do not alter any invariant, formula, or hard prohibition above.

- **2026-09-22** — `portal/frontend` visual redesign: shared dark theme,
  one transparent top navigation across all public pages, and the AST
  Portal cabinet's own navigation (NodeChain · Cabinet · Wallet ·
  Tokenization · Assets · Setting · Log out). No change to admission,
  PoT, attestation, idempotency, OCR, or auth behavior described in §5.2.

- **2026-09-22** (product-owner ruling) — **AFC clarified and cleared.**
  "AFC" (Aros Financial Core) names the process of executing the Aros
  API Contract between AST and Anchors — a contract-execution process,
  not a platform, not a custodian, and not a claim on AST's reserve
  ("the reserve is AST's own" continues to hold: AFC holds nothing of
  AST's). It is distinct from the historical `AFC_RESERVE` /
  custodial-entity confusion the original firewall was written to catch.
  AFC may appear in the portal UI (TECHNOlogic hub, Resources) as a
  named, separate process alongside AST. The firewall
  (`.github/scripts/canon-gate.sh`) was updated accordingly: "AFC" /
  "Aros Financial Core" removed from `FIREWALL`; ALB, LacMusa, Fiat/Crypto
  Anchor, Aros Logic Bridge, and Illumination Banking remain forbidden
  — those still name the rejected custodial/bridge concepts and are
  unaffected by this ruling.

- **2026-09-26** — `portal/frontend` public copy: placeholder pages
  (TECHNOlogic · AFC / AST, Institutions, Investment, Resources, AFC Docs,
  AST Docs, Blog, White paper, Deep dive, Contact) now render owner content
  packs from `portal/frontend/content-packs/` (moved from
  `fixtures/content-packs/` so the production image can read them); blog
  posts added. Presentation only: no change to admission, PoT, attestation,
  idempotency, OCR, auth, invariants, formulas or prohibitions. Public copy
  states the All-Seeing Eye as observe/record/notify with no veto or
  rollback (§4.3), ArosCoin as an internal process and payment unit that is
  not sold (§VII, I8), and AFC per the 2026-09-22 ruling above.

- **2026-12-05** — `portal/frontend` home page: the owner-approved landing
  (`public/home.html`) is served at `/` through a `beforeFiles` rewrite in
  `next.config.ts` (`docs/portal/HOME-LANDING.md`). It reuses existing public
  copy and links to the existing sections. Presentation only: no change to
  admission, PoT, attestation, idempotency, OCR, auth, invariants, formulas
  or prohibitions; the portal stays edge-only and never mints.

- **2026-12-05** — `portal/frontend` build and home copy: `app/layout.tsx`
  loads its fonts from self-hosted files in `app/fonts/` (`next/font/local`),
  so the production build no longer fetches Google Fonts. The home page
  header logo is larger, the navigation reads TECHNOlogic · Investment ·
  Company · Resources · Contact, and "TECHNOlogic" keeps its spelling in
  uppercase labels. Presentation only: no change to admission, PoT,
  attestation, idempotency, OCR, auth, invariants, formulas or prohibitions.

- **2026-12-05** — `portal/frontend` Settlement Simulator: the embed
  (`public/embed/settlement-simulator.html`) takes the owner's gradient
  visual style to match the new home (`docs/portal/SETTLEMENT-SIMULATOR.md`
  §14). Presentation only: scenarios, steps, texts and timing are unchanged;
  no change to admission, PoT, attestation, idempotency, OCR, auth,
  invariants, formulas or prohibitions.

- **2026-12-05** — `portal/frontend` Resources page: `/resources` is served
  as the Blog, a static page in the new portal style (`public/resources.html`,
  articles in `public/blog-pages/`) through `beforeFiles` rewrites in
  `next.config.ts` (`docs/portal/HOME-LANDING.md`). It reuses the existing
  blog copy; the documentation cards, key terms and FAQ are no longer shown
  on it. Presentation only: no change to admission, PoT, attestation,
  idempotency, OCR, auth, invariants, formulas or prohibitions.

- **2026-12-06** — `portal/frontend` presentation experiments committed as
  work in progress: two candidate looks for the Next.js pages (`lib/look.ts`,
  `lib/horizon/core.ts`, `components/{landing,sluice,horizon}/`,
  `components/ui/pack-page.tsx`, `styles/*.css`, `docs/portal/simulator-source/v5/`),
  chosen by a `portal-look` cookie until the owner picks one. The live home
  and Resources/Blog remain the static pages served through `beforeFiles`
  rewrites, so these files do not change what is deployed. Presentation
  only: no change to admission, PoT, attestation, idempotency, OCR, auth,
  invariants, formulas or prohibitions.

- **2026-12-06** — `portal/frontend` sign-in page and portal theme
  (`app/(auth)/login/page.tsx`, `lib/i18n/messages.ts`, `styles/design.css`,
  `app/layout.tsx`): the sign-in page becomes a plain Login + Password form
  (masked password, no prefilled values, no stack health banners, no
  institution list), and the whole Next.js portal is pinned to the dark AST
  design theme. Specified in `docs/portal/PORTAL-LOGIN-AND-THEME.md`.
  Presentation only: the request to `POST /v1/auth/login` and the session
  handling are unchanged. No change to admission, PoT, attestation,
  idempotency, OCR, auth behaviour, invariants, formulas or prohibitions.

- **2026-12-06** — `portal/` rebuild specified: the NodeChain journal becomes
  a separate, always-public, read-only surface and the institutional cabinet
  is rebuilt for asset tokenization (`docs/portal/NODECHAIN-PUBLIC-JOURNAL.md`,
  `docs/portal/PORTAL-TOKENIZATION.md`). Edge only: no change to admission,
  PoT, attestation, idempotency, OCR, invariants, formulas or prohibitions;
  the portal still never mints and NodeChain remains the sole source of truth.

- **2026-12-06** — `portal/frontend` navigation cleanup: the old Next.js pages
  TECHNOlogic (with AST/AFC subpages), Institutions, Investment and Contact are
  removed; `/technologic` is an intentionally empty page, other removed routes
  show an Error page, and the TECHNOlogic menu item opens the TECHNOlogic scene
  of the home page. Presentation only: no change to admission, PoT,
  attestation, idempotency, OCR, auth, invariants, formulas or prohibitions.
- **2026-12-06** — `portal/frontend` `/simulator` page heading: the framed
  simulator keeps its frame; its page heading now uses the same gradient
  headline, eyebrow and lead as the full-screen simulator. Presentation only:
  no change to admission, PoT, attestation, idempotency, OCR, auth,
  invariants, formulas or prohibitions.
- **2026-12-06** — `portal/` full Georgian version specified
  (`docs/portal/PORTAL-GEORGIAN.md`): all portal pages get a faithful Georgian
  translation and the EN / ქარ switch returns. Presentation and content only:
  no change to admission, PoT, attestation, idempotency, OCR, auth,
  invariants, formulas or prohibitions.
- **2026-12-08** — `portal/frontend` Georgian follow-up: the printable
  digitization certificate takes the UI language, and the simulator's currency
  list shows Georgian currency names from the browser's locale data. Presentation
  only: no change to admission, PoT, attestation, idempotency, OCR, auth,
  invariants, formulas or prohibitions.
- **2026-12-09** — `portal/` sign-in register: the edge records every sign-in
  attempt (no secrets) in an append-only security register, readable by the
  signed-in institution only; the NodeChain mark on the home page links to the
  public journal. Edge/presentation only: no change to admission, PoT,
  attestation, idempotency, OCR, mint, invariants, formulas or prohibitions.
- **2026-12-09** — `portal/` cabinet frame: NodeChain pages keep the cabinet's left
  menu for a signed-in institution and the header offers a way back to the cabinet; the
  cabinet content is centred between the left menu and a new right rail of links;
  colour and entrance motion added (reduced-motion respected). Edge/presentation only:
  no change to admission, PoT, attestation, idempotency, OCR, mint, invariants,
  formulas or prohibitions.
- **2026-12-10** — `portal/` TECHNOlogic page: `/technologic` becomes the science and
  technology laboratory page (animated colour backdrop, English and Georgian twins), and
  the same backdrop fades in behind the home page's TECHNOlogic scene. Static presentation
  only: no change to admission, PoT, attestation, idempotency, OCR, mint, invariants,
  formulas or prohibitions.
- **2026-12-15** — `portal/` TECHNOlogic page: same header as the home page, footer
  removed, headline reads "TECHNOlogic". Static presentation only: no change to admission,
  PoT, attestation, idempotency, OCR, mint, invariants, formulas or prohibitions.
- **2026-12-16** — `portal/` home page: scene 1 and card face 1 become the TECHNOlogic
  laboratory (five laboratory steps); scene 2 shows the Aros Studio logo without supporting text; scene 3 (AST) and scene 4 (AFC)
  supporting paragraphs are rewritten; the scene 5 card title reads "TECHNOlogic Simulator" and its text stays visible until the card leaves. On the `/technologic` page the three text steps are rewritten and two overlays (Explanation, Learn more; owner-provided text) are added. Three static cards under the scroll story open dialogs; the first carries the owner-provided cross-border payments text (figures not yet source-verified). Static presentation only: no change to admission, PoT, attestation,
  idempotency, OCR, mint, invariants, formulas or prohibitions.
- **2026-12-16 (product-owner ruling)** — the name firewall of `.github/scripts/canon-gate.sh` does
  not apply to `docs/portal/TECHNOLOGIC-LAB.md`, `portal/frontend/public/technologic.html` and
  `portal/frontend/public/technologic.ka.html`, which carry the owner-provided texts that name LacMusa
  and the anchors to explain the AFC process (same kind of exemption as the Settlement Simulator
  ruling of 2026-12-01). The vocabulary gate still scans these paths, and same-named files elsewhere
  stay checked. No change to PoT, attestation, idempotency, OCR, mint, invariants, formulas or
  prohibitions.

- **2026-12-16** — `portal/` header: a menu button opens the navigation on phones (up to 860 px)
  on all static pages and the sign-in entry in the header becomes a plain "Login" link instead of the white
  pill; the home scene text no longer sits behind the card on phones; the long documents of the three
  bottom cards on `/technologic` fit the phone width and its colour band matches the computer version;
  the Resources video caption drops the editing-program name. No change to PoT, attestation,
  idempotency, OCR, mint, invariants, formulas or prohibitions.

- **2026-12-30** — `portal/` labels and links: the main navigation and footer entry for `/technologic`
  reads "Aros Financial Core" (EN and KA static pages and the Next.js shell); the home laboratory scene
  heading reads "Aros Financial Core"; the home TECHNOlogic mark links to https://www.arostechnologic.com;
  the home Settlement Simulator scene drops its eyebrow and its card reads "Settlement Simulator"; the
  Settlement Simulator no longer shows the bottom note paragraph. No change to PoT, attestation,
  idempotency, OCR, mint, invariants, formulas or prohibitions.

---

**End of canon.**
