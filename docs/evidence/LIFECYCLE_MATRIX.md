# Lifecycle and evidence index

| Stage      | Evidence relative to repository root                                              | Outcome                                                                                                                            |
| ---------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Understand | docs/PRODUCT_SPEC.md, initial 44827ff and 86767ee                                 | Greenfield assessment, learner hypothesis and provisional public positioning. No user trials.                                      |
| Plan       | docs/BACKLOG.md, docs/DECISIONS.md, docs/ROADMAP.md                               | Prioritised the vertical slice and bounded inputs before breadth.                                                                  |
| Build      | 8e945a4, 92c7d58, aa86668, eeebe76                                                | Shared replay workspace, engines and Orbit scenarios. Compare content/index.ts with content/missions.ts for reusable registration. |
| Test       | tests/core.test.ts, tests/catalogue.test.ts, tests/sim.test.ts, tests/app.spec.ts | Local pure, integration and production browser checks. See verification record.                                                    |
| Review     | docs/evidence/VERIFICATION.md, SECURITY.md, 2cfadf4, 0c85296                      | Self-review, lint, accessibility, concurrency and regression corrections.                                                          |
| Document   | AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/AUTHORING.md, CONTRIBUTING.md    | Setup, author workflow, modelling assumptions and handover.                                                                        |
| Ship       | docs/RELEASE.md, docs/evidence/home.png                                           | Local runnable alpha and smoke-test procedure. Public ship pending.                                                                |
| Automate   | .github/workflows/ci.yml, scripts/evidence.mjs, scripts/log.mjs                   | Local runner and evidence automation. Remote CI pending.                                                                           |
