# Challenge verification • 0.2.0

Application checkpoint a935089, Linux, 2026-12-16 UTC. The five categories follow the learning labs. Cases are synthetic Orbit Shop incidents and practical interview questions. The names describe the symptom, leaving the solution for the learner.

**Logic.** Three separate verbose Vitest runs, each with 50 case tests and one inventory check. Every case starts broken. The checks compare selectable variants against an explicit answer key, reject invalid controls and verify repeatability. DEBUG-006 samples infrastructure settings including three valid designs. Each of the 44 new cases evaluates at least three fixtures per implementation.

**Browser.** Each cell is one complete Chromium journey in the production build from the exported source. Each starts with a failed check, selects a working repair, verifies the explanation and final trace, checks document width, resets and verifies failure again. The test rotates accepted choices when available. These are viewport sizes on one browser engine. Logic reports successful runs out of three.

See [selected runner output](artifacts/a935089.txt), [logic checks](../../tests/challenges.test.ts), [browser checks](../../tests/challenge-matrix.spec.ts) and [reproduction](../../HANDOFF.md).

## JavaScript

| ID        | Incident                        | Logic | 1440 px | 820 px | 375 px |
| --------- | ------------------------------- | ----- | ------- | ------ | ------ |
| DEBUG-007 | The $100 bargain                | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-008 | The disappearing zero           | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-009 | Duplicate warehouse scans       | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-010 | Quantity with a suffix          | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-011 | All buttons open the last item  | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-012 | Parallel delivery estimates     | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-013 | Partial recommendations         | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-014 | The cart total is off by a cent | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-015 | Editing a saved quote           | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-016 | A noisy autosave timer          | 3/3   | Pass    | Pass   | Pass   |

## React

| ID        | Incident                              | Logic | 1440 px | 820 px | 375 px |
| --------- | ------------------------------------- | ----- | ------- | ------ | ------ |
| DEBUG-001 | The stale closure                     | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-002 | The infinite effect loop              | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-017 | The note that moved to another row    | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-018 | Lost adjustments in one click         | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-019 | A price chart that never refreshes    | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-020 | Chat panel reconnects on every render | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-021 | The frozen order subtotal             | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-022 | A draft leaks across customers        | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-023 | The zero beside the basket            | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-024 | Typing stalls on every parent update  | 3/3   | Pass    | Pass   | Pass   |

## Next.js

| ID        | Incident                             | Logic | 1440 px | 820 px | 375 px |
| --------- | ------------------------------------ | ----- | ------- | ------ | ------ |
| DEBUG-004 | The hydration mismatch               | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-025 | Shipping the whole product page      | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-026 | The product waterfall                | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-027 | A spinner hides the whole catalogue  | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-028 | Missing repeated filters             | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-029 | A static page that never refreshes   | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-030 | An invalid client prop               | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-031 | Broken product path segments         | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-032 | A missing SKU returns a success page | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-033 | Search results bleed across locales  | 3/3   | Pass    | Pass   | Pass   |

## System Design

| ID        | Incident                        | Logic | 1440 px | 820 px | 375 px |
| --------- | ------------------------------- | ----- | ------- | ------ | ------ |
| DEBUG-005 | The stale cache                 | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-006 | The overloaded service          | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-034 | Stampede after expiry           | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-035 | Minute-edge traffic spike       | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-036 | The database connection ceiling | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-037 | The retry storm                 | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-038 | Queue overflow after lunch      | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-039 | A misleading latency dashboard  | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-040 | Capacity during a zone outage   | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-041 | A hot key falls out of cache    | 3/3   | Pass    | Pass   | Pass   |

## Full-Stack

| ID        | Incident                               | Logic | 1440 px | 820 px | 375 px |
| --------- | -------------------------------------- | ----- | ------- | ------ | ------ |
| DEBUG-003 | The search race condition              | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-042 | The double checkout                    | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-043 | The optimistic cart rolls back too far | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-044 | Live stock moves backwards             | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-045 | The last unit sells twice              | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-046 | Catalogue pagination repeats a product | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-047 | The N plus one product grid            | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-048 | The wrong cart version wins            | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-049 | Clearing a phone number fails          | 3/3   | Pass    | Pass   | Pass   |
| DEBUG-050 | A cancelled order ships                | 3/3   | Pass    | Pass   | Pass   |
