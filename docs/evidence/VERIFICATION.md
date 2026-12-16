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
