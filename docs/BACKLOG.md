# Release backlog

## Final review · 21 December 2026

The [hosted checks](evidence/CURRICULUM_RELEASE.md) for `ae15c8a` are complete. The [local storage fix](evidence/VERIFICATION.md) covers queued database opens, disconnects and recovery of offline checks. Verify the new commit in CI if publication is approved. Physical devices, screen-reader speech, independent educational feedback and the [participant checklist](evidence/SUBMISSION.md) remain open.

## Interview release

The [release review](evidence/CURRICULUM_RELEASE.md) tracks the six phases, current tests and remaining verification. All 268 topic entries have short lessons with practice. The 28 modules without original catalogue activities still show graded labs as planned. Future graded additions should preserve existing identifiers and progress. Independent educational feedback, real-device and screen-reader walkthroughs remain open.

## Previous releases

See [verification](evidence/VERIFICATION.md) and [lifecycle](evidence/LIFECYCLE_MATRIX.md) for checkpoints.

| ID  | Priority | Depends     | Acceptance                                                                                                | Status                                                                  |
| --- | -------- | ----------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| M0  | P0       | none        | Baseline and scope recorded                                                                               | Done, see G1 and G2 for external checks                                 |
| M1  | P0       | M0          | Strict app, catalogue, storage, CI                                                                        | Local checks pass, see C5 for hosted checks                             |
| M2  | P0       | M1          | Predict and replay event loop, persist success                                                            | Verified 8e945a4 and regression suite                                   |
| M3  | P0       | M2          | Bounded deterministic adapters and graph tests                                                            | Verified 92c7d58 and subsequent coverage gates                          |
| M4  | P1       | M3          | 12 lessons and six behaviour checks                                                                       | Implemented via aa86668 and tested                                      |
| M5  | P1       | M3          | Three comparable workloads and invariants                                                                 | Verified controlled scope, live search and stock examples               |
| M6  | P0       | M4 M5       | Release gates, review and evidence                                                                        | Local release workflow in R6, external gates open                       |
| G1  | P0       | Participant | Verify official window and current rules, review material for public disclosure                           | Public rules checked. Workshop date, form and disclosure review pending |
| G2  | P1       | Web access  | Verify competitor links and educational references against primary sources                                | Done ea9748b and [market scan](PRODUCT_SPEC.md)                         |
| G3  | P1       | G1          | Review host protections and private reporting, authorise public repository, record CI and smoke-test URLs | Public visibility and reporting confirmed. Check latest Pages workflow  |
| G4  | P1       | G3          | Verify hosted accessibility, independent educational review and participant sign-off                      | Pending                                                                 |
| M7  | P2       | G1–4        | Choose one missing prerequisite and validate before expansion                                             | On hold                                                                 |

## Second local release pass

| ID  | Priority | Acceptance                                                                                              |
| --- | -------- | ------------------------------------------------------------------------------------------------------- |
| R1  | P0       | Repair scheduling and input contracts. Migrate local progress with retry and independent evidence.      |
| R2  | P1       | Run controlled editable event loop examples in a bounded worker and compare real React behaviours.      |
| R3  | P1       | Connect streaming settings to prebuilt Next examples. Compare matched workloads in the lab.             |
| R4  | P1       | Review challenge verdicts, prerequisite navigation and accessibility. Rebuild release from clean files. |
| R5  | P1       | Apply observed typing cadence to a matched simulated workload and inspect individual request paths.     |
| R6  | P0       | Test a clean source archive, record local evidence, update handover and provide ZIP.                    |

R1–R5 implemented and verified. See [lifecycle records](evidence/LIFECYCLE_MATRIX.md) and [test review](evidence/VERIFICATION.md). R6 outcome is recorded in PROJECT_STATE.md. G1, G3 and G4 remain open.

## 0.2.0 participant-requested challenge expansion

| ID  | Priority | Depends | Acceptance                                                                                           | Status                                                               |
| --- | -------- | ------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| C1  | P0       | R6      | Preserve six IDs, add bounded fixtures and first two tracks                                          | Done d97ebca                                                         |
| C2  | P0       | C1      | Ten cases in each of five labs with independent answer expectations                                  | Done 50f3c86                                                         |
| C3  | P0       | C2      | Filter, restore, test all 50 three times, inspect keyboard paths and layout                          | Done a935089, [matrix](evidence/CHALLENGE_VERIFICATION.md)           |
| C4  | P0       | C3      | Rebuild cleanly, provide completed and remaining tasks and transfer source                           | Pushed 7d21229, fresh clone verified. [Handoff](../HANDOFF.md)       |
| C5  | P1       | C4      | Confirm remote workflow, screen-reader behaviour, cross-browser results and current external sources | CI ace1c05 and three engines 68d13b7 verified. Screen reader pending |

The participant explicitly approved this expansion and GitHub push. G1–G4 still apply to public delivery and submission. The original M4 describes the initial milestone.

## Experiment count correction

The participant clarified the intended scope after 9edb3ac. Earlier C1–C4 work counted debugging cases. Those cases remain available independently.

| ID  | Priority | Acceptance                                                                                            | Status                                                            |
| --- | -------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| E1  | P0       | Reproduce the development hydration warning and check normal and modified roots                       | Verified in development Chromium                                  |
| E2  | P0       | Ten experiments per lab, accessible from the dashboard and sidebar, with progress and working targets | Implemented locally, see [verification](evidence/VERIFICATION.md) |

The remaining release gates still apply to further expansion, publishing and submission.

## Local catalogue review

P1 completed at 34a561c. The dashboard keeps focus off the page on reload. Theme, settings and progress survive browser reload where storage is available. The three libraries share a verified inventory. Every experiment has a theory explanation, practical comparison and design target. See [test evidence](evidence/VERIFICATION.md). Physical-device testing is in progress. Participant educational review, screen-reader testing and hosted checks remain open. Push and public Pages deployment were approved in P2.

## Graded course and tutorial

P2 implemented in 5d8f0bd. All 50 experiments have authored levels, control descriptions, pass criteria and ordered navigation. The tutorial exercises a real model without awarding credit. GitHub Pages serves the static edition, while a full Next.js build retains the dynamic examples. Review [hosted deployments](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) by SHA.
