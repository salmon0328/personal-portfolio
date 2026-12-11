---
title: "EMA BESS bidding hackathon"
order: 1
date: "Nov–Dec 2026"
team: "Solo"
role: "Strategy, market model, forecasting, backtesting, submission pipeline"
highlight: "Captures 82–86% of a perfect-foresight benchmark in backtests"
summary: "A month of open-loop bids for a 100 MW / 100 MWh battery in Singapore's wholesale electricity market, built on a replica of the market-clearing engine."
tags: ["Python", "Linear programming", "Forecasting", "Backtesting"]
github: ""
codeNote: "Code is private: IP is assigned to EMA under the call for proposals."
demo: ""
---

## The problem
A month of bids for a hypothetical 100 MW / 100 MWh battery in Singapore's wholesale electricity market: 1,440 half-hour periods across energy, regulation, primary and contingency reserve. Everything is submitted in advance (open-loop), with no feedback on what cleared or on the battery's state of charge.

## Key insight: price the opportunity cost first
Regulation pays every period at no energy cost, and a 100 MW offer barely moves its price (S$16.25 → S$16.03). Under EMA's rules, stored energy must back the reserve, so offering the full 100 MW needs **59.2 MWh in storage**. Energy above that level is the only energy that can be sold without losing regulation income.

## The strategy (regulation band)
- **Every period:** 100 MW of regulation at S$0.01, which always clears and is paid the clearing price.
- **Daily:** sell the ~33 MWh above the 59.2 MWh band in the three highest forecast periods, at max(S$230, 0.6 × forecast); on spike days only above S$400.
- **Early morning:** refill to 95 MWh with charge offers at the price cap, so the refill always clears. One failed refill during the 12 Oct outage would have cost S$127k.

## How it was built
1. **Market replica:** a co-optimised linear program over published offer stacks. Prices are the LP's shadow prices. It reproduces EMA's clearing prices in 99.8–100% of sampled periods.
2. **"Stack replay" forecast:** re-clear the three newest legally published offer stacks against the gate-legal demand forecast. On the October hold-out this gives correlation 0.87 and MAE S$35/MWh, versus 0.01 and S$98 for a naive forecast.
3. **No-lookahead as tests:** gate-closure (t − 65 min) and 28-day publication rules are unit tests, and the build fails if a future record leaks in.
4. **Tuning:** a 27-point grid on Jul–Sep, with October scored once as a hold-out. The optimum is flat (within S$5k), so the chosen setting is robust.

## Results (own replica backtests, S$ per month)
| Strategy | Jul–Sep avg | Oct (hold-out) |
| --- | ---: | ---: |
| Regulation only | ~0.98M | 1.77M |
| **Regulation band (submitted)** | **~1.25M** | **2.18M** |

- Regulation is 93–95% of revenue. Rejected alternatives: deeper spike discharges (up to −S$110k in October) and a month-long forecast-optimised arbitrage plan (−S$264k on Jul–Sep).

## What I learned
Before forecasting, check whether the price formula can be recovered. Here it could, which turned backtesting into exact simulation. The biggest gain came from counting opportunity cost, not from a better forecast.

*All figures are my own backtests in a replica market, not EMA's score. EMA's data is not shown.*
