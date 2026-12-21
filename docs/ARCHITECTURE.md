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
