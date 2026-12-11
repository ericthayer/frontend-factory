---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D2
plan_refs: "§1.1, §7.1, §7.8"
---

# ADR 0002: LangGraph.js outer graph, Claude Agent SDK inner loops

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D2. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
LangGraph.js runs the outer state machine with a Postgres checkpointer and `interrupt()` for G0/G1/G5. Each node runs a short Claude Agent SDK loop in a sandbox through a single `runAgent(role, input)` adapter.

## Rejected options
- CrewAI: role-play abstraction hides control flow, and gates become prompts
- AutoGen: in maintenance (successor is Microsoft Agent Framework)
- Temporal: stronger durability, but a separate cluster and HITL built by hand. Pick it only if the org already runs it

## Deviations applied
- **X4 (approved 2026-12-11):** no LLM gateway for launch. Budgets, routing and redaction are enforced in the `runAgent` adapter (C1). Revisit after launch (M6).

## Consequences
Swapping the inner harness is a one-adapter change. Without a gateway at launch, key custody stays as a CI secret only.
