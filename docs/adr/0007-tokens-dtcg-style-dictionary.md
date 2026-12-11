---
status: accepted
date: 2026-12-11
deciders: Eric
decision: D7
plan_refs: "§6.6, §6.1"
---

# ADR 0007: DTCG tokens built by Style Dictionary

## Context
`sdd-plan.md` v1.1 (2026-10-08) §0.1 decision D7. Ratified by Eric with the launch roadmap on 2026-12-11 (issue #2).

## Decision
Tokens are authored in DTCG with three layers (primitive → semantic → component), colors in OKLCH with hex fallbacks, and built by Style Dictionary into CSS vars, SCSS, a Tailwind v4 `@theme`, JS/TS, Swift and Compose.

## Rejected options
- ui-ux-pro-max `generate-tokens.cjs` output as the shipped build: a second build path
- Tailwind `tailwind.config.js` as primary: legacy in v4

## Deviations applied
- **X6 (approved):** the BrandKitAgent MVP uses the existing-assets path only. The brandkit image → vision path is ticket C9b, off the launch critical path.

## Consequences
One token build serves every framework. Style Dictionary version: see ADR-0011.
