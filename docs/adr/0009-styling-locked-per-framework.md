---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D9
plan_refs: "§3.2, §3.3"
---

# ADR 0009: Styling approach is locked per framework

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D9. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
React uses CSS Modules, Vue `<style scoped>`, Angular component styles, Lit Shadow DOM `static styles`. All values come through CSS custom properties. Styling technology is not a variant axis.

## Rejected options
- styled-components: maintenance mode, and runtime CSS-in-JS conflicts with RSC
- Varying styling per variant fragments the system

## Deviations applied
- None

## Consequences
Lint enforces no inline styles except custom-property passthrough.
