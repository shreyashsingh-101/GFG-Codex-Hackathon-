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
| Automate   | .github/workflows/ci.yml, scripts/evidence.mjs, scripts/log.mjs                   | Local and hosted CI. See C5 and the verification record for hosted results.                                                        |

## Local 0.1.0 iteration

A second review reopened build and test after the alpha. The participant asked to keep iterating through the remaining local scope. The following checkpoints extend the original matrix.

| Commit              | Outcomes                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| f9171be             | Control contracts, nested scheduling, progress migration and independent evidence                       |
| 2a2ba18             | Controlled schedule editor, worker and actual React observations                                        |
| 82d9f00             | Live server and client reads, static generation and incremental regeneration                            |
| da122a5             | Flash-sale policy fix, per-condition feedback and navigable graph                                       |
| 56f3b77             | Measured typing and correlated simulated paths                                                          |
| 6ac45bd and 339d3b1 | Archive automation, evidence link checking, dark-mode keyboard and timeout checks, explicit Node import |

## 0.2.0 challenge expansion

The follow-up brief authorised 10 cases per lab and GitHub transfer. See PRODUCT_SPEC.md and decision 8. C1 (d97ebca) introduced shared case fixtures. C2 (50f3c86) filled all tracks and added the test key. C3 (a935089) added category views and a production browser matrix to the existing E2E command. C4 covers archive verification, the [per-case report](CHALLENGE_VERIFICATION.md) and [handoff](../../HANDOFF.md). Remote Actions and public hosting require separate verification.

## Local catalogue and storage

After the experiment count correction at 517f2f2, P1 at 34a561c covered the reported reload outline, progress persistence, activity types and experiment introductions. See the [112-activity review sheet](CATALOGUE.md), [browser checks](VERIFICATION.md) and [handoff](../../HANDOFF.md). The review sheet is an inventory for the participant. Educational sign-off is pending.

## Graded course release

P2 (5d8f0bd) covers the requested ordering, control explanations, tutorial and Pages build. The workflow separates read-only verification from the main-branch deployment job. See the [local verification](VERIFICATION.md), [release procedure](../RELEASE.md), [GitHub workflow](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) and [review sheet](CATALOGUE.md).
