# Project handover

## 21 December 2026 · local final review

The [published curriculum](evidence/CURRICULUM_RELEASE.md) passed hosted checks at `ae15c8a`. The local [storage recovery changes](evidence/VERIFICATION.md) let learners continue when another tab blocks a database open or requests a database change. The 112 activity IDs, assessment criteria, stored format and dependency versions are unchanged. Publishing this revision and submitting the project remain separate decisions.

## 18 December 2026 · interview curriculum

See the [handoff](../HANDOFF.md) and [phase review](evidence/CURRICULUM_RELEASE.md) for changes after ccbc43b. All seven tracks progress through the 61 study modules and seven senior sections. The 112 graded activities keep their identifiers and settings. The 21 rubric reviews use separate local storage. Use [Verify](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/workflows/ci.yml) for the latest publication result.

## Earlier course checkpoints

**Graded course and GitHub Pages support at 5d8f0bd.** Start with [HANDOFF.md](../HANDOFF.md). Open [Experiments](http://localhost:3000/#Experiments) to see 50 activities in five labs. The earlier archive checkpoint a935089 and the [verified remote commit 9edb3ac](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/50010615940) predate this change. Inspect Git status before editing.

## Completed

- P2 added an interactive [tutorial](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Tutorial), progressive topic and full-course navigation and explanations for all 114 controls. The participant authorised a push, public visibility and Pages deployment. GitHub confirmed public visibility, HTTPS Pages configuration and private vulnerability reporting. The local production and Pages builds passed, including 150 Vitest and 168 Playwright tests. See [verification](evidence/VERIFICATION.md).
- P1 separated the 12 prediction lessons, 50 design experiments and 50 repairs into topic libraries. Every experiment has a theory explanation and a practical comparison. Reload preserves theme and progress where browser storage is available. Fixed the dashboard outline and search reset on topic changes. Local production build, 148 unit tests and 159 browser tests passed. See [verification](evidence/VERIFICATION.md) and the [112-activity review sheet](evidence/CATALOGUE.md).
- Baseline 44827ff and 0.1.0 follow-up ca3cbd0. The cloud clock recorded development start at 2026-12-16T16:39:50Z. Official eligibility dates are unconfirmed.
- C1–C3 added 44 bounded Orbit Shop case studies to the six existing repairs. This checkpoint had 65 activities including only three experiments.
- E1–E2 corrected the interpretation of the participant's request. Each lab has ten experiments and ten debugging cases, with 12 additional foundations for 112 total. Existing IDs and saved control indices remain stable. Development Chromium reproduced the extra HTML class in the log and passed the regression after the root-only change. The production build, 143 unit tests and 135 browser tests passed locally. See [verification](evidence/VERIFICATION.md).
- C4 clean archive verification passed on Linux, Node 24.22.3, pnpm 11.25.0, Next 16.5.2 and system Chromium. Frozen install with a shared package store, peer and audit checks, formatting, lint, types, 95 Vitest tests, production build and 35 Playwright tests passed. The [matrix](evidence/CHALLENGE_VERIFICATION.md) records three logic runs and three browser widths per case. No known failing local checks. Evidence and release instructions are in Git.

- C5 uncovered a loss of progress on immediate reload in hosted CI. A bounded session recovery list now protects in-flight writes. [GitHub Verify run 3](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/49874429667) succeeded for ace1c05.
- Windows continuation through 68d13b7. Fixed line-ending portability, required topic references and closed mobile navigation when keyboard focus moves beyond its trigger. Frozen install, dev smoke, peer and advisory checks, 95 Vitest tests, production build and 117 Playwright tests passed locally. See [regression evidence](evidence/VERIFICATION.md). No new activities, storage changes or dependencies. The participant's prompt was later tracked in ccbc43b.
- G2 reviewed 13 peer products and all 46 final reference destinations. G1 verified the public rules and judging weights. The participant's workshop day remains unknown.

## Next work

The participant targets 21 December 2026 for submission, is testing on physical hardware and plans an educational review. Confirm hosted results for each released revision via [GitHub Actions](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions). Review [the curriculum](evidence/CATALOGUE.md) and the [screen-reader walkthrough](evidence/VERIFICATION.md#screen-reader-walkthrough). Confirm the workshop date and submission form. See [backlog](BACKLOG.md) and [checklist](evidence/SUBMISSION.md). Later pushes, deployments and submission require their own approval. Continue the session log using a new session ID and regenerate via `pnpm evidence`.
