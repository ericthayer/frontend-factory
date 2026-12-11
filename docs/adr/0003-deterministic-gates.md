---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D3
plan_refs: "§0.1, §4.4"
---

# ADR 0003: Deterministic code decides pass/fail

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D3. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Gates are deterministic code. Narrow LLM verifiers (one rule, one rubric) can block only after calibration shows ≥ 90% agreement with human reviewers and ≤ 5% false blocks. Below that they warn. Verifiers never decide a11y or perf.

## Rejected options
- LLM-graded gates: the model grades its own homework, and results don't reproduce

## Deviations applied
- None

## Consequences
Every gate result can be reproduced from the run ledger. Verifiers are post-launch (M6).
