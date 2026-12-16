title: Volume at the boundary between systems: a quantitative estimate of AFC's addressable market
date: 2026-12-06
summary: The total daily volume of institutional flows at the boundary between systems is estimated at $2.7–3.5 trillion a day.
author: Ketevan Arevadze
order: 2
tags: AFC, Market, Settlement
---
The total daily volume of institutional flows at the boundary between systems — transactions that have no automated atomic settlement path and require manual correspondent or bilateral settlement — is estimated at $2.7–3.5 trillion a day. The core of this figure is confirmed: $2.2 trillion a day of FX settlement without risk reduction (BIS, April 2022) plus at least $500 billion a day of same-day FX outside CLS (CLS, 2025). For the "new" platforms (Kinexys, Broadridge DLR, Citi Token Services, Partior, BUIDL, OUSG, HSBC Orion, EnsembleTX), the volume at the boundary is still small in absolute terms. Structurally, though, practically 100% of their external transactions go through manual correspondent banking. The operators themselves acknowledge this, as they are rapidly building interoperability frameworks (DBS–Kinexys, Ondo–Kinexys–Mastercard–Ripple, Broadridge–Fnality, Broadridge–HQLAX).

The main conclusion: AFC's real TAM is not the volume of these platforms but the gap between them. Each platform is an "island" of atomic settlement within its own perimeter. Everything that leaves it returns to the world of frozen nostro accounts and fragmentation, whose cost reaches $0.6–5.7 trillion of global GDP (WEF/Oliver Wyman, Jan. 2025).

## Key findings

### Macro level: the size of the "boundary" (verified)

**$2.2 trillion a day — FX turnover without settlement risk reduction.** BIS (Glowka & Nilsson, "FX settlement risk: an unsettled issue", Quarterly Review, Dec. 2022): "almost a third of deliverable FX turnover, or $2.2 trillion, was still at risk on any given day in April 2022, up from $1.9 trillion in April 2019". Breakdown: of the $2.2 trillion, about $1.6 trillion goes through other non-PvP mechanisms, and $550 billion is "on-us" with no protection. This is the most direct and authoritative indicator of the "boundary".

**At least $500 billion a day — same-day FX outside CLS, without PvP protection.** CLS (ShapingFX "Reimagining same-day FX", 2025), direct quote: "Most of the same-day FX settlement market, estimated to be at least USD500 billion, settles bilaterally and without PvP protection outside of CLSSettlement".

**$27 trillion frozen globally in nostro/vostro accounts** — Circle's estimate (analysis, 19 March 2025): "That $27 trillion in nostro and vostro accounts? It's essentially working capital held hostage to keep the pipes flowing". Important: estimates differ sharply. Other sources put the aggregate for the whole system at $400 billion to $1+ trillion, of which $15–25 billion sits at JPMorgan (FintechProf). The $27 trillion is most likely an upper, marketing-level bound and not a consensus.

**$146 trillion a year — wholesale cross-border payments.** Convera (on FXC Intelligence data, 2025): "The wholesale market, which consists of high-value transactions between commercial banks typically related to FX trading and related activities, amounted to an impressive $146 trillion in 2023".

**$0.6–5.7 trillion — the cost of fragmentation of the global financial system.** WEF + Oliver Wyman ("Navigating Global Financial System Fragmentation", Jan. 2025): "policy-driven fragmentation could cost the global economy $0.6 trillion to as much as $5.7 trillion in an extreme scenario — up to roughly 5% of current global GDP".

**The cost of manual handling:** Swift (press release, 17 Apr. 2025): "Financial institutions spend more than USD 1.6 billion each year on labour-intensive processes to investigate payments that get held up… with some of the largest global banks incurring more than USD 20 million annually in fees and penalties" (a new solution could save more than $600 million a year and cut time by about 80%). LexisNexis Risk Solutions: 14% of cross-border payments fail to complete and generate fees (on average $12 per rejected or corrected payment). PYMNTS: failed cross-border payments cost US merchants about $3.8 billion (2024).

### Summary table by system

| System | System volume (confirmed) | Volume at the "boundary" (manual / non-automated) | Data status |
| --- | --- | --- | --- |
| JPMorgan Kinexys | >$5 billion/day ADV; >$3 trillion cumulative | Not disclosed; about 100% of payments outside JPM's perimeter → manual correspondent banking | Gap / extrapolation |
| CLS Group | $7.9 trillion/day PvP (H1 2025) | At least $500 billion/day same-day outside CLS; $2.2 trillion/day FX without risk reduction (market share) | Confirmed (CLS, BIS) |
| Broadridge DLR | $368 billion/day ADV (Apr. 2026) | Cash leg of repo outside DLR; volume not disclosed | Data gap |
| Citi Token Services | "Billions" cumulative since 2024; network of up to 1,500 FIs / 250+ banks | Cross-bank payments: the receiving bank decides itself whether to credit, manually | Data gap |
| HSBC Orion | >$3.5 billion of digital bonds (cumulative) | Cash leg outside HSBC without atomic settlement DvP | Data gap |
| Ondo OUSG | ~$770 million TVL (Apr. 2026) | Redemption through 4 separate parties by hand (pilot of 6 May 2026); daily volume not disclosed | Data gap |
| BlackRock BUIDL | ~$2.3–2.9 billion AUM; 9 blockchains | Cross-network transfers (Wormhole) + fiat redemption (Circle); volume not disclosed | Partial / gap |
| Partior | >$1 billion cumulative (Nov. 2024) | Payments in currencies outside USD/EUR/SGD → correspondent banking | Gap (no update) |
| HKMA EnsembleTX | 7 banks; first transaction HK$3.8 million (Nov. 2025) | Interbank HKD via RTGS; cross-border — manual | Data gap |
| DLR + HQLAX | Broadridge investment Apr. 2026 | Collateral movement DLR↔HQLAX — volume not disclosed | Data gap |

