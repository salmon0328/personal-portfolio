---
title: "Tencent"
role: "AI Research Engineer Intern"
team: "Automated game-testing"
date: "May – Oct 2026"
location: "[PLACEHOLDER: city]"
summary: "Built the movement, training and evaluation tooling for AI agents that play games to test them."
tags: ["Python", "Reinforcement learning (PPO)", "Behaviour trees", "LLM tooling"]
---

## Context
I worked on AI agents that play games to test them, exploring maps and reaching objectives so that repetitive manual QA can be automated.

## What I built
- **Navigation and movement:** path following with re-planning, door handling, and detection of and recovery from getting stuck. I unified the movement commands onto one shared component so each fix applied everywhere.
- **Behaviour arbitration:** a general priority system that decides which agent behaviour controls movement at any moment, replacing one-off flags.
- **Reinforcement-learning navigation:** a PPO agent warm-started from expert demonstrations and trained with a curriculum from simple to harder tasks. Classical pathfinding plans the route and the learned policy handles local control.
- **Training infrastructure:** a faster training loop and a session orchestrator that let training run unattended for long periods.
- **Offline simulation and evaluation:** an offline copy of a game environment for safer, faster experiments, plus a coverage-evaluation tool with heatmaps that separates planner failures from model failures.
- **LLM developer tooling:** a harness that let LLM coding agents work with the running game during development.

## How I worked
I debugged by isolating layers, checking each component on its own before blaming the model. I validated every speed-up against the original version step by step before switching to it.

## What I learned
Most gains came from data quality and throughput, not model changes. Reward hacking behaves like backtest overfitting: the agent learns what you reward, not what you meant. Silent fallbacks behave like bad data, so I learned to make failures loud.
