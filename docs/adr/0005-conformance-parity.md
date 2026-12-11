---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D5
plan_refs: "§3.4, §3.6"
---

# ADR 0005: One conformance suite proves cross-framework parity

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D5. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
One Playwright suite generated from CIR (`getByRole` only, no framework internals) runs against all four Storybooks. Visual parity is checked against the Lit reference.

## Rejected options
- Per-framework test suites: behavior drift becomes invisible

## Deviations applied
- **X1 (approved):** the CodeGen MVP is React-only (M2). The Lit worker starts after M2. CIR portability gaps surface 1–2 waves later than the plan's Sprint 2.
- **X2 (approved):** no variant generation until the Lit worker lands (D7). M2/M3 run a single variant.

## Consequences
A test that needs a test id means the spec is under-specified.