## Details

### 1. JPMorgan Kinexys

ADV above $5 billion a day (some sources say above $7 billion a day), cumulative volume above $3 trillion; the target is to double to more than $10 billion a day (J.P. Morgan materials, 2026; American Banker). For scale: J.P. Morgan Payments as a whole processes $10 trillion a day. Structural fact: Kinexys works only between clients who hold deposits at JPMorgan; for a client of a non-JPMorgan bank, the payment goes through traditional correspondent banking. This is what gave rise to the DBS–Kinexys framework (11 Nov. 2025), whose aim is to "reduce fragmentation", because "existing single-bank solutions for tokenized deposits work only between clients of one institution" (Ledger Insights) — a direct acknowledgement of the "boundary". The exact share of Kinexys flow that goes through external correspondent banking has not been disclosed publicly (a gap). A reasonable extrapolation is a significant share, given Kinexys's "hundreds" of clients against thousands of banks worldwide.

### 2. CLS Group

CLSSettlement settled an average of $7.9 trillion a day in PvP mode in 18 currencies in H1 2025 (CLS, Eurofi magazine, Sept. 2025: "In the first half of 2025, CLS settled an average daily value of USD7.9 trillion… capturing 90% of the CLSSettlement addressable market", +12% y/y); the one-day record is $19.1 trillion — 20 June 2024. The "boundary" shows in two places:

- Same-day FX outside CLS: at least $500 billion a day, bilaterally, without PvP (CLS, 2025).
- FX without any risk reduction: $2.2 trillion a day (BIS 2022) — currencies that CLS does not cover (growing EM currencies, whose share rose from $0.2 trillion in 2010 to $0.7 trillion in 2022), plus "on-us without protection".

CLSNet (bilateral netting for 120+ currencies): ADV about $148 billion, record $593 billion — itself a "workaround" layer for flows that cannot fit into PvP.

Outside CLS, the dollar value is full principal (Herstatt) risk; inside CLS it is eliminated by PvP. EFAMA estimated that the move to T+1 in the US would push about $50–70 billion a day out of CLS (The TRADE, 2024).

### 3. Broadridge DLR

ADV $368 billion a day (April 2026; +268% y/y), monthly volume about $8 trillion (Broadridge, 4 May 2026). Repos open and close every 24–48 hours. The "boundary" is the cash leg of the repo when it connects to a system outside DLR. The DLR + Fnality demonstration (9 April 2025) addressed exactly this: real-time DvP for intraday repo, using a digital representation of funds in accounts at central banks as the settlement rail — a link between DLR and settlement money that did not exist before. Broadridge's investment in HQLAX (21 April 2026) and the migration to the Canton Network aim at collateral mobility between DLR and HQLAX. The specific daily volume of collateral that requires cross-system manual orchestration has not been disclosed (a gap).

### 4. Citi Token Services

Launched in 2024; cumulatively processed "billions of dollars" (Citi, 2025); operates in the US, the UK, Singapore and Hong Kong. The 24/7 USD Clearing network has 250+ banks in 40+ markets (up to 1,500 FI clients globally). The structural "boundary": CTS tokenizes liquidity inside Citi's network. When a Citi client pays a client of a non-Citi correspondent bank, the receiving bank itself decides whether to credit the funds immediately — there is no atomic settlement, and manual confirmation/matching is needed. The daily volume of cross-bank transactions with manual intervention, and the share of failures, has not been disclosed publicly (a gap).

### 5. HSBC Orion / digital bonds

Orion has supported the issuance of more than $3.5 billion of digital bonds cumulatively (sovereign, supranational, corporate), including the largest digital bond — Hong Kong's multi-currency "green" bond at $1.3 billion (2025). The UK DIGIT pilot (HSBC Orion selected on 12 Feb. 2026) will test on-chain settlement of the cash leg with tokenized commercial-bank deposits for atomic settlement DvP — closing a gap where the cash leg previously came from outside HSBC's system with no atomic settlement path. The volume of this gap has not been disclosed (a gap); the gilt market as a whole is more than £2.6 trillion of outstanding debt.

### 6. Ondo Finance (OUSG)

