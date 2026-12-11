# Templates

Reference copies of the Phase 0 templates (`sdd-plan.md` Appendix A1–A6). Instances live where the factory reads them:

| Template | Instance | Notes |
|---|---|---|
| `a11y.policy.yaml` | `specs/system/a11y.policy.yaml` | |
| `perf.budget.yaml` | `specs/system/perf.budget.yaml` | |
| `component.spec.yaml` | `specs/components/dialog/dialog.spec.yaml` | `$schema` path adjusted for depth |
| `review-feedback.schema.json` | `schemas/review-feedback.schema.json` | Example in `schemas/examples/` |
| `agent-prompts.yaml` | `factory/agents/prompts.yaml` | Split per role in C7 |
| `tokens.dtcg.json` | — | Split per layer into `specs/system/tokens/` in B1 |
| `style-dictionary.config.mjs` | — | Moves to `packages/tokens/` in B1 (Style Dictionary v5 per ADR-0011) |
| `component.spec.yaml` schema, a11y/perf/waiver schemas | — | A3 |
