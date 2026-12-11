---
status: proposed
date: 2026-12-11
deciders: Eric
ticket: A0 (#15)
---

# ADR 0011: Toolchain version pins

## Context

`sdd-plan.md` was written 2026-10-08 and names tools by loose ranges ("Angular 20+", "Storybook 9+",
"Style Dictionary v4+"). Two months later several tools have shipped new majors. Ticket A1 scaffolds the
monorepo and needs exact, verified pins. Approved deviation X7 replaces Fable 5.1 with Fable 5.2.

Every version below was checked on 2026-12-11 against the npm registry (`npm view <pkg> version dist-tags
peerDependencies engines --json`) unless another source is named. Peer ranges were used to check that the
pins install together.

## Decision

Pin the versions in the table. `toolchain.pins.json` at repo root is the machine-readable copy for A1.
Range policy: `^` for packages at 1.x or above; `~` for 0.x packages and TypeScript; exact for `pnpm`
(`packageManager`) and `@anthropic-ai/claude-agent-sdk` (0.x with near-daily releases).

Two constraints drive the choices:

1. **TypeScript 6.0, not 7.** TS 7.0.2 is `latest`, but `@angular/compiler-cli@22.3.3` and
   `@angular/build@22.3.1` require `typescript >=6.0 <6.1`. One TS version for the whole workspace keeps
   lint/type jobs uniform, so all four targets use `~6.0.3`.
2. **Storybook 10.x, not 11.** Storybook 11.0.0 shipped 2026-12-01 (10 days ago). 10.6.10 supports
   Angular 18–22, Vitest 4–5 and TS 6. Re-evaluate 11 in a follow-up ticket after its first minors.

| Tool | Pin | Plan said | Source | Checked | Notes / risk |
|---|---|---|---|---|---|
| Node.js | 26.x (Active LTS "Lithium", 26.15.0) | unstated | https://nodejs.org/dist/index.json | 2026-12-11 | All engines below accept `>=26`. Fallback: 24.x (Krypton, 24.24.0) |
| pnpm | 12.29.0 (exact) | unstated | npm `pnpm` | 2026-12-11 | `packageManager` field. Changesets 3 needs pnpm >=10 |
| Turborepo (`turbo`) | ^2.11.14 | unstated | npm `turbo` | 2026-12-11 | |
| TypeScript | ~6.0.3 | "TS strict" | npm `typescript` | 2026-12-11 | 7.0.2 is latest; held back by Angular peer range (see above) |
| Vite | ^8.4.2 | unstated | npm `vite` | 2026-12-11 | Vitest 5 and SB 10 renderers accept ^8 |
| React / react-dom | ^19.3.1 | React 19 | npm `react` | 2026-12-11 | |
| react-aria | ^3.54.0 | react-aria hooks | npm `react-aria` | 2026-12-11 | Peer accepts React 19 |
| Vue | ^3.5.47 | Vue 3.5+ | npm `vue` | 2026-12-11 | 3.6 is in RC (3.6.0-rc.18); stay on 3.5 |
| Reka UI | ^2.12.0 | Reka UI | npm `reka-ui` | 2026-12-11 | Peer `vue >=3.5.22`. 3.0 in alpha |
| Angular (`@angular/core`, `cli`, `build`) | ^22.3.3 (cli/build ^22.3.1) | Angular 20+ | npm `@angular/core` | 2026-12-11 | v22.0.0 released 2026-06-03. Vitest is the default runner for new CLI projects ([angular.dev/guide/testing](https://angular.dev/guide/testing)); `@angular/build` peer `vitest ^4.0.8 \|\| ^5` |
| @angular/cdk | ^22.3.3 | cdk/a11y, cdk/overlay | npm `@angular/cdk` | 2026-12-11 | |
| @angular/aria | ^22.3.3 | dev preview in v21; adopt only if stable | npm + [angular.dev/events/v22](https://angular.dev/events/v22) | 2026-12-11 | **Stable in v22** ("Signal Forms, Asynchronous Signals, and Angular Aria are now stable") |
| ng-packagr | ^22.3.0 | ng-packagr, APF | npm `ng-packagr` | 2026-12-11 | |
| Lit | ^3.3.3 | Lit 3 | npm `lit` | 2026-12-11 | Last publish 2026-05-14 |
| @custom-elements-manifest/analyzer | ~0.11.0 | named | npm | 2026-12-11 | No release since 2025-11; 0.x |
| Storybook core + renderers | ^10.6.10 (`storybook`, `@storybook/react-vite`, `vue3-vite`, `angular`, `web-components-vite`, `addon-vitest`, `addon-a11y`) | Storybook 9+ | npm `storybook` (`latest` 11.0.4) | 2026-12-11 | 11.x deferred. `@storybook/test` is frozen at 8.6.15; use `storybook/test` |
| Style Dictionary | ^5.8.0 | v4+ | npm + [v5.0.0 release](https://github.com/style-dictionary/style-dictionary/releases/tag/v5.0.0) | 2026-12-11 | v5 breaks: refs resolve only to tokens, no `.value` suffix in refs, no custom ref syntax, Node >=22 |
| Tailwind CSS | ^4.3.5 | v4 (`@theme`) | npm `tailwindcss` | 2026-12-11 | v3 line is `v3-lts` 3.4.19 for the legacy preset |
| Vitest (+ `@vitest/browser`, `@vitest/browser-playwright`) | ^5.1.2 | Vitest | npm `vitest` | 2026-12-11 | 5.0.0 released 2026-09-03. Engines `^22.12 \|\| ^24 \|\| >=26` |
| @analogjs/vitest-angular | not needed | "use on v20" | npm (3.1.0) | 2026-12-11 | Angular 22 ships the Vitest builder |
| Playwright (`@playwright/test`) | ^1.66.0 | Playwright | npm | 2026-12-11 | |
| @axe-core/playwright | ^4.14.1 | named | npm | 2026-12-11 | Node >=22.12 |
| pa11y-ci | ^5.0.0 | named (htmlcs runner) | npm | 2026-12-11 | 5.0.0 published 2026-11-26; verify htmlcs runner config in A1 |
| Guidepup (`@guidepup/guidepup`, `@guidepup/playwright`) | ~0.41.0, ~0.21.0 | Guidepup | npm | 2026-12-11 | 0.x; playwright adapter peers `@playwright/test >=1.62.1` |
| size-limit | ^14.3.0 | named | npm | 2026-12-11 | |
| tachometer | ~0.7.2 | named | npm | 2026-12-11 | Last publish 2025-07; low activity |
| Lighthouse CI (`@lhci/cli`) | ~0.17.0 | named | npm | 2026-12-11 | Node >=22.19 |
| Changesets (`@changesets/cli`) | ^3.1.0 | "changesets" | npm | 2026-12-11 | New major (3.x); 2.x is `maintenance-v2` |
| publint | ~0.3.25 | named | npm | 2026-12-11 | |
| @arethetypeswrong/cli | ~0.18.5 | named | npm | 2026-12-11 | |
| Astro Starlight (`@astrojs/starlight` + `astro`) | ~0.43.2 + ^7.5.0 | Starlight | npm | 2026-12-11 | Peer `astro ^7.2.10` |
| @langchain/langgraph (+ `@langchain/core`) | ^1.7.8 (+ ^1.5.4) | LangGraph.js | npm | 2026-12-11 | Peers `@langchain/core ^1.3.4`, `zod ^3.25 \|\| ^4.2` |
| @langchain/langgraph-checkpoint-postgres | ^1.2.0 | Postgres checkpointer | npm | 2026-12-11 | Peer `@langchain/langgraph-checkpoint ^1.2.0` |
| @anthropic-ai/claude-agent-sdk | 0.3.341 (exact) | named | npm | 2026-12-11 | 0.x, `next` is 0.3.345. Peers `@anthropic-ai/sdk >=0.93` (1.20.0), `zod ^4` (4.6.7), `@modelcontextprotocol/sdk ^1.29` |
| ajv | ^8.20.0 | ajv strict | npm | 2026-12-11 | |
| Chromatic CLI (`chromatic`) | ^18.19.1 | Chromatic CLI | npm | 2026-12-11 | Node >=22 |

### Model IDs

Source: https://platform.claude.com/docs/en/about-claude/models/overview (checked 2026-12-11).

| Route | ID | Price in/out per MTok | Notes |
|---|---|---|---|
| Spec, codegen, remediation | `claude-opus-5-5` | $4 / $20 | Matches plan |
| Storybook / Publish prose | `claude-sonnet-5-5` | $2 / $10 | Matches plan |
| Triage, summaries | `claude-haiku-5-5` | from $0.10 / $0.50 | Matches plan |
| Escalation second opinion | `claude-fable-5-2` | $8 / $40 | X7. Cheaper than Fable 5.1 ($10/$50). Default effort `high` |

## Plan drift (for Eric to decide; plan not edited)

1. **§0.10 / §3.2 "Angular 20+"**: current major is 22. `@angular/aria` is **stable** in v22, which meets
   §3.2's adoption condition ("adopt only if stable"). Decide whether to adopt it at Sprint 5 or now.
2. **§7.4 `@analogjs/vitest-angular` on v20**: obsolete if we start on Angular 22 (native Vitest runner).
3. **TypeScript**: plan implies a single "TS strict" toolchain. TS 7 is out but Angular 22 pins TS 6.0.
   Either hold the whole workspace on 6.0 (this ADR) or split TS versions per package.
4. **§1.4 StorybookAgent "Storybook 9+" / §7.4 `@storybook/test`**: package is frozen at 8.6.15; since
   Storybook 9 the import is `storybook/test`. Storybook 11 is out; this ADR pins 10.x.
5. **§0.1 D7 / §6.6 "Style Dictionary v4+"**: v5 is current. Its stricter references (token-only targets,
   no `.value`, DTCG-only syntax) affect the A2 manifest and `templates/style-dictionary.config.mjs`.
6. **§0.2 / §7.3 Fable**: plan lists `claude-fable-5-1` at $10/$50. X7 moves to `claude-fable-5-2`, which is
   $8/$40. The §7.3 table, §0.2 row and bake-off candidate list still name 5.1.
7. **Changesets 3.x** is a new major vs. the plan's unversioned "changesets"; check `--provenance` publish
   flow in A1.

## Consequences

- A1 consumes `toolchain.pins.json`; Renovate (or equivalent) should respect the range policy above.
- Holding TS at 6.0 delays TS 7 (native compiler) speedups until Angular supports it.
- Storybook 11 and Vue 3.6 need follow-up tickets once they settle.
- 0.x pins (agent SDK, Guidepup, tachometer, publint, attw, lhci, CEM analyzer, Starlight) must be bumped
  deliberately; `~` blocks minor bumps that may break.

## Unverified

None. Every row above was checked against npm or the cited official page on 2026-12-11.
