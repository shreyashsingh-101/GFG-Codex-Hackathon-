# Release backlog

See [verification](evidence/VERIFICATION.md) and [lifecycle](evidence/LIFECYCLE_MATRIX.md) for checkpoints.

| ID  | Priority | Depends     | Acceptance                                                                                                | Status                                                    |
| --- | -------- | ----------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| M0  | P0       | none        | Baseline and scope recorded                                                                               | Local baseline done, external research blocked            |
| M1  | P0       | M0          | Strict app, catalogue, storage, CI                                                                        | Local checks pass, hosted run pending                     |
| M2  | P0       | M1          | Predict and replay event loop, persist success                                                            | Verified 8e945a4 and regression suite                     |
| M3  | P0       | M2          | Bounded deterministic adapters and graph tests                                                            | Verified 92c7d58 and subsequent coverage gates            |
| M4  | P1       | M3          | 12 lessons and six behaviour checks                                                                       | Implemented via aa86668 and tested                        |
| M5  | P1       | M3          | Three comparable workloads and invariants                                                                 | Verified controlled scope, live search and stock examples |
| M6  | P0       | M4 M5       | Release gates, review and evidence                                                                        | Local release workflow in R6, external gates open         |
| G1  | P0       | Participant | Verify official window and current rules, review material for public disclosure                           | Pending                                                   |
| G2  | P1       | Web access  | Verify competitor links and educational references against primary sources                                | Blocked by proxy                                          |
| G3  | P1       | G1          | Review host protections and private reporting, authorise public repository, record CI and smoke-test URLs | Pending                                                   |
| G4  | P1       | G3          | Verify hosted accessibility, independent educational review and participant sign-off                      | Pending                                                   |
| M7  | P2       | G1–4        | Choose one missing prerequisite and validate before expansion                                             | On hold                                                   |

## Second local release pass

| ID  | Priority | Acceptance                                                                                              |
| --- | -------- | ------------------------------------------------------------------------------------------------------- |
| R1  | P0       | Repair scheduling and input contracts. Migrate local progress with retry and independent evidence.      |
| R2  | P1       | Run controlled editable event loop examples in a bounded worker and compare real React behaviours.      |
| R3  | P1       | Connect streaming settings to prebuilt Next examples. Compare matched workloads in the lab.             |
| R4  | P1       | Review challenge verdicts, prerequisite navigation and accessibility. Rebuild release from clean files. |
| R5  | P1       | Apply observed typing cadence to a matched simulated workload and inspect individual request paths.     |
| R6  | P0       | Test a clean source archive, record local evidence, update handover and provide ZIP.                    |

R1–R5 implemented and verified. See [lifecycle records](evidence/LIFECYCLE_MATRIX.md) and [test review](evidence/VERIFICATION.md). R6 outcome is recorded in PROJECT_STATE.md. G1–G4 remain external deliverables.
