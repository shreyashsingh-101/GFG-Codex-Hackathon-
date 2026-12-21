# Resume Engineering Playground

**21 December 2026 · local release check.** The [published site](docs/evidence/CURRICULUM_RELEASE.md) was verified at `ae15c8a`. The local revision also recovers from a stalled database open or a storage disconnect. If the workspace warns about draft storage, copy any unsaved schedule, close tabs blocking the database and reload. See [verification](docs/evidence/VERIFICATION.md) for test results. A new push triggers deployment and requires fresh approval.

**18 December 2026 · interview curriculum.** Read the [release review](docs/evidence/CURRICULUM_RELEASE.md) for local checkpoints, tests and open work. The participant authorised a tested push to main and GitHub Pages deployment. Check [Verify](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/workflows/ci.yml) for the current result. Keep the hackathon submission separate.

Run `pnpm dev`, open the [dashboard](http://localhost:3000/) and choose **Explore the curriculum**. Open **Coding & DSA**, choose **Time complexity**, change the courier count under **Experiment**, then try **Debugging**. Under **Senior briefs**, search for **Top-K products**. Tick a criterion, reload and check **Progress**. Reviews persist separately from graded passes. For all tracks see the [syllabus](docs/evidence/SYLLABUS.md), [topic reading list](docs/evidence/TOPICS.md) and [interview review](docs/evidence/INTERVIEWS.md).

**Start here on a different computer.** The project runs without keys or a hosted database. The working release is 0.2.0. The first verified challenge archive is `a935089`. The graded course and Pages support landed in `5d8f0bd`. Try the [tutorial](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Tutorial) or [browse all experiments](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Experiments).

## Get running

The participant approved publication of this repository and deployment to GitHub Pages. Install Git and Node 24. The tested toolchain used Node 24.22.3 and pnpm 11.25.0. Install the pinned pnpm version if necessary.

```sh
npm install -g pnpm@11.25.0
git clone https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-.git
cd GFG-Codex-Hackathon-
git log -4 --oneline
git merge-base --is-ancestor 5d8f0bd HEAD
pnpm install --frozen-lockfile
pnpm dev
```

Open [Experiments](http://localhost:3000/#Experiments) on the default development port. Select JavaScript, open **Two baskets, two closures**, set Adds to A to 5 and Adds to B to 2, then check the design. Reload and reset. The pass persists and reset restores the controls. The [challenge library](http://localhost:3000/#Debugging) has separate exercises. Switch themes and reload the dashboard. Verify the theme, progress and settings persist on that browser and the green outline stays off the page. Tab should still highlight controls. Valid drafts stay in IndexedDB. Theme and progress also use localStorage. A phone, localhost and a hosted site each have separate storage. Git carries the source and evidence only.

For an existing checkout, inspect `git status` first. Preserve changes before fetching and fast-forwarding the branch. Use a fresh clone if histories have diverged. Do not copy node_modules or .next between machines. A mismatched pnpm store path can trigger a noninteractive reinstall failure.

Windows was also tested with Node 24.14.1 and pnpm 11.25.0. PowerShell can use `pnpm.cmd` if script execution is restricted. Text files use LF on all platforms. If an older Windows checkout still has CRLF, review local edits first and run `pnpm format` to normalise formatted files. The evidence checker accepts either line ending.

## Done

- P2 introduced a guided practice round, a 50-step path and five 10-step topic paths. Each experiment has a level, a written design check and descriptions for every control. Completing a step preserves progress across both paths.
- Run `pnpm build:pages` and `node scripts/check-pages.mjs` to test the static edition. Set PAGES_URL to the deployed project URL to check that origin. The standard Next build retains live server examples. See [release instructions](docs/RELEASE.md).
- 12 foundations, 50 debugging cases and 50 experiments. Each of the five categories has ten experiments and ten repairs. Original IDs and settings are preserved. All scenarios use synthetic data.
- The three libraries and the knowledge map group activities by topic. Lessons have a prediction check, experiments have Theory, Practical and a design check, and challenges require a repair. The first four topics have three lessons each. Full-Stack has experiments and challenges. NEXT-003 asks for product visibility time. Saved settings and earlier passes continue to work.
- See the [case-by-case checks](docs/evidence/CHALLENGE_VERIFICATION.md), [review](docs/evidence/VERIFICATION.md) and [source guide](docs/AUTHORING.md). Original cases are practical interview exercises inspired by engineering failure patterns. No claim of company interviews or customer incidents.

## Verify before changing code

With the development server running and Playwright Chromium installed, run `node scripts/check-hydration.mjs` in a second terminal. It checks the normal document and one with a browser-added HTML class, including reloading with a saved dark theme. Set PORT if using a different development port.

Use a free port 3100 for the production suite. Install Chromium with the command below or set CHROMIUM to an installed executable. Browser installation may need network access and system packages.

```sh
pnpm check
pnpm evidence --check
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm e2e
```

For a focused repeat run, execute the following after building. The browser suite starts its own production server.

```sh
pnpm exec vitest run tests/challenges.test.ts --reporter=verbose
pnpm exec playwright test tests/challenge-matrix.spec.ts --reporter=list
```

For a complete archive check from a clean Git tree on Linux, run `pnpm release:verify`. See [release notes](docs/RELEASE.md) for system tools and manual steps.

For the Windows cross-browser suite, use Playwright-managed browsers with the CHROMIUM override unset. Build first, then run

```sh
pnpm exec playwright install chromium firefox webkit
pnpm e2e --browser=all --workers=3 --reporter=list
```

## Remaining work

The participant is testing on physical devices and targeting 21 December 2026 for submission. Complete the [educational review sheet](docs/evidence/CATALOGUE.md) before release. Future pushes require participant approval. Pushing to main triggers verified Pages deployment.

1. Confirm the workshop date against the recorded start and check the submission form. The [organiser](https://www.geeksforgeeks.org/build-with-codex-access-code) measures one month from workshop day. See the [checklist](docs/evidence/SUBMISSION.md).
2. Check [GitHub Actions](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions) on the final SHA. Verify the site and its dependency notices. Private vulnerability reporting is enabled.
3. Check the [screen-reader walkthrough](docs/evidence/VERIFICATION.md#screen-reader-walkthrough) on an installed reader, then test touch and Safari on devices. Obtain independent educational feedback on the cases and explanations.
4. Confirm the participant's final demo and submission. Server streaming and regeneration require the full Next server. Submission remains a participant decision.

Read [AGENTS.md](AGENTS.md), [state](docs/PROJECT_STATE.md), [backlog](docs/BACKLOG.md), [architecture](docs/ARCHITECTURE.md) and [limitations](docs/KNOWN_ISSUES.md) before resuming development. Continue the [session log](docs/evidence/README.md) with a new session ID. No automated continuation is configured.
