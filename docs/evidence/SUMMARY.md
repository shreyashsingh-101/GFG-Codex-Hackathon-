# Engineering Playground · Codex evidence

Development start 2026-12-16T16:39:50Z by cloud clock. Official challenge dates pending participant confirmation.

# Understand • Engineering Playground

Don't just learn the code. Understand the system.

Beginners and working engineers can finish isolated tutorials without understanding why a UI change alters database load. Our hypothesis is that predicting outcomes, inspecting traces and repairing a common synthetic shop will improve transfer. No interviews or learning outcomes yet. Validate by asking learners to predict how doubling traffic changes a debounced search, then explain the difference using their trace.

Exactly twelve foundations (event loop, closures, promises, state, effects, memoisation, boundaries, rendering, streaming, cache, balancing, limiting), 50 repairs and 50 experiments including the original search, slow catalogue and flash sale. Support Understand, Experiment, Break and Fix and Build. Local progress should reflect checks. Show assumptions, keyboard controls, themes and mobile layouts. Gate expansion on quality and participant review.

The participant clarified that the ten-per-category request applies to experiments. Keep the existing debugging cases separately. JavaScript, React, Next.js, System Design and Full-Stack each need ten discoverable experiments with adjustable controls, a trace, results and a verifiable target. The three original experiments count toward Full-Stack. Require at least three fixtures per repair case and a reproducible cross-machine handoff.

## Market scan • 17 December 2026

This comparison uses public descriptions from the linked publishers. We did not evaluate paid content or measure learning outcomes. The links identify the specific products considered where names overlap.

