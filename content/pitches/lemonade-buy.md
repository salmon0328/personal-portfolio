---
title: "Lemonade"
ticker: "NYSE: LMND"
call: Long
order: 3
date: "Dec 2025"
event: "Nanyang Capital (Y1S1)"
team: "Koh Wen Yu, Keven Hong"
role: "[PLACEHOLDER: your role]"
currency: "$"
priceAtPitch: 73.59
target: 224
targetNote: "Corrected DCF base case after a post-pitch model review (pitched at $246.10)"
horizon: "12 months"
outcome: "Thesis partly right, trade wrong: $37.87 on 8 Dec 2026 (−49%)"
outcomeTone: bad
summary: "Headline losses hid improving unit economics: as reinsurance cessions fell, the combined ratio would fall far faster than the street expected."
deck: "/decks/LMND_Buy_Pitch_Portfolio.pdf"
model: "/models/LMND_Model_Portfolio.xlsx"
valuation:
  - { label: "P/E cross-check", value: 69, kind: scenario }
  - { label: "Bear case (DCF)", value: 111, kind: scenario }
  - { label: "Target (base DCF, revised)", value: 224, kind: target }
  - { label: "Bull case (DCF)", value: 283, kind: scenario }
  - { label: "Price at pitch", value: 73.59, kind: price }
  - { label: "Latest (8 Dec 2026)", value: 37.87, kind: latest }
---

## The call in one line
Headline losses hid improving unit economics. As reinsurance cessions fell (55% → 20%) and the gross loss ratio improved, the combined ratio would fall far faster than the street expected.

## Thesis
1. **The combined-ratio trajectory is misunderstood.** We expected ~90% within 3 years, against a street view of "high-90s at best". Drivers: less reinsurance, no agent commissions, and AI claims handling (LAE).
2. **Car insurance is underpriced.** Telematics pricing gives adverse selection against incumbents' books.

## Model review

The pitch model built 2026+ free cash flow from working capital that included cash and investments. Rebuilt as CFO + capex + net borrowing, the DCF gives bear $111 / base $224 / bull $283 (pitch: $68 / $246 / $309). A P/E cross-check (30x 2028E EPS of $2.31) gives only ~$69, or $55 discounted, so the DCF leans on insurance float.

## What happened next
| Date | Event | Price | Thesis check |
| --- | --- | --- | --- |
| 3 Dec 2025 | Pitch (buy entry) | $73.59 | |
| 22 Jan 2026 | Tesla FSD per-mile rates cut ~50%; 52-week high | ~$99 (+34%) | Car thesis news, not loss ratios |
| 28 Apr 2026 | Q1: revenue +71%, net loss ratio 82% → 63%; stock −13% next day | | **Operating thesis confirmed**, valuation pushback |
| 28 Jul 2026 | Q2: IFP +32%; EBITDA outlook unchanged; CFO to step down; stock −24% | $47.19 (−36%) | Price breaks well below entry |
| 5 Nov 2026 | Q3: revenue +73%, gross loss ratio 65% (from 62%), TTM 60%; ceded premium halved; first positive adj. EBITDA guided for Q4 2026 | | **Mixed:** loss ratio drifted up, reinsurance thesis played out |
| 8 Dec 2026 | Latest; consensus "Hold", average target $59 | $37.87 (−49%) | |

## Verdict
**Half right on the business, wrong on the stock.** Reinsurance cessions fell and the gross loss ratio is around 60%, both as argued. But a +233% target required a re-rating that a loss-making, high price-to-book insurer didn't get. The stock fell 42% YTD as growth spend rose and profitability was pushed to Q4 2026.

**When to exit:** the Jan 2026 spike to ~$99 (+34%) was driven by news, not by our thesis. That was the moment to take partial profit. A stop below entry would have triggered after Q2 (28 Jul) at about $47.

**What I learned:** a target that needs 3x upside needs a catalyst path, not just a better metric. Name the quarter where the market is forced to see it.

*Sources: Lemonade Q3 2026 shareholder letter; Motley Fool (29 Apr 2026); Montana Matos Substack (29 Jul 2026); Zacks via Yahoo (3 Nov 2026); Finviz (22 Jan 2026); Defense World/MarketBeat (8 Dec 2026).*
