---
title: "CogniLearn"
order: 2
date: "Deep Learning Week 2026"
team: "Team jaijai: Tan Dan Feng, Koh Wen Yu, Tan Si Ling, Xu Xia, Lee Yi-Shinn"
role: "System architecture and the final presentation"
highlight: "Top 10, Microsoft track, Deep Learning Week 2026"
summary: "An explainable AI study companion that diagnoses why a student gets things wrong, prioritises what to revise and builds a plan."
tags: ["React", "FastAPI", "Supabase", "GPT-4o", "XGBoost + SHAP", "MediaPipe"]
github: "https://github.com/tdfffffffff/Cognilearn-DLW26-Jaijai"
codeNote: ""
demo: ""
---

## The problem
Learning platforms record plenty of data, but students get scores that say *what* happened ("6/10"), not *why* or *what to do next*. The same wrong answer can come from a knowledge gap, carelessness, a misconception, failing to transfer a concept, forgetting, or exam anxiety. CogniLearn closes the loop: **diagnose → prioritise → plan**, and explains every output in plain English.

## What it does
| Module | What it does | How |
| --- | --- | --- |
| Cognitive Fingerprint | Labels each student-topic with one of six error types (anxiety, careless, decay, knowledge gap, misconception, transfer failure) and says why | XGBoost classifier on 7 interpretable features, with SHAP attributions |
| Study Brief | Ranks today's risk topics and builds a timed plan | Forgetting-curve risk, R(t) = e^(−t/S), plus a scheduler |
| Agent pipeline | Diagnosis → Planner → Intervention → Evaluator, each reading the previous step's output | Four sequential agents in the backend |
| Quiz Me / Teach Me | Ask, quiz and explain-it-aloud modes that update the profile | Retrieval over curriculum notes (top-3) with GPT-4o; Web Speech transcription |
| Knowledge Graph | Prerequisite map where risk spreads from weak topics to the ones that depend on them | Force-directed graph with risk propagation |
| Attention Monitor | Opt-in fatigue tracking with break reminders | MediaPipe Face Mesh in the browser (eye aspect ratio, PERCLOS, blink rate); no video leaves the device |
| My Data | Shows what is stored; export and delete | Backend-only data access, user-scoped tables |

## My part: the architecture
- **One path to the data.** The browser signs in with Supabase Auth, but every read, write and model call goes through FastAPI after it verifies the JWT. Secrets stay server-side and access control lives in one place.
- **Contracts first.** We fixed the JSON each page expects before building, so five people could work in parallel and swap mock data for real endpoints at the end without UI rework.
- **Explainable by default.** Every prediction carries factor-level reasons: "flagged as anxiety mainly because timed accuracy is 25 points below untimed".
- **Privacy by design.** Face tracking runs on-device and only derived scores reach the backend.
- I also built and delivered the final presentation.

## Results
- Top 10 in the Microsoft track at Deep Learning Week 2026.
- Error classifier: 0.84 accuracy and 0.83 macro-F1 on a 200/50 split. Careless and decay reached F1 1.00; transfer failure was hardest at 0.63.
- About 1.8 s average API response in a 5-user local load test.

## Honest limits
The training data was synthetic, generated from rule-based patterns for each error type, so the classifier mostly learned rules we wrote. The accuracy figure is a pipeline check, not evidence it works on real students. Retrieval quality was checked by hand rather than with recall@k. Next steps would be real learning-platform logs and an A/B test over a semester.

## What I learned
A good model is useless if the data flow between components is badly designed. Fixing the contracts and the single backend path early saved the most time.