| Learning task              | What peers offer                                                                                                                                                                                                                                                                                                                                        | What to test in Orbit                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Learn by practising        | [Scrimba](https://scrimba.com/) combines projects and coding challenges. [Educative](https://www.educative.io/) offers interview preparation and system design courses. [CodeCrafters](https://codecrafters.io/) checks implementations submitted through Git.                                                                                          | Can learners explain a failed fixture and predict which other input breaks their proposed repair?                                   |
| Understand the frontend    | [FrontendX](https://frontendx.dev/learn/javascript-foundations) asks learners to predict JavaScript output. [react.gg](https://react.gg/) and [The Joy of React](https://www.joyofreact.com/) teach React through interactive challenges and projects.                                                                                                  | Ask learners to compare their predicted callback order with an actual worker run and explain any difference.                        |
| Visualise internals        | [VisualizeJS](https://visualizejs.com/about) and [Code Executives](https://github.com/mnaimfaizy/code-executives) cover multiple technologies visually. [Under the Hood](https://omarradwann.github.io/under-the-hood/) covers asynchronous work, React and Next.js. [SeeItFlow](https://seeitflow.com/) pairs explanations with animated walkthroughs. | Can learners follow one search input through the trace and distinguish an observed typing interval from a simulated database event? |
| Explore failure under load | [sysdojo](https://learnsystem.design/playground/) exposes simulator parameters. [System Design Visualized](https://systemdesignvisualized.com/) demonstrates server and cache behaviour. [PRISM](https://www.prismhld.com/) simulates traffic on a proposed architecture.                                                                               | Hold shopper arrivals constant, change debounce, and ask learners to account for the difference in database queries.                |

Interactive visuals and simulations are common. Our hypothesis centres on transfer across the same shop. A learner who fixes a stale search result should be able to explain why the change might leave backend load unchanged, then test a separate load reduction in EXP-001. An independent learner review is still needed.

## Evaluating the initial release

Start at JS-001 and compare a prediction with browser callbacks. Correct an out-of-order result in DEBUG-003 under both schedules. Use the measured mean key interval in EXP-001 to explain a change in database traffic. Compare early and complete content in EXP-002. Confirm inventory invariants and tail latency in EXP-003. Validate progress with guided and independent checks across reloads. Verify the production build and source ZIP before sharing. Gate additional content on verified release outcomes and preparation for public use.

# Architecture at 0.2.0

## Curriculum and practice

The hash routes `#Curriculum/{track}/{module}` and `#Interviews/{track}` use the ordered syllabus in content/curriculum.ts. The senior rows lead to stable INT identifiers. The typed readings in content/sources.ts distinguish documentation, further reading and adapted material. components/Sources.tsx renders publisher labels and local icons.

Opening a study panel loads content/topics and content/cases through a lazy import. The module ID and topic label jointly identify the explanation and its decision. Each comparison and repair points to a topic in that module. The controls choose between authored outcomes. Formative answers live in component state. Only the graded course writes activity progress. Interview reviews store selected rubric strings by problem ID, so changing a criterion requires a storage review.

## Course workspace

The Next App Router serves a statically prepared shell with one interactive workspace at /. Hash links preserve browser history without server requests. app/page.tsx composes the filtered catalogue, focused prerequisite graph, recommendations and progress views. The dashboard uses a neutral high-contrast shell, green actions, five topic accents and a single illustration. CSS collapses columns on narrow screens. Playback changes records on demand without motion effects.

The dashboard, libraries and map group the same validated registry by activity kind and topic through content/library.ts. Topic bookmarks lead to lessons where available. Full-Stack opens its experiment list. The catalogue order used for recommendations stays independent of presentation. The search and difficulty controls survive a topic change within a library. Switching libraries clears those controls. Initial load leaves focus alone. Internal navigation focuses the named main landmark, with keyboard outlines on interactive controls.

## Registration and checking

content/define.ts builds version 1 records. content/index.ts joins them with pure adapters. Zod validates shape, numeric bounds and HTTPS references. A depth-first traversal fails on missing adapters, missing prerequisites, cycles or duplicate IDs. Adapter names select the evaluator as well as computation. Controls are ordered integer tuples. The catalogue and challenge suites lock the release inventory and exercise every adapter with defaults, extrema, expected answers and working configurations. The knowledge map links direct dependencies. The first unmet item with all prerequisites passed is recommended. Checks are self-assessment and can be repeated after viewing results.

components/Lab.tsx validates controls and memoizes execution. Adapters are synchronous and finite. They return ordered rows, metrics, optional illustrative code and either an expected answer or a behavioural verdict. Playback operates on those rows with a disposable timeout, seek, step, pause and reset. There is no arbitrary runtime to suspend. Trace version 1 uses run-local sequence numbers, source, descriptions, typed payloads, optional correlations and at most 300 rows. A run key describes its inputs within a view. Illustrations use ordinal steps, simulations virtual milliseconds. Observed fetch calls use performance.now relative to the page, separate from simulated clocks. React commit effects and the inventory read have independent displays.

## Orbit assumptions

- The event queue in engines/simulation.ts orders work by time then insertion order. Search uses an LCG seeded at 42 and a finite list of known key times. It analytically computes FIFO service completions. A query counts at enqueue. Coalescing shares pending results with no expiry during the run. Utilisation is service time divided by time from zero through last completion. The comparison changes only debounce. Equal key and timer times assume timer priority.
- Catalogue offsets charge one round trip for the document and another for client data. Both independent reads share that allowance even in the sequential case. Warm reads cost zero. Compare with client serial under the same input. Bars are read durations at delivery-adjusted offsets. The real /orbit Server Component uses request search parameters, Suspense and an adjustable inventory wait plus a client cart. No simulated time is a browser performance score.
- Sale uses one instant burst, one fixed-window admission decision per buyer, a global waiting line and round-robin assignments. Batch size is min(total server capacity, database capacity). Latency percentiles use nearest rank on admitted requests. Rejection is separate from sold out. Unsafe snapshots can oversell. Atomic successes cannot exceed stock. The single-node comparison holds everything else constant. Caching only applies to the read overload variant, never inventory reservations.
- SYS models use integer ms, deterministic arrivals, one-key TTL, equal servers and explicit capacity limits. There are no retries, jitter beyond seeded typing starts, replication, GC or distributed clock effects.

## Persistence and trust

The root layout sets the theme from the allowlisted localStorage preference `playground:theme` before the first paint. The toggle reads that attribute after hydration and follows storage events from other tabs. It warns when a new preference cannot persist.

IndexedDB playground/progress v1 stores passed IDs, most recently modified activities and validated settings. A readwrite transaction merges achievements and updates only the current activity. Same-activity settings are last writer wins. Reload to see another tab’s changes. After a successful transaction a validated copy of progress and recent receipts goes to `playground:progress:v1` in localStorage. This can seed a missing database. If IndexedDB fails, the workspace loads the copy and records a compact per-activity batch in `playground:offline`. Recovery merges the batch into the database with a receipt and removes the saved batch on completion. The existing sessionStorage journal still covers interrupted writes. If storage is blocked, the workspace warns and remains usable in memory. No application telemetry. Valid editor drafts are stored locally under a separate key. No user-authored source is evaluated. See SECURITY.md.

If opening IndexedDB takes more than four seconds, the workspace uses the same local fallback for the rest of the page session. A pending open can finish after this deadline. Its connection closes immediately so it cannot take over from newer offline edits. A version change or unexpected close also switches an open workspace to fallback storage. Reload to reconnect and merge saved attempts. The worker can finish a run even if draft storage disconnects.

## Release 0.1.0 changes

The simulation clock now inserts scheduled work in timestamp order after ties, consumes pending events exactly once and supports step, drain and seed reset with a 1,000-event budget. The registry declares safe tuple bounds for each adapter. The progress reducer records each attempt inside the IndexedDB transaction. It imports older passes without inferring attempts or mastery. A correct prediction after starting playback, or a correct answer after requesting a hint, earns a pass. Independent success demonstrates a skill. Two distinct independently solved configurations earn mastery. Some repairs have only one valid configuration. A later failure flags practice without deleting a completed check. These are transparent practice signals, not certification.

The live /orbit example takes bounded product and inventory delays plus explicit client, parallel, progressive and warm flags. The model’s network allowance never enters measured time. The warm preset skips the artificial waits. Blocking server mode waits for both resources before returning the page. Separate Suspense boundaries stream resources as available. Client mode requests the allowlisted /api/catalogue route after hydration and uses AbortController for cleanup. /orbit/static is pre-rendered and /orbit/revalidate sets a 60-second regeneration interval. These demonstrations do not measure Web Vitals.

## Runtime boundaries

JS-001 tokenises one to eight supported statements into operations and literal labels. The same-origin worker receives operation names and returns bounded callback indices with monotonic offsets. The main thread validates the response and rejoins the labels locally. No script text is passed to the worker, compiled or transmitted. See SECURITY.md. REACT-001 and REACT-003 count actual commit effects alongside illustrative models. REACT-002 records real setup and disposal with fixed safe dependencies. Its missing-cleanup case stays illustrative.

EXP-001 samples five consecutive forward input events for the word orbit. With permission from the learner's button click, the mean of four gaps is rounded to milliseconds and capped at 500. Only that scalar enters the simulator. The selected seed determines shopper arrival order. Each simulated input correlates to its network and cache or database stage using shopper and key indices. The graph shows dispatch through scheduling. Database completion is an analytic timestamp in the payload. Browser measurements are never plotted on this virtual axis.

EXP-003 and DEBUG-006 share burst admission and FIFO batch timing. The first applies inventory writes. The second reports served reads without purchases. Named conditions are evaluated independently. The UI displays all failed conditions after each check. Reset clears replay and local attempt controls but retains earned checks.

## Challenge library in 0.2.0

All 50 repairs keep the Debugging domain for routing and progress. A category identifies the relevant lab. The six original entries keep their engine and indices. The other 44 use content/challenges/case.ts. Each pairs three reviewed functions with at least three named input and expected-output fixtures. Evaluation executes the selected function on fresh input copies. Trace payloads show each example, expected output, actual output and verdict. These bounded models are illustrative. They never interpret learner code. The trace labels describe examples in fixture order, without claiming measured framework timings.

The UI renders native radio groups from control metadata. The category is in the URL hash. Search and difficulty are session filters. Solved counts use all checks in a category independently of the filters. Existing progress remains keyed by stable IDs. Expanding the denominator changes percentages. Test-only solutions are outside the client dependency graph.

## Experiment library

The catalogue now contains 112 activities. The Experiments and Debugging domains share five category names. Always filter by domain before counting a category. The old #Full-Stack URL selects #Experiments/Full-Stack. EXP-001 through EXP-003 keep their original control tuples. EXP-004 through EXP-050 store two option indices. Their typed definitions map those indices to bounded model parameters. The pure trial adapter compares numerical outcomes with all declared targets, returns labelled checks and shows the starter alongside the current configuration. It preserves the underlying model's trace origin and units. Even the React and Next.js trials with timing parameters are teaching models. Actual browser observations remain separately labelled.

The HTML root tolerates attributes that browser tools inject before hydration. React still checks the body and descendants. The development regression script supplies a synthetic class to reproduce the observed mismatch.

### Recovery on reload

Before queuing an IndexedDB write, save its random operation ID, activity ID, numeric settings and outcome in sessionStorage for the current tab. Retain up to 128 pending writes. A readwrite transaction merges them into the shared v1 snapshot and updates the latest 256 operation receipts under a separate key. On completion remove only the acknowledged entries. Loading replays validated pending operations and ignores recent duplicates, including the case where a transaction commits just before its tab reloads. This handles interrupted callbacks without changing the database version. No source text or identifiers shared across sites are recorded.

## Graded experiment paths

The ordered guides in content/guides define difficulty and topic step separately from stable IDs. Validating each guide also verifies the control labels. content/library.ts orders the full course by difficulty, topic and authored step. Topic filters retain the authored order. The path and its neighbours use the unfiltered positions even when a learner searches. `#Course/EXP-004` starts the full course. `#EXP-004` starts its JavaScript path. Both share progress. The tutorial uses a fresh copy of the first experiment's configuration and never writes to the progress store.

## GitHub Pages edition

The Pages build copies the interactive workspace and static catalogue into an isolated Next project under .next. Next exports only static routes using the repository name as its base path. The five allowed shop search prefixes resolve to generated JSON files. The worker and assets are served from the same project path. Full Next.js server builds keep their API handlers, streamed example, response headers and regeneration. The Pages version points to a prebuilt catalogue and explains the difference. The check script exercises the exported site on a local HTTP server, or uses PAGES_URL to verify the hosted copy.

# Threat model and reporting

Protect browser-local progress, server resources and the integrity of displayed results. A visitor can tamper with local storage and self-award checks. Do not use these records for credentials. Site data removal loses local progress.

- The editor accepts four exact JavaScript statement forms with uppercase letter literals, at most eight lines and 640 characters. It parses locally. No eval, dynamic functions, HTML rendering, third-party executor or cross-window messaging. Valid drafts stay in IndexedDB. Only a validated array of operation names crosses to a disposable same-origin worker. The fixed worker runs callbacks without learner text. Its own response CSP denies connections, imports and nested workers. The host rejects malformed, duplicate, missing and out-of-order timestamps, checks index bounds and terminates on completion, cancellation, error, unmount or 2.5 s timeout. The worker is not an origin or memory sandbox. Do not generalise this design to arbitrary code. React escapes input. Numeric controls are validated before execution. Bound simulations and timers stay local. Live prefixes are a five-value allowlist checked again at the read-only route. Only synthetic records are returned. The instrumented server delay is fixed. No credentials or tracking are required.
- In the full Next.js server build, production response headers restrict framing, destinations, base URLs, objects, referrers and MIME sniffing. Inline script and style allowances support framework bootstrapping and dynamic styles. This CSP cannot prevent every injection. Development also allows eval for tooling. Never expose the development server publicly.
- GitHub Pages serves prebuilt static assets. It cannot apply the custom Next.js response headers described above. The static site retains the bounded parser, operation-only worker and fixed product-prefix fixtures. Projects on the same GitHub Pages host can share browser storage. Do not enter private content.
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

# Model and capability matrix

The Windows final review on 21 December used GPT-6 with effort unavailable. The GitHub connector confirmed the workflow result for the published revision. Terminal commands checked the dashboard digest, dependency inventory and both builds. Playwright reproduced blocked storage in separate browser tabs, exercised offline recovery and checked keyboard navigation. See [verification](VERIFICATION.md).

E1–E2 used the disclosed GPT-6 family, with effort unknown. Local logs, the installed Next.js documentation and a Playwright injection isolated the hydration warning. Typed models, Vitest, browser regression tests and screenshot review checked the experiment correction. The GitHub connector checked the preceding remote commit and web browsing verified two new source links. See [verification](VERIFICATION.md).

The environment describes Codex as based on GPT-6. Exact serving build and actual effort were not exposed. No model switches or manual effort selections claimed. These are recommended levels only. Session summaries replace unavailable raw transcripts.

| Task and stage                 | Environment model / actual effort | Recommended and why                                                            | Capability and outcome                                                                                   | Evidence                              |
| ------------------------------ | --------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| M0 Understand and Plan         | GPT-6 / unknown                   | High for eligibility and isolation constraints                                 | Cloud runtime guidance, shell, Git, registry metadata. Identified blank baseline and blocked web access. | 86767ee                               |
| M1–2 Build                     | GPT-6 / unknown                   | Medium for UI and high for shared contracts                                    | Multi-file editing, shell and browser automation. Verified first prediction loop.                        | 8e945a4                               |
| M3–5 Build and Test            | GPT-6 / unknown                   | High for scheduling, invariants and failure ordering                           | Vitest and deterministic comparisons. Found missing queue drain.                                         | 92c7d58, aa86668                      |
| M6 Review and Test             | GPT-6 / unknown                   | High for data loss, security and grading                                       | Chromium, axe, screenshot inspection, lint, audit and regression tests.                                  | 2cfadf4, eeebe76, 0c85296             |
| M6 Document, Ship and Automate | GPT-6 / unknown                   | Low for formatting, medium for packaging, high for final evidence verification | Local Git archives, production build, CI authoring and Markdown generation.                              | docs/RELEASE.md and SESSION_LOG.jsonl |

The initial local iterations used no external agents, GitHub review, deployment integration or paid APIs. Usage statistics were unavailable.

The cloud-02 continuation used the same disclosed model family and unknown effort. High effort would suit the scheduler, safe worker protocol, clock separation and independently derived tests. Medium effort would suit the graph and setup guides. Terminal commands, local Git, multi-file editing, headless Chromium, screenshot inspection and framework package documentation supported these decisions. See the second pass in LIFECYCLE_MATRIX.md and VERIFICATION.md. No model or effort change claimed.

Cloud-03 used GPT-6 as described by the Codex environment. Reasoning effort was not exposed. No model switch is claimed. C1–C2 used repository inspection, multi-file edits and terminal tests for policy evaluation. High effort would suit the outcome review. C3 used production Chromium, axe, screenshot inspection and regression tests. C4 used Git, release tooling and documentation generation for handoff. Medium effort would suit that packaging work. See SESSION_LOG.jsonl and CHALLENGE_VERIFICATION.md.

Windows C5 and G2 used the disclosed GPT-6 family with unknown effort. The GitHub connector checked the pushed SHA. Web browsing resolved the organiser, competitor and teaching sources. PowerShell and Playwright reproduced a keyboard failure across engines. An isolated Git export tested evidence portability. See [verification](VERIFICATION.md) and SESSION_LOG.jsonl.

Windows P1 used the disclosed GPT-6 family with effort unavailable. Parallel Codex agents drafted topic guides and helped audit the catalogue and knowledge map. The main session integrated these changes, checked the local Next.js theme guidance, inspected desktop and mobile screenshots, reproduced the reload failures and tested the production build across three browser engines. The participant’s independent teaching review remains open.

Windows P2 used GPT-6 with effort unavailable. Parallel Codex agents reviewed the five topic tracks, wrote descriptions for the controls and helped build the interactive tutorial. The main session assembled the ordered course, reviewed the static export documentation, tested the production and Pages builds and used Git and GitHub to prepare publication.

# Verification record

## Local storage recovery · 21 December 2026

On Windows, two [browser regressions](../../tests/workspace.spec.ts) failed before the fix. A competing tab held a connection open during deletion. A new workspace then waited beyond ten seconds without showing a fallback. Separately, an active workspace blocked a database deletion. Both tests passed after bounding the open wait at four seconds and releasing the connection on a version change. The first test also verifies that an offline prediction is recovered once across two reloads. A separate Chromium run held the worker script request during a database disconnect, released it and observed ADCB with the Run button enabled again.

Node 24.14.1 and pnpm 11.25.0 passed the frozen installation, peer check, full and production high-severity audits, formatting, lint, strict TypeScript and 344 Vitest checks across 16 files. The existing `pnpm dev` server passed hydration checks on clean and modified roots. The SHA-256 of AGENTS.md stayed unchanged. The Next production build and local Pages export passed. The Pages smoke test covered the project subpath at desktop and mobile widths, including progress, worker, search, cart, curriculum, repairs and interview review.

The initial production browser run passed 227 of 228 checks. During a WebKit history transition the keyboard test matched two lesson selectors before the map rendered. The [navigation check](../../tests/app.spec.ts) now looks up the “Focus topic” combobox by accessible name and still verifies JS-003 before opening the activity and after returning.

The full rerun of `pnpm e2e --browser=all --workers=5 --reporter=list` passed 228 of 228 production checks in 9.2 minutes with no retries. Chromium, Firefox and WebKit each passed all 76 checks, including the keyboard navigation test, both new database regressions and the accessibility scans.

For a clean-source check, a Git archive of the tree committed as `ac7ee8e` was extracted to a temporary directory. The evidence check, frozen offline install using the existing pnpm store, peer check and production build passed there. The browser suite used the main checkout.

The [hosted results](CURRICULUM_RELEASE.md) apply to the earlier commit `ae15c8a`. No physical-device, screen-reader speech or independent teaching review was performed in this pass.

## Interview curriculum · 18 December 2026

Use the [release review](CURRICULUM_RELEASE.md) for the new inventory, automated checks, desktop and phone coverage, publication path and outstanding checks. Browser results below refer to earlier releases.

## Graded course and tutorial • 17 December 2026

Local app revision `5d8f0bd` has 15 Beginner, 21 Intermediate and 14 Advanced experiments. The full course and five topic paths retain the same activity IDs. All 114 controls have explanatory text associated with their accessible names. The checks ensure a contiguous 1–10 order within each topic, verify the full course progresses by difficulty, and check earlier prerequisites, guide keys and distinct objectives. Full-Stack steps 1–7 now point to foundational material. The tutorial uses the real first adapter without saving an attempt.

**Local checks.** Frozen install, peer checks, advisory audit, formatting, lint, strict TypeScript, 150 unit tests and both builds passed on Windows with Node 24.14.1 and pnpm 11.25.0. The first browser pass exposed a navigation issue. After the Tutorial link was added, axe treated the final sidebar hash as a missing skip destination. The revised sidebar uses project-relative routes plus a real Skip to content link. The final run passed 168/168 Playwright checks in Chromium, Firefox and WebKit. The development hydration checks passed and AGENTS.md retained its SHA-256 hash.

**Publishing.** GitHub rejected Pages for the private repository on the current plan. The participant approved making the source public and deploying Pages. A scan of tracked paths and common credential patterns found no matches. This was a targeted check. GitHub confirmed public visibility, HTTPS, Pages workflow mode and private vulnerability reporting. The local exported-site check exercised the tutorial, saved design, all 50 listed experiments, worker, search results and static cart at the repository subpath. The [workflow](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) records publication separately.

**Screenshots.** [Dashboard](course-home.png) · [Tutorial](course-tutorial.png) · [Ordered path](course-library.png) · [Control guidance](course-controls.png) · [Phone width](course-phone.png)

## Catalogue and reload checks • 17 December 2026

Local app revision `34a561c` used Windows, Node 24.14.1 and pnpm 11.25.0. The development server was already running on port 3000. The browser tests launched the production build separately on port 3100.

**Reproduction.** Before the changes the mobile dashboard acquired a solid outline on reload. The dark theme reset and a successful EXP-004 check returned to New with IndexedDB blocked. All three new regression tests failed against the previous build. Route focus now skips the first render. Keyboard focus remains visible on the navigation button after Tab. The development hydration script passed with a clean document and a browser-added HTML class, including a dark reload. AGENTS.md retained its SHA-256 hash.

**Catalogue.** The [review sheet](CATALOGUE.md) was assembled from links in the rendered libraries. All 112 IDs and titles are unique. Every prerequisite resolves to an earlier item. The library test checks each group and verifies every lesson asks for a prediction and every experiment has a distinct concept, explanation and practical question. NEXT-003 predicts product visibility, while EXP-002 checks the delivery design. The earlier pass history stays intact.

| Topic         | Lessons | Experiments | Debug challenges | Total |
| ------------- | ------: | ----------: | ---------------: | ----: |
| JavaScript    |       3 |          10 |               10 |    23 |
| React         |       3 |          10 |               10 |    23 |
| Next.js       |       3 |          10 |               10 |    23 |
| System Design |       3 |          10 |               10 |    23 |
| Full-Stack    |       0 |          10 |               10 |    20 |
| Total         |      12 |          50 |               50 |   112 |

**Verification.** Frozen install, formatting, lint, strict type checks and production build passed. Peer checks reported no issues. The dependency audit reported no known vulnerabilities. All 148 Vitest tests passed across nine files. Coverage for the instrumented engine files was 654/656 lines and 522/528 branches. The first three-engine run exposed two failures in 153 checks. A topic change remounted the filter controls and could clear an immediate search. Keeping the controls mounted within one library corrected the problem. Added regressions for search scope and 129 offline edits.

`pnpm e2e --browser=all --workers=3 --reporter=list` then passed 159/159 tests in 1.8 minutes. Each engine ran 53 tests including the 360 px replay of every activity, keyboard navigation, sampled axe checks, local storage fallback, recovery after missing or malformed storage, dark mode, progress and all 14 dashboard links. These automated checks leave physical-device testing, screen-reader speech, teaching quality and hosted behaviour for separate review.

**Production screenshots.** [Dashboard](catalogue-dashboard.png) · [Lessons](catalogue-lessons.png) · [React experiments](catalogue-experiments.png) · [Theory and practical](guide-experiment.png) · [Mobile dark mode](guide-mobile.png)

## Experiment library and development hydration • 17 December 2026

The [remote workflow on 9edb3ac](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/50010615940) succeeded. The following results cover newer local code through 517f2f2. The participant clarified that ten per category meant experiments. C1–C4 had produced ten repairs per category and left only three experiments.

**Development reproduction.** The local Next development log recorded an extra `class="hydrated"` on `<html>`. The raw response lacked the class. Clean Chromium passed, then injecting the same class before React produced the reported warning. With the scoped layout change in 351e198, both runs passed, including launching and stepping the featured experiment. Run `node scripts/check-hydration.mjs` against the development server. Root attribute warnings are suppressed. The class remains intact and the injector is unknown. AGENTS.md retained the same hash during the check.

**Experiment coverage.** All 47 new designs have an independently calculated starter metric and passing result in [the answer key](../../tests/experiment-answers.ts). The unit suite exercises all 309 combinations for those designs. Existing checks cover the three original experiments. The [dashboard](experiment-home.png), [filtered library](experiment-library.png) and [subtotal comparison](experiment-react.png) were captured locally in Chromium.

| Lab           | Existing experiments | New IDs     | New combinations checked |
| ------------- | -------------------- | ----------- | ------------------------ |
| JavaScript    | 0                    | EXP-004–013 | 64                       |
| React         | 0                    | EXP-014–023 | 61                       |
| Next.js       | 0                    | EXP-024–033 | 51                       |
| System Design | 0                    | EXP-034–043 | 81                       |
| Full-Stack    | 3                    | EXP-044–050 | 52                       |

**Findings and corrections.** An independent expectation exposed a reversed interpretation of the effect option in EXP-021. Fixed the model. ESLint flagged undeclared browser globals in the development test. The first Chromium run passed 27 tests and failed 18. The repair matrix counted both libraries together, a link selector matched prerequisites and numeric labels collided with option indices. Scoped the matrix to Debugging, matched the named experiment and selected explicit option values. Kept all existing checks.

**Final local results.** Frozen install, advisory audit, formatting, strict types, lint, 143 Vitest tests and the production build passed. The three-browser suite passed 135/135, 45 per engine on Chromium, Firefox and WebKit. It exercised all 112 activities at 360 px, all 47 new designs at 375 px per engine, including a failed check, revised settings, step, finish, success, reset and category progress. One new design per category also covered reload and axe. The repair matrix repeated all 450 journeys. The 48 distinct catalogue references include two newly checked sources on [aborting requests](https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort) and [deriving values during render](https://react.dev/learn/you-might-not-need-an-effect). Screen-reader speech and independent teaching review remain open.

## Windows continuation • 2026-12-17 UTC

The GitHub connector returned **success** for [Verify run 3](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/49874429667), queried by push SHA ace1c051d6ea0668f37ef6d1a357f3d0698c74c3. The following checks cover newer local code through 68d13b7 on Windows x64, Node 24.14.1 and pnpm 11.25.0.

| Check                          | Observed                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Frozen install and development | Clean dependency install. The dev server returned HTTP 200 at / and the SHA-256 of AGENTS.md was unchanged before and after serving.                                                                                                                                                                                                       |
| Dependencies                   | Peer check passed. Both production and full pnpm audits reported no known vulnerabilities. All 68 Windows production package names, versions and declared licenses matched the amended inventory.                                                                                                                                          |
| Static and unit checks         | Format, ESLint, strict TypeScript and 95 Vitest tests passed. Engine coverage reached 450/451 lines and 396/404 branches.                                                                                                                                                                                                                  |
| Production                     | Next.js 16.5.2 webpack build passed. Playwright ran 39 tests per engine in Chromium 160.0.8195.19, Firefox 162.0 and WebKit 27.2. All 117 passed with three workers.                                                                                                                                                                       |
| Interaction matrix             | 450 journeys across 50 cases, three widths (1440, 820 and 375 px) and three engines. Includes the rendered reference destination, starter failure, repair, result, layout, reset and retry. Separate tests exercised filters, keyboard operation, axe samples, immediate reload, duplicate recovery, storage failure and cross-tab writes. |

**Windows portability, bc42a02.** The original checkout used automatic CRLF conversion. Prettier flagged 86 files including a participant prompt. The evidence assertion also showed a CRLF/LF mismatch. Git now checks out LF and the evidence reader normalises CRLF. The formatter excludes the participant prompt. An isolated index export passed the evidence check, still passed after converting the product spec and summary to CRLF, then failed as expected after adding a sentence to the spec.

**Reference review, ea9748b.** On 17 December the web tool resolved all 38 original activity destinations. Eleven repairs linked to two general indexes. Reviewed replacements on MDN for DEBUG-008–016, [nearest-rank percentiles](https://learn.microsoft.com/en-us/kusto/query/percentiles-aggregation-function) for DEBUG-039 and [ordering versioned messages](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html) for DEBUG-044. The latter two illustrate related techniques. Orbit computes exact ranks on small arrays and models complete stock snapshots. All 46 distinct final destinations across the 65 definitions were in the reviewed set. The [market scan](../PRODUCT_SPEC.md) covers all 13 names in the brief. This was a source and topic review. Independent assessment of teaching quality remains open.

**Keyboard regression, 68d13b7.** The original 114 browser tests passed. At 375 px, moving from the last menu link through Navigation to Toggle theme left the sidebar expanded over content. An initial test assumed identical link tab stops in WebKit. The revised test checks the common button path and reproduced the stale expanded state in all three engines. Focus outside the navigation and its trigger now closes the sidebar. Escape restores trigger focus. The destination main landmark carries the page title. Strict compilation caught an incompatible element comparison during the fix. The final containment check and the new browser test passed.

### Screen-reader walkthrough

Pending manual verification. Record OS, reader and browser versions, exact speech, focus and any missing or repeated announcements. No reader speech was captured in the automated run.

1. In a fresh browser profile, open /#Debugging at a narrow width. Open Navigation and dismiss it with Escape. Confirm the trigger regains focus and announces its collapsed state.
2. Select JavaScript and search for “free shipping”. Check that the updated count is announced. Open The disappearing zero and confirm the destination title and Implementation group are discoverable.
3. Submit the starter, listen for retry feedback, then select fee ?? 9 and check again. Confirm the pass is announced. Reload, verify selection and progress, then reset and verify the earned pass remains.

## Original archive • 2026-12-16 UTC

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

## 0.1.0 follow-up review • cloud-02

- High, simulation correctness. A clock callback at t=2 scheduled t=3 behind t=4 and a second drain duplicated past work. The two new regressions initially failed in 33 tests, including the separate sparse-array input bug. The sorted queue now removes work as it executes, preserves ties and resets deterministically. Validate input positions and control budgets. The progress migration and reload checks passed.
- High, educational correctness. The alpha mapped the visible Atomic label to batch snapshots. With 60 buyers, 30 slots and 25 items, the labelled test observed 30 sales where only 25 are possible with atomic writes. Corrected labels while preserving numeric contracts and setting the initial choice to the unsafe policy. The named unit test and the Chromium selection test now verify both outcomes. Overload read traffic also incorrectly used purchase language. Separated the shared throughput model from write semantics. Both new unit checks failed before repair.
- Medium, measurement and testing. A correlation test assumed shopper zero would reach the cache first. The deterministic offsets order arrivals independently of shopper ID. Changed the test to verify every path in arrival order, including one database request, four coalesced reads and all callback and network offsets. The browser test applies the actual observed mean and traverses the same correlation.
- Medium, execution safety. Reviewed fixed worker operations and separate CSP. Tested unsupported text, malformed replies, out-of-order timestamps, retry and local draft restoration. One browser assertion matched the Next route announcer alongside the correct editor error. Scoping to main preserved the intended check. The regular React update and effect fixtures check actual production commits and cleanup. The live server test reads chunks before the response completes. The client route test forces a failed fetch and verifies recovery. No claim of external testing or verification on a deployed host.
- Medium, layout and navigation. Reviewed screenshots at desktop and narrow widths. Slider numbers broke between digits. Reserved a fixed inline area, kept values together and added a phone regression. Reviewed the updated graph and search screen. Keyboard and axe checks cover the map. See search.png and map.png.
- Low, packaging. The first fresh run at 6ac45bd stopped on ESLint no-undef for URL after adding documentation checks. Imported URL from node:url. Production license metadata was inspected on Linux, including LGPL libvips and CC-BY caniuse-lite. Inventory documents metadata only. No installed vendor code is bundled in the source archive.

### Verified clean archive at 339d3b1

`CHROMIUM=/usr/bin/chromium pnpm release:verify` completed on Linux, Node 24.22.3 and pnpm 11.25.0. The fresh Git ZIP passed integrity testing, frozen installation with the shared store, peer and dependency checks, evidence validation, formatting, lint, type checking and production build. Six Vitest files passed all 44 tests. The engine-only coverage report shows 450/451 lines (99.77%) and 393/402 branches (97.76%). Playwright passed 19/19 journeys in 44.1 seconds, including timeout recovery and a dark-theme keyboard and axe check. No remote CI execution claimed. See the selected command output in docs/evidence/artifacts/339d3b1.txt. The documentation and screen captures accompanying the local release follow the tested code revision.

## 0.2.0 • cloud-03

- Scope review. Five labs, ten cases each. Kept all six original IDs. New fixtures check concrete behaviour on synthetic data. The test key is separate from the evaluator. A self-review moved difficulty and control presentation into the definitions and clarified the multi-sample React state exercise. The cases model engineering decisions. Independent educational review remains open.
- Setup. The first local pnpm run reported ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY. The resumed session used a different home from the installed package store. Restoring the matching store home and running a frozen offline install succeeded. New machines should start with the committed lockfile and a fresh install.
- Tests. Repeated the focused suite in three independent invocations after review. Each passed all 51 tests. The production UI suite passed before review and on the revised archive. [Per-case verification](CHALLENGE_VERIFICATION.md) records the 150 browser checks from that archive, with a separate 360 px replay test. The keyboard filter and restored repair test also ran axe on the listing and radio choices. Inspected [the library](cases.png) and [a failed checkout](repair.png). No third-party accessibility certification is implied.
- Release. `pnpm release:verify` on a935089 passed a fresh source export using the shared dependency store. The audit returned no known vulnerabilities. Formatting, ESLint, strict TypeScript, all 95 Vitest tests, production build and all 35 Chromium tests passed. Engine coverage was 450/451 lines and 396/404 branches. This scope excludes UI and content definitions. See [selected output](artifacts/a935089.txt). The 7d21229 documentation checkpoint updates the handoff, evidence summary and its validator.
- Security self-review. Bounded pure implementations, cloned inputs and React text rendering keep the new cases free of learner source execution. A targeted history scan for common credential patterns returned no matching files. Repository visibility was private when checked. No permission to change visibility, deploy or submit was inferred.

### GitHub pickup

The participant authorised the push. The initial fast-forward moved main from 44827ff to 7d21229. Both Git and the GitHub commits API returned the same SHA. A separate HTTPS clone of main passed the ancestry check for a935089, evidence validation, a frozen offline installation using the same computer's package store and all 51 focused tests. The archive coverage figures above reflect the final control schema. An earlier summary used the pre-review branch count, corrected against the captured report.

### Hosted checks

[First hosted run](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/49872225793) on 7d21229 passed frozen installation, code checks, evidence validation, production audit, build and Chromium installation. The E2E step exited 1. The proxy denied both runner and job log downloads. Check annotations contained no failing assertion. Added Playwright's GitHub reporter alongside list output to surface failures directly in the Checks API. Updated checkout, setup-node and pnpm setup after confirming Node 24 runtime declarations. The system Chromium used locally was 156. The Playwright-managed browser download was blocked locally by the network policy.

### Immediate reload regression

[Second hosted run](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/49873097886) reported 34 passes, including every challenge group, and one failed reload check. A failed prediction came back as New. Reproduced on the old production build by holding a competing IndexedDB write open in a second tab and reloading in the same task as a correct repair submission. DEBUG-008 reverted to Exploring. An experimental early-commit implementation passed the simple reload test but failed the contention test three times. Discarded it. The retained fix uses temporary pending records and transactional duplicate detection. New regression coverage includes a slow competing tab, 33 submissions with an existing v1 pass and the replay of an already committed attempt.

The revised production build passed 15/15 focused Chromium checks (five persistence scenarios, each repeated three times). All three fresh focused Vitest runs passed 51/51 each. The full static and Vitest gate passed. Refer to the [Verify runs](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/workflows/ci.yml) by SHA for the hosted result on the final source.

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

# 0.2.0 • runnable source release

## Interview release

Follow the [current checks and phase review](evidence/CURRICULUM_RELEASE.md). Verify runs for pushes and pull requests. Only a push to main can deploy the tested Pages export. The production suite runs in Chromium, Firefox and WebKit on separate runners. The Chromium job also verifies unit tests, dependencies, evidence and the local static build. All three jobs must succeed before deployment. The publish job compares the served revision and the SHA-256 of the live dashboard with the tested artifact. Check [Actions](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/workflows/ci.yml) for release status.

## Earlier releases

**Local correction after 9edb3ac.** The dashboard now opens ten experiments per category. The three original Full-Stack experiments and 47 new exercises bring the total to 112 activities including 12 lessons and 50 repairs. Prior progress remains keyed by ID, so the percentage can fall. The previously pushed release and older ZIP files do not include this correction.

The local catalogue pass separates predictions, design experiments and repair cases. All 50 experiments include a concept explanation and a practical comparison. NEXT-003 now checks product visibility timing. Earlier passes carry forward. Check the theme and a completed activity after a reload on the same origin. See [verification](evidence/VERIFICATION.md).

The initial 0.2.0 milestone added 44 interview-style repairs, bringing that library to ten per lab. Browse, filter and follow progress by category. The original 12 lessons, six repairs and three experiments keep their IDs and saved choices. See [handoff](../HANDOFF.md) and [per-case verification](evidence/CHALLENGE_VERIFICATION.md). Reproduce using Node 24 and pnpm 11.25.0 on a clean source checkout. The earlier 0.1.0 release added the bounded callback editor, live React and Next.js observations, measured typing input, a linked topic map and practice history. It fixed reversed flash-sale policies in the alpha. Repeat EXP-003 if you used that version.

From a clean Git checkout on Linux with Bash, unzip and sha256sum, run `pnpm release:verify`. It creates a uniquely named sibling folder, tests the ZIP, prints its SHA-256 digest and runs the full sequence inside the extracted tree. Provide an installed Playwright browser or set CHROMIUM to a compatible system executable. The script requires a writable parent. Downloaded ZIPs contain source, not Git metadata. For those, follow the manual instructions below.

1. Install via `pnpm install --frozen-lockfile`. Check peers with `pnpm peers check` and advisories with `pnpm audit --audit-level high`.
2. Run `pnpm check`, `pnpm build`, `pnpm exec playwright install --with-deps chromium` and `pnpm e2e`. A compatible system Chromium can be selected via CHROMIUM. Check recorded outcomes in docs/evidence.
3. Run `pnpm start` and navigate to the printed origin. Launch search, raise debounce over 120 ms, choose coalescing and finish. At 12 users expect 12 simulated requests, one query. Verify /orbit shows stock and client total after adding an item.
4. Run `pnpm evidence` and inspect the generated summary. From a reviewed commit, package with `git archive --format=zip --prefix=engineering-playground/ HEAD -o ../engineering-playground.zip`. The archive contains sources and lockfile. Repeat installation after extracting.
5. For the full server experience, run `pnpm start` after the production build. Check headers, streaming, error behaviour and progress on the actual origin. Retain the previous known-good build for rollback.

## GitHub Pages

The participant authorised a public repository and Pages deployment for the graded course. [Open the tutorial](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Tutorial). For a local reproduction, run `pnpm build:pages` followed by `node scripts/check-pages.mjs`. The exported project lives under `.next/pages-project/out`. Its base path comes from GITHUB_REPOSITORY or the original repository name. Set PAGES_URL to the published project root with its trailing slash to run the same smoke test on the hosted site.

On pushes to main, Verify runs the full build, Chromium checks, Pages export and static smoke test before uploading the Pages artifact. Only the deploy job has Pages write and ID-token permissions. Pull requests cannot publish. Check the [workflow](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) for the actual result. Use the normal Next server for live API reads, streaming, custom response headers and regeneration. See KNOWN_ISSUES.md and SECURITY.md.

# Limitations and remaining review

- The [official page](https://www.geeksforgeeks.org/build-with-codex-access-code) specifies one month from the workshop. The workshop date and submission form details are still unconfirmed. Check eligibility, visibility, licenses and reporting before release. The [market scan](PRODUCT_SPEC.md) and reference review use publisher descriptions. Independent educational review remains open.
- These are bounded teaching exercises. Build covers designing configurations and editing short schedules in JS-001. The editor accepts four statement forms and saves only the latest valid draft. Debugging uses selectable implementations. No arbitrary JavaScript/React execution, remote judge or certification. Definitions use structured text. The controlled examples omit browser task-source selection, detailed scheduler behaviour and full distributed transaction semantics.
- Results tagged illustrative or simulated are intentionally simplified. Memo counts in the live example measure commit effects. Strict Mode in development can add invocations. No live infrastructure benchmarking, performance guarantee or production traffic. The live warm preset removes the artificial read delay. It does not establish a production cache hit. Intermediaries can buffer server HTML.
- Progress is local per browser and origin. The latest edited scenario is retained, not a history of every run. Opening or reading alone earns nothing. A pass after playback or a requested hint counts toward completion. Independent results use a per-attempt heuristic. Users can retry after seeing the output. Old flash-sale choices retain numeric behaviour with corrected labels. Anyone who practised on the alpha should repeat that activity. Other tabs pick up theme changes immediately and progress after reload. NEXT-003 now checks a prediction. Earlier passes and settings are retained.
- Automated accessibility checks sample Playwright Chromium, Firefox and WebKit. Screen-reader speech, Safari, touch devices and hosted streaming still require direct testing. No independent penetration testing or external review. Production requires host-level abuse limits.
- The participant authorised publication and GitHub Pages deployment. The Pages edition uses static product responses and a prebuilt catalogue. It does not run live API handlers, custom server headers, streaming or incremental regeneration. These remain available in the standard Next.js build. No competition submission is claimed.
- Recovery of in-flight writes on reload depends on sessionStorage. It is bounded to 128 pending actions and 256 recent receipts. Closing the tab, disabling storage, clearing site data or exceeding these bounds can lose pending changes or affect deduplication. IndexedDB remains the primary store. localStorage carries a validated backup and an offline batch when possible. Multiple tabs editing the fallback concurrently can overwrite one another. Editor drafts require IndexedDB.
- When progress storage takes longer than four seconds to open or disconnects, the workspace warns that drafts are unavailable. Copy any unsaved schedule before reloading to reconnect. New checks can persist through localStorage if it is enabled.
- The development log showed a browser-added class on the HTML element. The layout tolerates root attribute mismatches, including future differences on that element. The exact injector is unknown. The development check covers clean and modified documents. Body and descendant diagnostics remain enabled.
- EXP-004 to EXP-050 model finite two-control scenarios. Their timings and operation counts illustrate assumptions in each exercise. No new live browser instrumentation or real backend workloads were added.

# Participant checklist and judging map

The [organiser's challenge page](https://www.geeksforgeeks.org/build-with-codex-access-code) was checked on 17 December 2026. It gives one month from the participant's workshop day, calls for solo work across eight stages and lists the weights below. It requires a public GitHub repository with history and AGENTS.md, a Codex evidence pack documenting stages and models, and either a live URL or a runnable release. The linked submission form was inaccessible to the research tool. Verify the fields and any additional terms before submission.

| Judging criterion            | Weight | Inspect                                                               |
| ---------------------------- | ------ | --------------------------------------------------------------------- |
| Lifecycle coverage and depth | 30%    | LIFECYCLE_MATRIX.md, SESSION_LOG.jsonl and VERIFICATION.md            |
| Codex capability fit         | 25%    | MODEL_USAGE.md and regressions in tests/app.spec.ts                   |
| Model and effort discipline  | 20%    | MODEL_USAGE.md distinguishes recommendations from observations        |
| Working result and craft     | 15%    | docs/RELEASE.md, tests/catalogue.test.ts and .github/workflows/ci.yml |
| Problem and originality      | 10%    | docs/PRODUCT_SPEC.md, engines/shop.ts and content/missions.ts         |

## Three-minute demo

- 0:00–0:20. Ask how a keystroke can overload a database. Introduce Orbit Shop.
- 0:20–0:50. Predict ADCB on the default event-loop example. Step to the empty stack and inspect the promise queue. Run the original statements in the worker to compare.
- 0:50–1:15. Reproduce stale search results in DEBUG-003. Switch to the latest ID and check both schedules.
- 1:15–2:10. Run EXP-001. Set debounce to 300 ms and coalesce. Compare 60 direct sends to 12 debounced at the same 12 users. Type orbit below. Apply the observed cadence, then jump between React, network and database events.
- 2:10–2:35. Show content/missions.ts, trace contract and the stock conservation test.
- 2:35–3:00. Show real test output, the multi-tab regression and the evidence matrix. Explain how a single decision propagates across layers.

## Before submitting

The participant plans to submit on 21 December 2026. The organiser’s exact deadline still depends on the workshop date.

- [ ] Finish physical-device testing and the [catalogue review](CATALOGUE.md). Confirm keyboard focus, reload behaviour and the visibility of every experiment’s two sections on a phone.
- [ ] Review the [GitHub Pages site](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/) on a physical device. Local progress belongs to the original origin.

- [x] Record development start, baseline, local history, synthetic data, MIT license and author guidance.
- [x] Provide working source, tests, local release instructions and eight-stage evidence.
- [x] Check the public judging criteria, deliverables and deadline rule. Review [peer products](../PRODUCT_SPEC.md) and activity references.
- [x] Verify [GitHub Actions on ace1c05](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/49874429667).
- [x] Verify the [published curriculum at ae15c8a](CURRICULUM_RELEASE.md), including its dashboard digest, dependency notices, mobile and desktop smoke checks and sampled axe scans.
- [ ] Participant confirms workshop date, eligibility of the recorded start, individual status and submission format. Check model settings only if independently available.
- [ ] Review applicable third-party notices, private reporting setup and evidence privacy before publication.
- [x] Participant authorised the public [source repository](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-) and Pages deployment. Private vulnerability reporting is enabled.
- [ ] Verify CI on the final submission commit and record the [workflow](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) and [site](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/) links for the submission.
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

- 2026-12-16T17:49:18.376Z · Ship / R6 — Clean archive 339d3b1 passed frozen install, audit, peers, formatting, type checks, lint, evidence, 44 Vitest cases, production build and 19 Playwright journeys. Only documentation and evidence packaging remains. No external publication.

- 2026-12-16T18:13:08.986Z · Plan / C1 — Participant explicitly authorises expansion and push. Clean base ca3cbd0. Origin main 44827ff.

- 2026-12-16T18:16:26.432Z · Test / C1 — A missing closing brace was corrected after initial type check. 16 then 24 challenge cases passed during expansion. 68 total Vitest tests passed including the original inventory.

- 2026-12-16T18:16:26.596Z · Build / C2 — Read installed Next guides and retained stable IDs

- 2026-12-16T18:22:17.712Z · Test / C2 — All three verbose runs passed 50 repairs and the inventory assertion each. TypeScript and ESLint passed.

- 2026-12-16T18:22:18.000Z · Build / C3 — Starting from three green logic runs

- 2026-12-16T18:25:20.243Z · Review / C3 — 95 Vitest checks and 35 Playwright tests passed including 150 repair runs. Restored matching pnpm store home after a no-TTY install refusal. Inspected screenshots and moved control layout and difficulty into definitions. Repeated the three logic runs after review.

- 2026-12-16T18:25:49.462Z · Document / C4 — Archive created from a935089. GitHub main is an ancestor and the dry run accepted a fast-forward.

- 2026-12-16T18:28:07.565Z · Ship / C4 — Clean archive passed audit, 95 unit and integration tests, build and 35 Playwright tests. Verified 150 distinct case and viewport pairs against logs. GitHub visibility PRIVATE.

- 2026-12-16T18:29:33.493Z · Ship / C4 — Git and GitHub confirmed main 7d21229. A fresh clone passed evidence validation, a frozen install from the shared store and 51 focused checks. Compared branch totals to the clean archive log and corrected the pre-review count.

- 2026-12-16T18:32:36.158Z · Automate / C5 — Run 49872225793 passed through browser installation and failed in E2E. Both log downloads returned Forbidden and the job annotations contained only the exit code and Node 20 action warning. Verified Node 24 action metadata. The local Playwright CDN request was denied, so continued with system Chromium.

- 2026-12-16T18:35:49.931Z · Review / C5 — Hosted annotations in 49873097886 identified one failed E2E check. A wrong prediction showed New instead of Needs practice after immediate reload. All 15 challenge groups passed.

- 2026-12-16T18:39:00.627Z · Test / C5 — Reproduced the lost repair on a935089 with a competing tab. Early commit failed under contention 3/3. A session-scoped recovery list and transactional receipts passed 15/15 focused runs, the 95-test quality gate, build and all three repeated challenge runs.

- 2026-12-17T07:08:17.841Z · Understand / C5 — GitHub push run for ace1c05 completed successfully. Windows checkout uses CRLF and has no pnpm on PATH.

- 2026-12-17T07:15:43.465Z · Build / G2 — Reviewed the challenge page and all 38 distinct destinations. Replaced 11 broad index links with topic references and made each case source mandatory. The participant window is unconfirmed.

- 2026-12-17T07:17:39.069Z · Plan / C5 — Self-review found no dismissal on focus leaving the sidebar. The fixed overlay can cover keyboard targets.

- 2026-12-17T07:22:26.053Z · Test / C5 — A clean index export and mixed CRLF/LF passed. A substantive change correctly failed freshness verification. The participant prompt is unchanged.

- 2026-12-17T07:22:26.095Z · Review / G2 — Resolved all 46 final reference destinations and reviewed 13 peer descriptions. Checked the official public requirements. Peer checks and both audits passed.

- 2026-12-17T07:22:26.145Z · Test / C5 — The new test failed on all three engines before the fix. Build, 95 unit tests and 117 browser tests passed after correction, including 450 repair journeys.

- 2026-12-17T08:28:33.397Z · Understand / E1 — The previous ten per category were debugging cases. Only three EXP activities exist.

- 2026-12-17T08:31:00.424Z · Test / E1 — Clean Chromium passed. Injecting the extra hydrated class before React reproduced the warning. With root-only tolerance both passed, including interactive replay.

- 2026-12-17T08:45:45.959Z · Review / E1 — Development Chromium passed the clean and injected class checks with root-only tolerance. The exact injector remains unknown. AGENTS.md retained the same hash.

- 2026-12-17T08:45:46.001Z · Test / E2 — All 309 new option combinations exercised. Fixed the reversed subtotal policy and test selectors. Build, 143 Vitest and 135 browser tests passed locally across three engines. GitHub Verify succeeded on the preceding 9edb3ac.

- 2026-12-17T08:56:46.575Z · Understand / P1 — The current catalogue reports 112 activities. The dashboard focuses main on initial mount and theme state starts in memory.

- 2026-12-17T12:19:19.384Z · Test / P1 — Reproduced the dashboard outline, theme reset and missing fallback progress. Fixed category search losing input. All 148 unit and 159 browser tests passed locally. Verified 12 lessons, 50 guided experiments and 50 challenges.

- 2026-12-17T12:27:05.809Z · Understand / P2 — Current experiments use a two-level heuristic and GitHub CI builds the dynamic app without publishing a site.

- 2026-12-17T12:41:07.286Z · Test / P2 — Implemented 15 beginner, 21 intermediate and 14 advanced experiments with help for 114 controls. Fixed the sidebar accessibility issue. Both builds, 150 unit tests, 168 browser tests, hydration checks and a Pages smoke test passed. The participant authorised public visibility and Pages. GitHub confirmed settings.

- 2026-12-17T17:48:00.411Z · start / I1 — Audited 112 activities and 48 URLs, reviewed research and confirmed scope

- 2026-12-17T17:55:13.391Z · Review / I1 — 224 explicit reading assignments across 114 reachable articles. Source tests and catalogue regressions passed. Restarted the project dev server after a Turbopack manifest write error and verified both hydration cases.

- 2026-12-17T17:55:13.433Z · Build / I2 — Authored and mapped content

- 2026-12-17T22:44:17.839Z · start / I1 — Clean work branch at ccbc43b

- 2026-12-18T03:48:23.480Z · Review / I3 — Recovered the clean checkpoint plus uncommitted work. The first local pass recorded 270 unit tests, 61 production Chromium tests, and a successful Pages smoke check.

- 2026-12-18T08:51:09.595Z · Plan / I4 — Seven commits after ccbc43b. The repository contains 268 topic questions and 61 module tasks. Six additional scenario files await registration.

- 2026-12-18T08:54:11.211Z · Build / I5 — Six batches with 61 cases, 122 outcomes and 61 repairs passed 72 focused tests with the 268 topic notes

- 2026-12-18T09:03:50.685Z · Test / I6 — All seven development track paths passed including an isolated Next.js rerun. Both builds and the Pages smoke passed. Reproduced and repaired lost search focus and hidden same-URL prerequisites at 375 pixels.

- 2026-12-18T09:08:26.762Z · Review / I7 — 344 Vitest checks passed and the original GitHub formatting failure is resolved. Release requested after local testing.

- 2026-12-18T09:13:44.453Z · Test / I8 — Production and Pages builds passed. Pages smoke passed on an unchanged rerun. Tested the workflow checks against matching and mismatched revisions and content.

- 2026-12-18T09:33:00.598Z · Test / I9 — All 74 unique Chromium test titles passed across two runs, including every mobile replay. No missing titles. The 50-test serial run took 11.3 minutes. Peer checks and both high-severity audits passed.

- 2026-12-18T09:33:59.389Z · Document / I10 — Seven widths passed for lesson, experiment, debugging and interview. No reported axe violations on the sampled panels. The local release review includes the 74 test outcomes.

- 2026-12-18T09:40:50.916Z · Ship / I11 — Verify run 50267680671 passed on all three engines, including one Chromium retry. GitHub Pages returned the expected revision and dashboard checksum at 09:39:46 UTC.

- 2026-12-18T09:45:46.545Z · Test / I12 — The revised practice and topic tests passed first try across all seven tracks in 3.2 minutes. All 344 unit tests, types, formatting and lint passed again. No application code changed after the three-engine run.

- 2026-12-21T08:07:28.367Z · validation / FINAL-START — Started with clean main at ae15c8a

- 2026-12-21T08:24:33.207Z · Test / FINAL-RESULT — Fixed queued database opens, connection release and the WebKit map locator. All 344 unit and 228 production browser tests passed on the final runs. Both builds, local static smoke, clean archive build and hosted ae15c8a checks passed.
