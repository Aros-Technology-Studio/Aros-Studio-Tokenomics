title: Where there is no road today
date: 2026-12-06
summary: Inside their own networks, the largest settlement systems work well. Between them, money still moves the old way. This post looks at where those gaps are, using figures the institutions themselves have published.
author: Ketevan Arevadze
order: 4
tags: AFC, Settlement, Interoperability
---
Inside their own networks, the largest settlement systems work well. Between them, money still moves the old way. This post looks at where those gaps are, using figures the institutions themselves have published.

## Islands and the sea between them

Every large financial system is an island. Inside it, settlement is fast and both legs of a trade move together. J.P. Morgan clients pay each other instantly on Kinexys. CLS settles both sides of an FX trade at once for its members. Broadridge runs repo between participants on its own ledger.

When a transaction has to leave the island, it reaches open sea. There is no shared settlement there and no automatic coordination. There are correspondent banks, manual instructions, phone calls, cut-off times and one to three business days of waiting. For hours, one side has paid and the other has not yet received.

Trillions of dollars cross that sea every day. They do so because there is no other way across.

## How big the gap is

Three published figures give the scale.

| Figure | What it measures | Source |
| --- | --- | --- |
| $2.2 trillion a day | FX trades exposed to settlement risk in April 2022, about a third of deliverable turnover. One side pays and may not receive the other currency. | [BIS Quarterly Review, Dec 2022](https://www.bis.org/publ/qtrpdf/r_qt2212i.htm) |
| At least $500 billion a day | Same-day FX that settles bilaterally, without payment-versus-payment protection, outside CLSSettlement | [CLS, ShapingFX, Mar 2025](https://www.cls-group.com/insights/innovation/report-reimagining-same-day-fx-exploring-the-case-for-additional-settlement-cycles-shapingfx-series) |
| 1 in 10 | Cross-border payments that fail on the first attempt; only 2% of financial institutions report near-100% straight-through processing | [LexisNexis Risk Solutions, 2026](https://risk.lexisnexis.com/global/en/about-us/press-room/press-release/20261007-tifp-study) |

The BIS figure is almost fifty years after the 1974 failure of Bankhaus Herstatt, which gave this risk its name. It has grown with the market rather than shrunk.

## Where the edges show

The systems below all work, and several are large. The point is not that they fail. Each one ends somewhere, and the transaction has to keep going past that line.

| Platform | What works inside | Where the edge is |
| --- | --- | --- |
| [Kinexys by J.P. Morgan](https://cryptobriefing.com/jpmorgan-kinexys-blockchain-eight-currencies/) | More than $4 trillion processed since launch, over $7 billion a day, 8 currencies | Paying a client of a bank outside the network: correspondent banking or a dedicated bilateral link |
| [CLS](https://bankofcanada.ca/wp-content/uploads/2024/10/cls-presentation.pdf) | Payment-versus-payment for 18 currencies, over $7 trillion a day in 2024 | Same-day trades, and currencies outside the 18 |
| [Broadridge DLR](https://s203.q4cdn.com/209299927/files/doc_news/Broadridges-Distributed-Ledger-Repo-Processes-8-0-Trillion-in-July-2026.pdf) | $365 billion of repo a day on average, July 2026 | The cash leg often sits in a different system from the collateral leg |
| [Citi Token Services](https://www.citigroup.com/global/news/press-release/2025/citi-integrates-citi-token-services-with-24-7-usd-clearing-real-time-cross-border-payments-liquidity-management) | Linked to 24/7 USD Clearing, used by over 250 banks in more than 40 markets | Past Citi's network, the last leg runs on the receiving bank's own processing |
| [HSBC Orion](https://www.gov.uk/government/publications/update-on-the-digital-gilt-instrument-digit-pilot-issuance/update-on-the-digital-gilt-instrument-digit-pilot-issuance) | Over $3.5 billion of digital bonds; chosen for the UK digital gilt pilot, first issue due by Q1 2027 | A buyer whose cash sits in another system; the pilot adds a link to LSEG's depository for this |
| [Partior](https://e27.co/partior-adds-deutsche-bank-as-strategic-investor-in-us80m-fundraise-20241127/) | Live in USD, EUR and SGD; Deutsche Bank joined as EUR and USD settlement bank | Ten more currencies are planned, not live; banks that are not members |
| [HKMA EnsembleTX](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-5/) | Pilot since November 2025; 24/7 settlement in tokenised central bank money since November 2026 | Legs that leave Hong Kong |

The pattern repeats. Inside, settlement is coordinated. At the boundary, coordination falls back to people and messages.

## One redemption, six hops

On 6 May 2026, Ondo Finance, Kinexys by J.P. Morgan, Mastercard and Ripple completed what they called the first near-real-time cross-border, cross-bank redemption of a tokenized US Treasury fund. It was a real achievement. It also shows how much work one crossing takes.

1. Ripple redeemed part of its OUSG holding on the XRP Ledger.
2. Ondo processed the redemption and created a fiat payout instruction.
3. Mastercard's Multi-Token Network routed the instruction.
4. Kinexys received it and debited Ondo's Blockchain Deposit Account.
5. J.P. Morgan's correspondent banking network carried the funds across the border.
6. US dollars arrived in Ripple's bank account in Singapore.

The blockchain leg took under five seconds. The cash leg still ran through correspondent banking, and the route needed four separate companies agreeing to this one pilot ([CoinDesk](https://www.coindesk.com/markets/2026/05/07/ripple-jpmorgan-settle-first-cross-border-tokenized-treasury-redemption-on-xrp-ledger), [CryptoSlate](https://cryptoslate.com/jpmorgan-mastercard-and-ripple-complete-cross-border-tokenized-treasury-settlement/)).

The pilot proves a road can be built. It also shows that today each road is assembled by hand, from pieces, for one occasion.

## Bridges are being built, one pair at a time

The industry sees the gap and is working on it. Three recent examples:

- On 16 November 2026, DBS and Kinexys launched 24/7 transfers of tokenized US dollar deposits between Singapore and the US, with Partior coordinating settlement. Ant International is the first client ([Coin Edition](https://coinedition.com/jpmorgan-and-dbs-launch-24-7-cross-border-tokenized-dollar-transfers/)).
- On 2 November 2026, the HKMA moved EnsembleTX to 24/7 interbank settlement in tokenised central bank money ([HKMA](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-5/)).
- The UK digital gilt pilot will link HSBC Orion to LSEG's digital securities depository, so the bond can settle across two platforms ([GOV.UK](https://www.gov.uk/government/publications/update-on-the-digital-gilt-instrument-digit-pilot-issuance/update-on-the-digital-gilt-instrument-digit-pilot-issuance)).

Each of these connects two systems. The DBS–Kinexys link took a year from announcement to launch. A world of thousands of banks and dozens of ledgers would take decades to join this way, pair by pair.

## What AFC does

Aros Financial Core (AFC) is built for the stretch of water between the islands. AFC is a process. It runs when an institution calls the Aros API contract to settle a transaction that crosses a system boundary.

AFC does not hold, move or convert money. The licensed institutions on each side, which we call anchors, hold the funds and execute each leg on their own books. AFC coordinates the conditions. It checks that both legs are ready, lets them complete together and returns one confirmation of finality. If one leg cannot complete, neither is released.

Every transaction arrives already screened. The institution that starts it runs KYC, AML and sanctions checks before the call. AFC does not replace those checks.

The edges described above are the kinds of transactions AFC is designed for:

- a payment from one bank's tokenized network to a client of a bank outside it;
- same-day FX, or FX in currencies outside existing payment-versus-payment coverage;
- a repo or bond trade where cash and securities sit in different systems;
- a tokenized fund redemption paid out to an ordinary bank account.

For the institution, the integration is made once, with AFC, instead of one bilateral bridge at a time. The platforms named in this post are examples of where those edges sit. They are not AFC partners.

Institutions interested in a pilot can contact us through [portal.arosfinancialcore.com](https://portal.arosfinancialcore.com).

## Sources

- [BIS Quarterly Review: FX settlement risk, an unsettled issue](https://www.bis.org/publ/qtrpdf/r_qt2212i.htm), December 2022
- [CLS: Reimagining same-day FX, ShapingFX series](https://www.cls-group.com/insights/innovation/report-reimagining-same-day-fx-exploring-the-case-for-additional-settlement-cycles-shapingfx-series), March 2025
- [CLS presentation to the Bank of Canada](https://bankofcanada.ca/wp-content/uploads/2024/10/cls-presentation.pdf), October 2024
- [LexisNexis Risk Solutions: True Impact of Failed Payments 2026](https://risk.lexisnexis.com/global/en/about-us/press-room/press-release/20261007-tifp-study)
- [Kinexys expands to eight currencies, $4 trillion processed](https://cryptobriefing.com/jpmorgan-kinexys-blockchain-eight-currencies/), Crypto Briefing
- [Broadridge DLR processes $8.0 trillion in July 2026](https://s203.q4cdn.com/209299927/files/doc_news/Broadridges-Distributed-Ledger-Repo-Processes-8-0-Trillion-in-July-2026.pdf)
- [Citi integrates Citi Token Services with 24/7 USD Clearing](https://www.citigroup.com/global/news/press-release/2025/citi-integrates-citi-token-services-with-24-7-usd-clearing-real-time-cross-border-payments-liquidity-management), September 2025
- [HM Treasury: update on the DIGIT pilot issuance](https://www.gov.uk/government/publications/update-on-the-digital-gilt-instrument-digit-pilot-issuance/update-on-the-digital-gilt-instrument-digit-pilot-issuance), July 2026
- [Partior adds Deutsche Bank as strategic investor](https://e27.co/partior-adds-deutsche-bank-as-strategic-investor-in-us80m-fundraise-20241127/), e27
- [HKMA: Project Ensemble moves to 24/7 settlement in tokenised central bank money](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-5/), November 2026
- [Ripple, JPMorgan settle first cross-border tokenized Treasury redemption](https://www.coindesk.com/markets/2026/05/07/ripple-jpmorgan-settle-first-cross-border-tokenized-treasury-redemption-on-xrp-ledger), CoinDesk, May 2026
- [JPMorgan, Mastercard and Ripple complete cross-border tokenized Treasury settlement](https://cryptoslate.com/jpmorgan-mastercard-and-ripple-complete-cross-border-tokenized-treasury-settlement/), CryptoSlate
- [JPMorgan and DBS launch 24/7 cross-border tokenized dollar transfers](https://coinedition.com/jpmorgan-and-dbs-launch-24-7-cross-border-tokenized-dollar-transfers/), Coin Edition, November 2026
