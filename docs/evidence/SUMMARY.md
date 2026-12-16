# Engineering Playground · Codex evidence

Development start 2026-12-16T16:39:50Z by cloud clock. Official challenge dates pending participant confirmation.

# Understand • Engineering Playground

Don't just learn the code. Understand the system.

Beginners and working engineers can finish isolated tutorials without understanding why a UI change alters database load. Our hypothesis is that predicting outcomes, inspecting traces and repairing a common synthetic shop will improve transfer. No interviews or learning outcomes yet. Validate by asking learners to predict how doubling traffic changes a debounced search, then explain the difference using their trace.

Exactly twelve foundations (event loop, closures, promises, state, effects, memoisation, boundaries, rendering, streaming, cache, balancing, limiting), six repairs (stale closure, effect loop, search race, hydration, invalidation, overload) and three matched experiments (search, slow catalogue, flash sale). Support Understand, Experiment, Break and Fix and Build. Local progress should reflect checks. Show assumptions, keyboard controls, themes and mobile layouts. Gate expansion on quality and participant review.

## Market scan • provisional

Public positioning from prior knowledge, pending source checks. [Scrimba](https://scrimba.com) pairs instruction with interactive code, [Educative](https://www.educative.io) offers browser exercises, [react.gg](https://react.gg) and [Joy of React](https://www.joyofreact.com) focus on React practice, [CodeCrafters](https://codecrafters.io) uses implementation projects. Borrow the principle of active feedback. Our comparison question is whether the same input can be followed from a render through a queue to a sale. No exclusivity claim. Proxy denied these sites and the [challenge](https://www.geeksforgeeks.org/build-with-codex-access-code) with 403. Check FrontendX, VisualizeJS, Code Executives, Under the Hood, SeeItFlow, Sysdojo, System Design Visualized and PRISM with confirmed URLs before drawing conclusions.

# Architecture at alpha 1

The Next App Router serves a statically prepared shell with one interactive workspace at /. Hash links preserve browser history without server requests. app/page.tsx composes the filtered catalogue, adjacency list, recommendations and progress views. The dashboard uses a neutral high-contrast shell, green actions, four domain accents and a single illustration. CSS collapses columns on narrow screens. Playback changes records on demand without motion effects.

## Registration and checking

content/define.ts builds version 1 records. content/index.ts joins them with pure adapters. Zod validates shape, numeric bounds and HTTPS references. A depth-first traversal fails on missing adapters, missing prerequisites, cycles or duplicate IDs. Adapter names select the evaluator as well as computation. Controls are ordered integer tuples. tests/catalogue.test.ts locks the release inventory and exercises every adapter with defaults, extrema, expected answers and working configurations. The knowledge map links direct dependencies. The first unmet item with all prerequisites passed is recommended. Checks are self-assessment and can be repeated after viewing results.

components/Lab.tsx validates controls and memoizes execution. Adapters are synchronous and finite. They return ordered rows, metrics, optional illustrative code and either an expected answer or a behavioural verdict. Playback operates on those rows with a disposable timeout, seek, step, pause and reset. There is no arbitrary runtime to suspend. Trace version 1 uses run-local sequence numbers, source, descriptions, typed payloads, optional correlations and at most 300 rows. A run key describes its inputs within a view. Illustrations use ordinal steps, simulations virtual milliseconds. Observed fetch calls use performance.now relative to the page, separate from simulated clocks. React commit effects and the inventory read have independent displays.

## Orbit assumptions

- The static schedule in engines/simulation.ts sorts by time then insertion order. Search uses an LCG seeded at 42 and a finite list of known key times. It analytically computes FIFO service completions. A query counts at enqueue. Coalescing shares pending results with no expiry during the run. Utilisation is service time divided by time from zero through last completion. The comparison changes only debounce. Equal key and timer times assume timer priority.
- Catalogue offsets charge one round trip for the document and another for client data. Both independent reads share that allowance even in the sequential case. Warm reads cost zero. Compare with client serial under the same input. Bars are read durations at delivery-adjusted offsets. The real /orbit Server Component uses request search parameters, Suspense and an adjustable inventory wait plus a client cart. No simulated time is a browser performance score.
- Sale uses one instant burst, one fixed-window admission decision per buyer, a global waiting line and round-robin assignments. Batch size is min(total server capacity, database capacity). Latency percentiles use nearest rank on admitted requests. Rejection is separate from sold out. Unsafe snapshots can oversell. Atomic successes cannot exceed stock. The single-node comparison holds everything else constant. Caching only applies to the read overload variant, never inventory reservations.
- SYS models use integer ms, deterministic arrivals, one-key TTL, equal servers and explicit capacity limits. There are no retries, jitter beyond seeded typing starts, replication, GC or distributed clock effects.

## Persistence and trust

IndexedDB playground/progress v1 stores passed IDs, most recently modified activities and validated settings. A readwrite transaction merges achievements and updates only the current activity. Same-activity settings are last writer wins. Reload to see another tab’s changes. Unavailable storage warns and retains in-memory state. No telemetry or learner script execution in application code. See SECURITY.md.

## Release 0.1.0 changes

The simulation clock now inserts scheduled work in timestamp order after ties, consumes pending events exactly once and supports step, drain and seed reset with a 1,000-event budget. The registry declares safe tuple bounds for each adapter. The progress reducer records each attempt inside the IndexedDB transaction. It imports older passes without inferring attempts or mastery. A correct prediction after starting playback, or a correct answer after requesting a hint, earns a pass. Independent success demonstrates a skill. Two distinct independently solved configurations earn mastery. Some repairs have only one valid configuration. A later failure flags practice without deleting a completed check. These are transparent practice signals, not certification.

The live /orbit example takes bounded product and inventory delays plus explicit client, parallel, progressive and warm flags. The model’s network allowance never enters measured time. The warm preset skips the artificial waits. Blocking server mode waits for both resources before returning the page. Separate Suspense boundaries stream resources as available. Client mode requests the allowlisted /api/catalogue route after hydration and uses AbortController for cleanup. /orbit/static is pre-rendered and /orbit/revalidate sets a 60-second regeneration interval. These demonstrations do not measure Web Vitals.

# Threat model and reporting

Protect browser-local progress, server resources and the integrity of displayed results. A visitor can tamper with local storage and self-award checks. Do not use these records for credentials. Site data removal loses local progress.

- The editor accepts four exact JavaScript statement forms with uppercase letter literals, at most eight lines and 640 characters. It parses locally. No eval, dynamic functions, HTML rendering, third-party executor or cross-window messaging. Valid drafts stay in IndexedDB. Only a validated array of operation names crosses to a disposable same-origin worker. The fixed worker runs callbacks without learner text. Its own response CSP denies connections, imports and nested workers. The host rejects malformed, duplicate, missing and out-of-order timestamps, checks index bounds and terminates on completion, cancellation, error, unmount or 2.5 s timeout. The worker is not an origin or memory sandbox. Do not generalise this design to arbitrary code. React escapes input. Numeric controls are validated before execution. Bound simulations and timers stay local. Live prefixes are a five-value allowlist checked again at the read-only route. Only synthetic records are returned. The instrumented server delay is fixed. No credentials or tracking are required.
- Production response headers restrict framing, destinations, base URLs, objects, referrers and MIME sniffing. Inline script and style allowances support framework bootstrapping and dynamic styles. This CSP cannot prevent every injection. Development also allows eval for tooling. Never expose the development server publicly.
- Remaining risks include malicious dependencies, abusive traffic and same-origin storage tampering. Review lock changes, enforce host quotas on public routes, review host request logging and add nonce-based CSP before accepting rich user input. No independent security certification.
- Report privately through GitHub Security Advisories if enabled or directly to the maintainer via a private channel. Include version, impact and minimal reproduction. Omit secrets and personal data. Avoid posting unresolved vulnerabilities publicly. Enable private reporting before launch.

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

## Local 0.1.0 iteration

A second review reopened build and test after the alpha. The participant asked to keep iterating through the remaining local scope. The following checkpoints extend the original matrix.

| Commit  | Outcomes                                                                          |
| ------- | --------------------------------------------------------------------------------- |
| f9171be | Control contracts, nested scheduling, progress migration and independent evidence |
| 2a2ba18 | Controlled schedule editor, worker and actual React observations                  |
| 82d9f00 | Live server and client reads, static generation and incremental regeneration      |
| da122a5 | Flash-sale policy fix, per-condition feedback and navigable graph                 |
| 56f3b77 | Measured typing and correlated simulated paths                                    |

# Model and capability matrix

The environment describes Codex as based on GPT-6. Exact serving build and actual effort were not exposed. No model switches or manual effort selections claimed. These are recommended levels only. Session summaries replace unavailable raw transcripts.

| Task and stage                 | Environment model / actual effort | Recommended and why                                                            | Capability and outcome                                                                                   | Evidence                              |
| ------------------------------ | --------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| M0 Understand and Plan         | GPT-6 / unknown                   | High for eligibility and isolation constraints                                 | Cloud runtime guidance, shell, Git, registry metadata. Identified blank baseline and blocked web access. | 86767ee                               |
| M1–2 Build                     | GPT-6 / unknown                   | Medium for UI and high for shared contracts                                    | Multi-file editing, shell and browser automation. Verified first prediction loop.                        | 8e945a4                               |
| M3–5 Build and Test            | GPT-6 / unknown                   | High for scheduling, invariants and failure ordering                           | Vitest and deterministic comparisons. Found missing queue drain.                                         | 92c7d58, aa86668                      |
| M6 Review and Test             | GPT-6 / unknown                   | High for data loss, security and grading                                       | Chromium, axe, screenshot inspection, lint, audit and regression tests.                                  | 2cfadf4, eeebe76, 0c85296             |
| M6 Document, Ship and Automate | GPT-6 / unknown                   | Low for formatting, medium for packaging, high for final evidence verification | Local Git archives, production build, CI authoring and Markdown generation.                              | docs/RELEASE.md and SESSION_LOG.jsonl |

No external agents, GitHub review, deployment integration, paid APIs, usage statistics or remote workflow outcomes claimed.

The cloud-02 continuation used the same disclosed model family and unknown effort. High effort would suit the scheduler, safe worker protocol, clock separation and independently derived tests. Medium effort would suit the graph and setup guides. Terminal commands, local Git, multi-file editing, headless Chromium, screenshot inspection and framework package documentation supported these decisions. See the second pass in LIFECYCLE_MATRIX.md and VERIFICATION.md. No model or effort change claimed.

# Verification record • 2026-12-16 UTC

**Local release candidate 0c85296**. Exported tracked sources using git archive into a fresh directory, separate from the working tree. Node 24.22.3, pnpm 11.25.0, Linux, system Chromium. Used the shared package store with no copied node_modules, .next or browser storage.

| Command                                            | Observed                                                                                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| pnpm install --frozen-lockfile                     | Passed                                                                                                                                                       |
| pnpm check                                         | Formatting, ESLint, strict tsc and 31 Vitest checks passed in three files. All 21 definitions exercised. Engine coverage 339/339 lines and 306/315 branches. |
| pnpm build                                         | Next 16.5.2 production build passed. Static / and dynamic /orbit and /api/products.                                                                          |
| CHROMIUM=/usr/bin/chromium pnpm e2e                | 7/7 passed in 22.8 s, including 360px sweep and sample axe scans. home.png captured during the dashboard journey.                                            |
| pnpm peers check and pnpm audit --audit-level high | No peer issues or known vulnerabilities reported in the working checkout with the same dependency set.                                                       |

Coverage includes engines only. React, storage, API and routes use separate browser checks. Playwright emitted a cosmetic NO_COLOR versus FORCE_COLOR warning. No assertions were disabled. No remote run. The machine’s Git baseline was 44827ff. Session summaries record intermediate commands.

## Self-review findings and iterations

- High, data integrity. Two tabs solving JS-001 and JS-002 showed only 1 of 21 after reload. Both wrote full snapshots. Merge the latest record within the same serialized write transaction. The independent-tabs test now observes 2 of 21. Other tabs must reload to refresh.
- High, teaching accuracy. The first search test obtained zero requests instead of 12. Events were enqueued but never drained. Added the missing scheduler call. On 12 users, 100 ms/key, 200 ms debounce, 50 ms latency, warm sharing enabled from an initially empty cache and five queries/s, simulated requests fall from 60 to 12 and lookups from five to one. No production benchmark.
- Medium, assessment. Numeric prediction 1,2 incorrectly matched 12 due to separator stripping. Restricted separator handling to letter order. Added a non-finite trace timestamp rejection.
- Medium, accessibility. Clean eeebe76 run passed six of seven browser journeys. The new EXP-003 histogram failed axe scrollable-region-focusable. Added a named keyboard-focusable region. Kept the failing check and reran from clean sources. Automated scans cover home, JS-001, EXP-001, EXP-003, DEBUG-006 and REACT-003. Inspected a desktop dashboard screenshot. No comprehensive manual accessibility claim.
- Medium, isolation. Memoised the real React demonstration so replay controls cannot increment its parent. Moved timing from React render to async inventory read after lint flagged purity. Failed search fetches expose retry and obsolete requests abort on cleanup. Tested malformed API prefixes, frame policy and blocked IndexedDB. SECURITY.md records remaining host risks.
- Low, tooling. Configured explicit process import in the log script and direct ESLint plugins after peer warnings. Confirmed Next installation, serialization and streaming guidance in node_modules/next/dist/docs/app/getting-started. Browser tests check live commit effects, stock arrival and cart clicks. References outside the package were denied by proxy. No independent or external review.
- Low, developer setup. The Next 16.5.2 development server added rule and upgrade blocks to the extracted AGENTS.md. A direct diff reproduced this. Set agentRules and experimental.agentUpgrade to false to keep instructions under version control. Repeated Next dev in the extracted source. The root and product endpoint returned 200 and cmp confirmed AGENTS.md was byte-identical. CI retains its separate dependency audit.

After the startup fix in 2908ad8, the production build and all seven browser journeys passed again in the extracted source with the updated config. The working checkout passed pnpm check and pnpm evidence --check. Selected, sanitised command output appears in docs/evidence/artifacts/0c85296.txt and docs/evidence/artifacts/2908ad8.txt.

# 0.1.0-alpha.1 • local runnable release

First Orbit Shop workspace, 12 foundations, six debugging checks and three cross-layer designs. Reproduce using Node 24 and pnpm 11.25.0 on a clean source checkout. The initial release candidate code checkpoint is 0c85296. Documentation and evidence follow it.

1. Install via `pnpm install --frozen-lockfile`. Check peers with `pnpm peers check` and advisories with `pnpm audit --audit-level high`.
2. Run `pnpm check`, `pnpm build`, `pnpm exec playwright install --with-deps chromium` and `pnpm e2e`. A compatible system Chromium can be selected via CHROMIUM. Check recorded outcomes in docs/evidence.
3. Run `pnpm start` and navigate to the printed origin. Launch search, raise debounce over 120 ms, choose coalescing and finish. At 12 users expect 12 simulated requests, one query. Verify /orbit shows stock and client total after adding an item.
4. Run `pnpm evidence` and inspect the generated summary. From a reviewed commit, package with `git archive --format=zip --prefix=engineering-playground/ HEAD -o ../engineering-playground.zip`. The archive contains sources and lockfile. Repeat installation after extracting.
5. Public deployment is pending authorisation. For an approved Next host, use Node 24, the frozen install and production build above with normal Next server support. Do not use a static export. Verify headers, streaming, error behaviour and progress on the actual origin. Retain the previous known-good build for rollback.

See KNOWN_ISSUES.md and SECURITY.md before publication. No public URL claimed.

# Limitations and remaining review

- The participant must verify the official dates, current rules, public repository status, licenses and permitted submission format. The outbound proxy denied direct challenge, competitor, MDN, React and Next documentation pages. The Next package includes official documentation locally. External link reachability, the comparative research and independent educational review remain incomplete.
- These are bounded teaching exercises. Build means designing a working configuration under constraints. Debugging uses selectable implementations. No arbitrary JavaScript/React execution, code editor, remote judge or certification. Definitions use structured text. The controlled examples omit browser task-source selection, detailed scheduler behaviour and full distributed transaction semantics.
- Results tagged illustrative or simulated are intentionally simplified. Memo counts in the live example measure commit effects. Strict Mode in development can add invocations. No live infrastructure benchmarking, performance guarantee or production traffic. Client data and streaming strategies outside /orbit are models.
- Progress is local per browser and origin. The latest edited scenario is retained, not a history of every run. Opening or reading alone earns nothing. A successful check is one demonstration. Seeing the answer before checking is possible. Other tabs see changes after reload.
- Automated accessibility checks sample Chromium screens. Full screen-reader, Safari, Firefox, touch-device and hosted streaming behaviour remain unverified. No independent penetration testing or external review. Production requires host-level abuse limits.
- No external push, deployment, GitHub Actions run, PR, scheduled automation or submission performed. Do not expand until release and eligibility checks are complete.

# Participant checklist and judging map

| Criterion from participant brief | Weight | Inspect                                                               |
| -------------------------------- | ------ | --------------------------------------------------------------------- |
| Lifecycle coverage and depth     | 30%    | LIFECYCLE_MATRIX.md, SESSION_LOG.jsonl and VERIFICATION.md            |
| Codex capability fit             | 25%    | MODEL_USAGE.md and regressions in tests/app.spec.ts                   |
| Model and effort discipline      | 20%    | MODEL_USAGE.md distinguishes recommendations from observations        |
| Working result and craft         | 15%    | docs/RELEASE.md, tests/catalogue.test.ts and .github/workflows/ci.yml |
| Problem and originality          | 10%    | docs/PRODUCT_SPEC.md, engines/shop.ts and content/missions.ts         |

## Three-minute demo

- 0:00–0:20. Ask how a keystroke can overload a database. Introduce Orbit Shop.
- 0:20–0:50. Predict ADCB on the default event-loop example. Step to the empty stack and inspect the promise queue.
- 0:50–1:15. Reproduce stale search results in DEBUG-003. Switch to the latest ID and check both schedules.
- 1:15–2:10. Run EXP-001. Set debounce to 300 ms and coalesce. Compare 60 direct sends to 12 debounced at the same 12 users. Distinguish virtual queries from browser fetch calls by typing orbit below.
- 2:10–2:35. Show content/missions.ts, trace contract and the stock conservation test.
- 2:35–3:00. Show real test output, the multi-tab regression and the evidence matrix. Explain how a single decision propagates across layers.

## Before submitting

- [x] Record development start, baseline, local history, synthetic data, MIT license and author guidance.
- [x] Provide working source, tests, local release instructions and eight-stage evidence.
- [ ] Participant confirms official one-month window includes actual development, individual status, current rules and submission format. Check model settings only if independently available.
- [ ] Confirm third-party notices and source references, complete market checks and private reporting setup. Review evidence for privacy.
- [ ] Authorise and verify public repository, run hosted CI, record public commit and release links. Optional hosted deployment requires separate permission.
- [ ] Participant reviews final demo, evidence and deliverables and submits through official channel.

# Session checkpoints

- 2026-12-16T16:40:05.016Z · Understand / M0 — Clean work at 44827ff, MIT and title only. Official window unknown.

- 2026-12-16T16:41:05.591Z · Plan / M1 — npm registry metadata reachable, external HTML blocked

- 2026-12-16T16:44:56.772Z · Test / M2 — 3 Vitest tests passed, audit prod clean. ESLint found missing process import, fixed explicitly. Next bundled installation guide lists Node >=20.9 TS >=5.1.

- 2026-12-16T16:45:19.261Z · Build / M2 — Production build passed. Chromium prediction, retry, step, reload, reset and axe passed. Extract adapters before scaling. CI authored only.

- 2026-12-16T16:45:20.216Z · Build / M3 — Started after vertical slice verification

- 2026-12-16T16:47:22.909Z · Test / M3 — 7/8 then 8/8. Missing sim.run caused zero requests. Restored queue drain, 12 debounced vs 60 direct on 12 users. Simulated only.

- 2026-12-16T16:48:48.421Z · Build / M4-M5 — Started

- 2026-12-16T16:51:32.599Z · Review / M6 — 30 unit tests passed, 4 browser journeys passed, all-item mobile sweep passed. Two-tab test failed 1 of 21 vs 2. Merge in a readwrite transaction. Moved timing into async inventory read and removed unused assignment, lint and tsc clean.

- 2026-12-16T16:53:13.423Z · Test / M6 — All six Chromium journeys passed on 2cfadf4. Regression accepted 1,2 for 12. Fixed output matching. Added sale flow, observed page-clock trace and React isolation. 31 Vitest tests passed. Peer check, audit, lint and tsc clean.

- 2026-12-16T16:54:46.640Z · Ship / M6 — eeebe76 frozen install, check, build passed. 6/7 browser journeys. Axe scrollable-region-focusable on latency distribution. Added named focusable region and coverage gates.

- 2026-12-16T16:56:39.693Z · Document / M6 — Clean archive 0c85296 passed frozen install, format, lint, type check, 31 logic tests, production build and 7 browser journeys. Wrote guides, security review and submission checklist.

- 2026-12-16T16:57:11.422Z · Automate / M6 — pnpm evidence --check and pnpm check passed locally. CI has locked install, coverage, build, evidence freshness, audit and browser checks. No hosted run.

- 2026-12-16T16:57:39.106Z · Review / M6 — Extracted 2f35703 ZIP verified against Git. Internal links and evidence checks passed. next dev returned 200 and product JSON but appended generated rule and upgrade blocks to AGENTS.md.

- 2026-12-16T16:58:48.802Z · Ship / M6 — Development server preserved instructions. Verified response, build, 7 browser tests, pnpm check and evidence freshness. No public release or submission.

- 2026-12-16T17:34:24.129Z · Review / R1 — Baseline clean at 2a45bfe. Incorrect attempts are dropped, output can be copied for full credit, runtime controls lack adapter-specific bounds, fixed streaming example ignores settings.

- 2026-12-16T17:37:24.055Z · Test / R1 — Reproduced 2 failures in 33 tests. Sorted insertion, destructive drain, tuple checks and progress reducer now pass 37 Vitest tests and eight Chromium journeys including reload. Build and lint passed.

- 2026-12-16T17:37:24.637Z · Build / R2 — Designed fixed command grammar with no dynamic code evaluation

- 2026-12-16T17:40:25.569Z · Test / R2 — 2 parser tests passed. 9/10 browser journeys passed initially. Framework route announcer matched alert locator alongside the expected editor error. Scoped assertion to main and worker journey passed. Added guard against stale draft save callbacks. Full rerun follows.

- 2026-12-16T17:40:25.724Z · Build / R3 — Reviewed bundled Next 16 documentation for promised searchParams, Suspense and revalidate. Keep server waits bounded.

- 2026-12-16T17:41:38.224Z · Test / R3 — Production build produced both static and 1m revalidated routes. Four focused Chromium checks passed including HTTP chunk ordering before stock, blocking response, client retry and hydrated carts. Clock and URL tests passed.

- 2026-12-16T17:41:38.382Z · Review / R4 — Observed wrapping numeric values, long traces and a flat map. Overload uses purchase wording for reads. Sale level can clear without a consistency guarantee beyond the sampled batch.

- 2026-12-16T17:44:58.049Z · Test / R4 — Reproduced Atomic selling 30 with stock of 25 and missing overload Served. Kept numeric engine contracts and corrected labels, separated burst service from inventory. All 43 unit/integration tests and 16 browser journeys passed including label-specific stock, map keyboard navigation and one-line mobile values.

- 2026-12-16T17:44:58.288Z · Build / R5 — Starting from verified inventory and graph changes. Network access policy still has no explicit web additions.

- 2026-12-16T17:46:07.267Z · Test / R5 — Seeded shoppers can arrive before shopper zero. First test assumed otherwise. Checked every correlated arrival with exactly one DB lookup, four shared reads and distinct clock domains. 44 Vitest and three focused browser checks passed. Audit and peer checks clean. Reviewed installed license families.

- 2026-12-16T17:46:07.384Z · Plan / R6 — Start from tested 21 activities and run all browser checks and offline documentation validation

- 2026-12-16T17:46:57.485Z · Automate / R6 — Added pnpm release:verify, internal link checks and installed-license inventory. Added browser checks for worker timeout and dark theme keyboard navigation.

- 2026-12-16T17:47:29.105Z · Test / R6 — ESLint no-undef on URL in evidence validator after dependency install, audit and summary check. Imported URL explicitly from node:url.
