---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D6
plan_refs: "§7.3"
---

# ADR 0006: Claude model routing, no fine-tuning

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D6. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Opus 5.5 for spec, codegen and remediation. Sonnet 5.5 for Storybook and Publish prose. Haiku 5.5 for triage and summaries. Fable 5.2 for capped second opinions. No fine-tuning: the learning loop is exemplar retrieval, versioned house-style rules and evals.

## Rejected options
- Fine-tuning: not in the current API lineup, freezes house style into weights, and has no instant rollback

## Deviations applied
- **X3 (approved):** the bake-off shrinks to 5 golden specs, React only, Opus 5.5 vs Sonnet 5.5 vs Fable 5.2 (ticket I1). GPT-6.1 and the 4-framework run move to after launch (M4/M6).
- **X7 (approved):** `claude-fable-5-2` replaces `claude-fable-5-1` (see ADR-0011 for verified IDs and prices).

## Consequences
Every model assignment is a default that the eval suite can overturn per route.
