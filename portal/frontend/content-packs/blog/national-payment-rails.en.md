title: National payment rails are multiplying. The links between them are not.
date: 2026-12-06
summary: Governments from Brazil to Kazakhstan are building their own payment and digital-money systems. This post reviews what is public about each one, and where the open question sits: moving value from one system to another.
author: Ketevan Arevadze
order: 3
tags: AFC, Interoperability, Regulation
---
Governments are building their own payment and digital-money systems. Each project is serious, and each is designed around its own jurisdiction. This post reviews what is public about several of them. All facts are as of December 2026 and come from the sources listed at the end. Where sources disagree, the text says so.

## BRICS: different systems, no common currency

The payment systems of the BRICS countries are technologically different: India's UPI, Brazil's Pix, Russia's Mir and SBP, and the Chinese systems. They also run under different regulatory regimes. A single BRICS currency is considered politically out of reach in the short term, because the economies differ and there is no fiscal union. BRICS Pay is described by its authors as a decentralized system for cross-border financial messaging. At the BRICS summit in New Delhi in September 2026, cross-border payments were on the agenda, and press reports say BRICS Pay is not yet fully operational ([Al Jazeera](https://www.aljazeera.com/news/2026/9/16/what-is-brics-pay-and-can-it-rival-the-wests-swift-payments-system)). Messaging moves instructions. Moving the value itself between such systems is a separate question.

## China: mBridge connects central banks

Project mBridge reached the minimum viable product stage in mid-2024, and the BIS handed the project to its participants in October 2024. It connects central banks for real-time cross-border exchange of central bank digital currency. The core participants are the central banks of mainland China, Hong Kong, Thailand and the UAE. Saudi Arabia, which joined in 2024, has been reported to have withdrawn, and the Bank of Mongolia says it joined as a full member in June 2026. In January 2026, Reuters, citing Atlantic Council data, reported more than 4,000 cross-border transactions worth about $55.5 billion, roughly 95% of it in the digital yuan. It is a central-bank-centred model. How commercial banks and companies reach it is a separate matter.

## Brazil: Drex and programmable payments

The Central Bank of Brazil has been developing Drex, its digital currency, with an emphasis on programmability and smart contracts. Pilot projects ran into data-privacy challenges. According to press reports, in late 2025 the Central Bank shut down the original pilot platform and removed distributed ledger technology from the first phase. A new design is being defined, and there is no public date for use by individuals.

## UAE: a programme to rebuild the payment stack

The Central Bank of the UAE is running a Financial Infrastructure Transformation programme. It covers a domestic card scheme (Jaywan), an instant payments platform (Aani) and a digital dirham, which is being rolled out in phases during 2026. Sources differ on how far the retail launch has progressed. Its rules on stablecoins favor dirham-backed stablecoins and tokenized deposits over algorithmic or foreign ones.

## Turkey: the Digital Lira, and licensing

The Central Bank of Turkey ran the second phase of its Digital Lira project, focused on programmable payments and offline use. In August 2026 it was reported to have cleared 23 private-sector projects for a live sandbox. A 2024 law (No. 7518) requires licensing of crypto-asset service providers and the segregation of client assets.

## Kazakhstan and Uzbekistan

The National Bank of Kazakhstan gave the Digital Tenge legal status in January 2026 and, according to Kazinform, it became an official form of the national currency from 18 July 2026. Its design puts strong emphasis on programmability for government spending, for example making sure that funds for a railway are spent only on building materials. A regulatory sandbox operates in the Astana International Financial Centre. Uzbekistan requires crypto trading to run on licensed domestic platforms, and crypto cards have been approved at local banks.

## Georgia

Georgia has a registration regime for virtual asset service providers aligned with EU and FATF standards. The National Bank of Georgia has launched an AI sandbox in its regulatory laboratory, and is piloting a digital lari with Ripple as its technology partner.

## United States

