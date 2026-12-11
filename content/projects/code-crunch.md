---
title: "Bloomberg Code Crunch"
order: 3
date: "Sep–Oct 2025 · semi-finals"
team: "Team StackUnderflow: Benedict Tan Jun Guang, Loo Kai Yin, Koh Wen Yu, Oh Li Wei"
role: "[PLACEHOLDER: your part]"
highlight: "Signal → sizing → backtest pipeline on Bloomberg BQL, then an audit of its own backtest"
summary: "A sector-neutral ESG-transition long–short strategy on the S&P 500, and an honest post-mortem of what the backtest got wrong."
tags: ["Python", "Bloomberg BQL", "Quant research"]
github: ""
codeNote: "[PLACEHOLDER: link to a cleaned public notebook, if you publish one]"
demo: ""
---

## The idea
Go long S&P 500 names with a *low* ESG score today but strong governance, environmental and social foundations relative to sector peers, plus analyst upside. Short ESG "darlings" with weak foundations that trade rich. The bet is that the market prices the headline score, not its trajectory.

## How it works
1. **Data:** one Bloomberg BQL request pulls 10 fields for the ~500 index members.
2. **Sector-neutral factors:** each factor is a percentile rank *within* its GICS sector, so the book isn't a sector bet in ESG clothing.
3. **Composite:** 0.85 × transition score (potential, governance, environmental, credibility) + 0.15 × valuation upside.
4. **Sizing:** rank-based exponential decay with the top weight pinned at exactly 10%, solved for α with Brent's method. It is scale-invariant across basket sizes.
5. **Backtester:** strategy-agnostic, 48 quarterly rebalances (2014–2025), reporting Sharpe, Sortino, drawdown, VaR, stress regimes and sector attribution.

## The post-mortem (the most valuable part)
On reviewing it afterwards, I found the backtest was invalid:
| Problem | Evidence |
| --- | --- |
| Look-ahead bias | The `as_of_date` never reached the data request, so a 2014 portfolio used 2025 ESG scores. Runs 2.5 years apart produced identical baskets. |
| Survivorship bias | Only 110 distinct tickers held across 11 years, all current members |
| Injected alpha | A line added random returns with a 5 bp daily mean (≈ +12.6%/yr): essentially the whole reported result |
| Silent synthetic fallback | Parse failures fell back to a model that assumed the signal worked |
| No costs | The cost function existed but was never called |

**Lesson:** I now try to break a backtest before trusting it: change the date and check that the portfolio changes, count distinct names, and delete every line that touches returns directly. *The headline return is not quoted as a result.*
