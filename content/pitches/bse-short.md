---
title: "BSE Ltd"
ticker: "NSE: BSE"
call: Short
order: 1
date: "Oct 2026"
event: "BAM Singapore Stock Pitch Challenge"
team: "Long Story Short: Koh Wen Yu, Cleveland Law, Judith Yang"
role: "[PLACEHOLDER: your role, e.g. financial model and Thesis 1 data work]"
currency: "₹"
priceAtPitch: 3248.30
target: 1980
targetNote: "Revised from ₹1,924 after a post-pitch model review"
horizon: "12 months"
outcome: "Against us so far: ₹4,114.50 on 9 Dec 2026 (+26.7%)"
outcomeTone: bad
summary: "The market priced a one-off market-share gain as BSE's new run-rate, while the options premium pool it earns fees on was shrinking."
deck: "/decks/BSE_Short_Pitch_Portfolio.pdf"
model: "/models/BSE_Model_Portfolio.xlsx"
valuation:
  - { label: "Bear case", value: 915, kind: scenario }
  - { label: "Target (base, revised)", value: 1980, kind: target }
  - { label: "Bull case", value: 3535, kind: scenario }
  - { label: "Price at pitch", value: 3248.30, kind: price }
  - { label: "Latest (9 Dec 2026)", value: 4114.50, kind: latest }
---

## The call in one line
The market was pricing a one-off market-share gain as BSE's new run-rate. BSE is paid on options *premium*, not notional, and the premium pool was shrinking.

## Thesis
1. **The options premium pool is capped.** Industry premium fell from ₹976bn/day (Apr 2026) to ₹610bn (Aug) because of RBI prop-funding curbs, a 50% STT rise and VIX near 12. 88% of individual traders lost money in FY26, and active traders fell 18%.
2. **The share gain was a one-off.** BSE's share of index premium doubled (14% → 28%) only because SEBI cut NSE's other weekly expiries in Nov 2024. No other weekly expiry is left to take.
3. **Costs rise while revenue stalls.** The tech budget roughly doubles, so the EBITDA margin compresses from 64% (FY26) toward 59%.

## How we got there
- **Fee identity:** options revenue = premium ADTO × 247 sessions × 3.25 bps × 2 sides. We rebuilt it from SEBI and BSE monthly data and reconciled it to reported revenue.
- **Primary data:** contract-level tenor mix (45% of premium is same-day expiry), BSE vs NSE "richness" (premium per ₹ of notional: ~10 vs ~20 bps), and trader headcount.
- **Street vs us:** consensus needs BSE premium about 50% above the current run-rate by FY28. We model FY28 EPS flat on FY26.
- **Valuation:** FCFE DCF (60%), P/E and EV/EBITDA on FY28 (20% each). Bear ₹915, base ₹1,921, bull ₹3,535.

## Model review

A post-pitch check found the operating-assumptions selector left on Bear. With Base restored, the base DCF is ₹1,924 and the 60/20/20 target is ₹1,980 (−39%); all 30 model checks pass. The bigger gap is earnings: H1 FY27 PAT (₹1,683cr) is already 58% of our full-year forecast.

## What happened next
| Date | Event | Price | Thesis check |
| --- | --- | --- | --- |
| 21 Oct 2026 | Pitch (short entry) | ₹3,248 | |
| 4 Nov 2026 | Q2 FY27 results: PAT ₹809 cr (+45% YoY, −7% QoQ); premium ADTO ₹22,531 cr/day (−24% QoQ) | ₹3,601 → ₹3,823 (+6%) | **Mixed.** Volumes fell as we argued (₹225bn/day is close to our ₹208bn FY28 path), but profit beat our ~₹740 cr estimate. |
| 13 Nov 2026 | Momentum continues | ₹3,938 | Against |
| 30 Nov 2026 | Closes above ₹4,000, our "review the position" level | ₹4,053 | **Risk trigger hit** |
| 9 Dec 2026 | Latest | ₹4,114.50 | −26.7% on the short |

## Verdict so far
The fundamental call on volumes is tracking, but the trade has lost money. The market looked through the QoQ volume decline to a 45% YoY profit jump, and our own risk rule (review near ₹4,000) was hit on 30 Nov. **A disciplined exit would have covered at about ₹4,050 for a ~25% loss.** The thesis can still play out over the 12-month horizon, but the timing was wrong.

**What I underweighted:** how far year-on-year comparisons flatter a business whose base is still the pre-gain year, and how strongly momentum and retail call buying supported the stock.
**What I'd watch now:** monthly premium ADTO after the VWAP settlement change (from 7 Dec), Q3 FY27 results (by mid-Feb 2027), and the 1 Feb 2027 Budget (STT on options).

*Sources: BSE Q2 FY27 results via Finology Ticker and IIFL (5 Nov 2026); INDmoney quote (9 Dec 2026); MarketsMojo weekly notes (14 Nov, 5 Dec 2026).*
