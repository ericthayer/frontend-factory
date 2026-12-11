---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D8
plan_refs: "§5.1, §7.9"
---

# ADR 0008: GitHub PR + Review Console is the review unit

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D8. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
The PR is the system of record. A thin Lit Review Console reads the evidence bundle and writes structured feedback JSON (`schemas/review-feedback.schema.json`) back as a check run.

## Rejected options
- Custom review platform: 8+ weeks to build, plus auth and audit to own
- Chromatic UI Review alone: covers visuals only

## Deviations applied
- **X5 (approved):** one `factory` GitHub App for launch, scoped by `factory.policy.yaml` path rules and CODEOWNERS. Split into six identities after launch (M6).

## Consequences
Audit trail, CODEOWNERS routing and branch protection come with GitHub.