OUSG TVL about $770 million (April 2026) on Ethereum, Solana, XRPL and Polygon; Ondo's total TVL exceeds $3 billion. The pilot of 6 May 2026 (Ondo + Kinexys by J.P. Morgan + Mastercard MTN + Ripple/XRPL) was the first near-real-time cross-border, cross-bank redemption of tokenized US Treasuries: Ripple redeemed OUSG on XRPL (under 5 seconds), Ondo initiated fiat through Mastercard MTN → Kinexys debited the Blockchain Deposit Account → USD settlement reached Ripple's Singapore account through J.P. Morgan's correspondent network. In other words, even the "successful" pilot relied on 4 separate parties and on correspondent banking in the final leg; traditionally such settlement takes 1–3 business days. The daily/weekly volume of OUSG redemptions has not been disclosed (a gap); terms — mint/redeem 24/7, 0% fee, minimum $5,000.

### 7. BlackRock BUIDL

AUM about $2.3–2.9 billion (a spread between sources; a peak of about $2.9 billion in mid-2025, falling to about $2.3 billion in early 2026); on 9 blockchains through Wormhole (Ethereum about 40%, the rest on other networks). The "boundary": cross-network transfers (Wormhole) and fiat redemption through Circle's USDC pool (24/7, atomic settlement liquidity). The specific daily volume of BUIDL cross-network transfers and of fiat redemptions through Circle has not been disclosed (only the Wormhole aggregate exists — $17.6 billion in 2025 across all assets on the network). The only hard flow figure is about $447 million of outflow in August 2025 (CCN); monthly dividends are $4–8 million.

### 8. Partior

Supports USD, EUR and SGD; plans AED, AUD, BRL, CAD, CNH, GBP, JPY, MYR, QAR and SAR. Cumulative volume of "more than $1 billion" is the last public figure (Nov. 2024, at the time of Deutsche Bank's investment); there is no update for 2025–2026 (a critical gap). When a Partior participant pays a bank outside the Partior network, or in a currency outside USD/EUR/SGD, the flow moves to correspondent banking. Integration with OSTTRA/Baton (June 2025) for FX PvP is an attempt to extend coverage exactly at the "boundary". (Note: $20–30 billion a day and $17 trillion cumulative are Baton Systems volumes, not Partior's.)

### 9. HKMA EnsembleTX

The real-transaction phase (from November 2025, through the whole of 2026); 7 banks (BOCHK, CCB Asia, Fubon, Fusion, StanChart HK, BEA, HSBC HK) + BlackRock, Franklin Templeton, HKEX, Ant. The first live cross-bank transaction — HSBC transferred HK$3.8 million (about $489,000) for Ant International to a wallet at another bank (13 Nov. 2025). Interbank settlement goes through HKD RTGS (not 24/7 atomic settlement — HKMA plans an upgrade to tokenized central bank money). Each bank has its own DLT infrastructure, so interbank flow requires cross-DLT orchestration. The projected aggregate volume has not been disclosed (a gap).

### 10. DLR + HQLAX

See item 3. The specific volume of collateral between DLR and HQLAX has not been disclosed (a gap).

## Notes and limitations

**Verified against primary sources:** CLS ADV $7.9 trillion (H1 2025); $2.2 trillion a day of FX without risk reduction (BIS 2022); at least $500 billion of same-day outside CLS (CLS 2025); Kinexys >$5 billion a day; DLR $368 billion a day (Apr. 2026); Citi 250+ banks / "billions" cumulative; HSBC Orion >$3.5 billion; OUSG about $770 million; $0.6–5.7 trillion of fragmentation (WEF/Oliver Wyman); Swift $1.6 billion a year; the DBS–Kinexys, Broadridge–Fnality, Broadridge–HQLAX and Ondo redemption pilots.

**Estimates/extrapolations:** The total "boundary" of $2.7–3.5 trillion a day is the verified FX gap ($2.2 trillion without risk reduction, partly overlapping the at least $0.5 trillion of same-day) plus a rough add-on for correspondent/repo/settlement flows outside atomic settlement systems; accuracy ±30% and more. This is not a double count with the platforms' volumes — it is volume that physically goes through manual handling today.

**Critical gaps (not disclosed publicly):** the share of Kinexys outside the perimeter; the daily volume of Citi's cross-bank failures; the cash leg of repo outside DLR; the DLR↔HQLAX collateral volume; OUSG daily redemptions; BUIDL cross-network volume; Partior's volume in 2025–2026 (frozen at ">$1 billion" since November 2024); the EnsembleTX aggregate forecast. Any figure on these items is an extrapolation and not a fact.

**Differences between sources:** The $27 trillion in nostro is Circle's estimate (March 2025), not BIS data; competing estimates give an aggregate of $400 billion to $1 trillion; BUIDL AUM ($2.3 vs $2.9 billion) and Kinexys ADV ($5 vs $7 billion) differ by date; consulting figures ($20 per transaction, McKinsey 2018; $120 billion, Oliver Wyman/JPM 2021) are outdated and supplied through third-party sources.

Many figures for the "new" platforms come from crypto media (secondary sources, to be marked as approximate); the primary and reliable sources are BIS, CLS, Swift, WEF/Oliver Wyman and banks' press releases.
