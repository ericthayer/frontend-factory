---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D10
plan_refs: "§2.6, §5.6"
---

# ADR 0010: Review backpressure caps throughput

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D10. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Intake pauses when the review queue exceeds its WIP limit. Each loop gets only as much autonomy as it can cheaply verify (light switch per loop, set in `factory.policy.yaml`, never in prompts).

## Rejected options
- Unlimited generation: builds comprehension debt and turns into a dark factory by accident

## Deviations applied
- **X8 (approved):** with a one-person review pool, the WIP limit is **3 open factory PRs awaiting Eric** in total, replacing 6 per designer and 8 per engineer.

## Consequences
Eric's review throughput sets the factory's pace on purpose.
