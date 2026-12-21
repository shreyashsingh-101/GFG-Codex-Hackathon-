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
