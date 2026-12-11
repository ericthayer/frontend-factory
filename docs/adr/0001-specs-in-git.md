---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D1
plan_refs: "§0.1, §0.5, §7.7"
---

# ADR 0001: Specs in git are the source of truth

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D1. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Specs (YAML for human-authored, JSON for generated) live in `specs/` and are validated against JSON Schema 2020-12 in `schemas/`. They change only through reviewed PRs. The Postgres spec registry is an index, not the master.

## Rejected options
- Registry/DB as master: not diffable or blame-able, and needs its own review UI
- MDX specs: prose mixed with data can't be parsed by gates (MDX is kept for docs output only)

## Deviations applied
- None

## Consequences
Every agent and human edits the same artifact. CI `validate` is the entry condition for every downstream node.
