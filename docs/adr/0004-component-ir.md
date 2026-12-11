---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D4
plan_refs: "§3.1"
---

# ADR 0004: Component IR (CIR) as the canonical contract

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D4. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Specs compile deterministically (no LLM) to a typed JSON Component IR covering anatomy, API, states, a11y contract and token bindings. CodeGen workers consume CIR, not YAML.

## Rejected options
- Mitosis: generic output that isn't idiomatic, and it can't target react-aria, CDK or Lit controllers
- Lit-only + framework wrappers: cheapest, kept as the fallback if the multi-framework cost proves unaffordable
- Zag.js: no Angular or Lit adapters
- LLM reads YAML per framework: no single contract to diff, test or cache

## Deviations applied
- None

## Consequences
CIR is versioned and additive. Gaps found in one framework extend CIR for all four.