The GENIUS Act of 2025 sets a federal standard for payment stablecoins. Non-bank entities may issue them, subject to capital and liquidity standards. On 21 October 2026 the OCC issued the first final rule implementing the Act, effective 18 January 2027. Anti-money-laundering and sanctions rules are being set separately with the Treasury ([The Block](https://theblock.co/news/regulation/2026-10-21-occ-final-rule-implementing-trump-signed-genius-act-421470)). An industry study led by U.S. banks has also looked at a regulated settlement platform on shared ledger technology.

## What these projects have in common

Each one is built for its own jurisdiction, with its own rules, its own regulator and its own technical design. That is how it should be. It also means that a transaction between two of them still has to cross a boundary between systems, which is the question our previous post, "Where there is no road today", looks at.

## What AFC does

Aros Financial Core (AFC) is a process. It runs when an institution calls the Aros API contract to settle a transaction that crosses a system boundary.

AFC does not hold, move or convert money. The licensed institutions on each side hold the funds and execute each leg on their own books. AFC coordinates the conditions: it checks that both legs are ready, lets them complete together and returns one confirmation of finality. If one leg cannot complete, neither is released.

AFC does not take a position on any country's rules. Every transaction arrives already screened: the institution that starts it runs KYC, AML and sanctions checks before the call, under the requirements of its own regulator. The systems named in this post are examples of national projects. They are not AFC partners.

Institutions interested in a pilot can contact us through [portal.arosfinancialcore.com](https://portal.arosfinancialcore.com).

## Sources

- [Project mBridge reached minimum viable product stage](https://www.bis.org/about/bisih/topics/cbdc/mcbdc_bridge.htm), Bank for International Settlements
- [Reshaping state-finance-tech nexus through central bank digital currencies: the case of the mBridge project](https://www.tandfonline.com/doi/full/10.1080/2833115X.2025.2539714), 2025
- [BRICS making progress on payment system](https://www.gisreportsonline.com/r/brics-payment-system/), GIS Reports
- [BRICS Pay: Decentralized Cross-Border Payments for BRICS+](https://www.brics-pay.com/)
- [BRICS Pay technical documentation](https://docs.brics-pay.com/BRICS_DCMS_Tech_Doc.pdf)
- [What is BRICS Pay, and can it rival the West's SWIFT payments system?](https://www.aljazeera.com/news/2026/9/16/what-is-brics-pay-and-can-it-rival-the-wests-swift-payments-system), Al Jazeera, September 2026
- [China-led cross-border CBDC platform mBridge surges past $55 billion in transaction volume](https://www.theblock.co/news/ecosystems/2026-01-17-china-led-cross-border-cbdc-platform-mbridge-surges-past-55-billion-in-transaction-volume-reuters-386057), The Block, citing Reuters, January 2026
- [Bank of Mongolia joins the mBridge Project](https://www.mongolbank.mn/en/r/12448)
- [Saudi Arabia exits China-backed mBridge CBDC project](https://cointelegraph.com/news/saudi-arabia-exits-china-backed-mbridge-cbdc-project-ft), Cointelegraph
- [FAQ: Drex, the digital Brazilian real](https://www.bcb.gov.br/en/financialstability/faq-drex), Banco Central do Brasil
- [O que aconteceu com o Drex](https://www.serasa.com.br/blog/o-que-aconteceu-drex/), Serasa
- [Brazil's CBDC strives to overcome data-privacy 'obstacle' as pilot tests evolve](https://www.globalgovernmentfintech.com/brazil-cbdc-drex-data-privacy-pilot-testing-phase-two/)
- [CBUAE publishes comprehensive report on progress made towards issuing the "Digital Dirham"](https://www.centralbank.ae/media/ot5dmbfl/cbuae-publishes-comprehensive-report-on-progress-made-towards-issuing-the-digital-dirham-en.pdf)
- [Digital Dirham set to transform UAE's payment ecosystem](https://www.khaleejtimes.com/business/finance/digital-dirham-set-to-transform-uaes-payment-ecosystem-with-secure-innovative-features), Khaleej Times, 2026
- [CBUAE launches a Financial Infrastructure Transformation Programme](https://aep.ae/en/news-media/press-releasesarticles/cbuae-launches-a-financial-infrastructure-transformation-programme-to-accelerate-the-digital-transformation-of-the-financial-services-sector/), Al Etihad Payments
- [Global Crypto Policy Review Outlook 2025/26](https://www.trmlabs.com/reports-and-whitepapers/global-crypto-policy-review-outlook-2025-26), TRM Labs
- [Digital Turkish Lira advances: Phase Two report highlights](https://www.paturkey.com/news/2025/digital-turkish-lira-advances-phase-two-report-highlights-25542/)
- [Turkey advances digital lira with live sandbox](https://www.techtimes.com/articles/322787/20260803/turkey-advances-digital-lira-live-sandbox-programmable-payments-among-five-categories), TechTimes, August 2026
- [The legal regime of crypto assets in Turkey and the role of regulatory institutions](https://www.admdlaw.com/the-legal-regime-of-crypto-assets-in-turkey-and-the-role-of-regulatory-institutions/)
- [How Digital Tenge could start changing life in Kazakhstan next year](https://astanatimes.com/2025/10/how-digital-tenge-could-start-changing-life-in-kazakhstan-next-year/), The Astana Times
- [Kazakhstan to officially launch digital tenge on July 18](https://qazinform.com/news/kazakhstan-to-officially-launch-digital-tenge-on-july-18-4b6c0b), Kazinform
- [Uzbekistan: 2 banks approved to transact digital currency cards](https://coingeek.com/uzbekistan-2-banks-approved-to-transact-digital-currency-cards/), CoinGeek
- [How to get a crypto (VASP) license in Georgia](https://gofaizen-sherle.com/crypto-license/georgia)
- [The National Bank of Georgia launches a pilot project for an A.I. sandbox](https://nbg.gov.ge/en/media/news/the-national-bank-of-georgia-launches-a-pilot-project-for-an-a-i-sandbox-within-its-regul)
- [Ripple will be the technology partner for NBG Digital Lari pilot](https://www.retailbankerinternational.com/news/national-bank-of-georgia-partners-with-ripple/), Retail Banker International
- [S.1582, GENIUS Act, 119th Congress](https://www.congress.gov/bill/119th-congress/senate-bill/1582/text)
- [Regulated payment stablecoins become a reality in the U.S.](https://www.stlouisfed.org/on-the-economy/2025/dec/regulated-payment-stablecoins-become-reality-us), St. Louis Fed
- [U.S. financial services industry study demonstrates feasibility of a regulated digital asset settlement platform](https://www.about.us.hsbc.com/newsroom/press-releases/us-financial-services-industry-study-demonstrates-feasibility), HSBC USA
