# Resume Engineering Playground

**Start here on a different computer.** The project runs without keys or a hosted database. The working release is 0.2.0. The first verified challenge archive is `a935089`. The current local app is `34a561c`. It includes the 50-experiment correction at `517f2f2`, new guides, grouped libraries and local storage recovery. A clone of the previous commit `9edb3ac` will only show three experiments. Use the updated local checkout or its source archive.

## Get running

While testing is in progress, use the existing checkout. The clone instructions apply after the local changes are pushed. If the ancestry check fails, the checkout lacks the current revision. The repository was private when last verified. Authenticate Git with a GitHub account that has repository access. Install Git and Node 24. The tested toolchain used Node 24.22.3 and pnpm 11.25.0. Install the pinned pnpm version if necessary.

```sh
npm install -g pnpm@11.25.0
git clone https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-.git
cd GFG-Codex-Hackathon-
git log -4 --oneline
git merge-base --is-ancestor 34a561c HEAD
pnpm install --frozen-lockfile
pnpm dev
```

Open [Experiments](http://localhost:3000/#Experiments) on the default development port. Select JavaScript, open **Two baskets, two closures**, set Adds to A to 5 and Adds to B to 2, then check the design. Reload and reset. The pass persists and reset restores the controls. The [challenge library](http://localhost:3000/#Debugging) has separate exercises. Switch themes and reload the dashboard. Verify the theme, progress and settings persist on that browser and the green outline stays off the page. Tab should still highlight controls. Valid drafts stay in IndexedDB. Theme and progress also use localStorage. A phone, localhost and a hosted site each have separate storage. Git carries the source and evidence only.

For an existing checkout, inspect `git status` first. Preserve changes before fetching and fast-forwarding the branch. Use a fresh clone if histories have diverged. Do not copy node_modules or .next between machines. A mismatched pnpm store path can trigger a noninteractive reinstall failure.

Windows was also tested with Node 24.14.1 and pnpm 11.25.0. PowerShell can use `pnpm.cmd` if script execution is restricted. Text files use LF on all platforms. If an older Windows checkout still has CRLF, review local edits first and run `pnpm format` to normalise formatted files. The evidence checker accepts either line ending.

## Done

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

The participant is testing on physical devices and targeting 21 December 2026 for submission. Complete the [educational review sheet](docs/evidence/CATALOGUE.md) before release. Keep changes local until the participant authorises a push after testing. The participant is handling deployment separately.

1. Confirm the workshop date against the recorded start and check the submission form. The [organiser](https://www.geeksforgeeks.org/build-with-codex-access-code) measures one month from workshop day. See the [checklist](docs/evidence/SUBMISSION.md).
2. Review third-party notices, evidence privacy and private reporting before publication. [GitHub Verify](https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-/actions/runs/50010615940) passed for 9edb3ac. Newer commits are local. A later push and any visibility change require explicit permission.
3. Check the [screen-reader walkthrough](docs/evidence/VERIFICATION.md#screen-reader-walkthrough) on an installed reader, then test touch and Safari on devices. Obtain independent educational feedback on the cases and explanations.
4. Hosting and submission need separate participant decisions. Before any deployment check resource limits, headers, streamed responses and the live demo. Keep hosted results separate from local evidence.

Read [AGENTS.md](AGENTS.md), [state](docs/PROJECT_STATE.md), [backlog](docs/BACKLOG.md), [architecture](docs/ARCHITECTURE.md) and [limitations](docs/KNOWN_ISSUES.md) before resuming development. Continue the [session log](docs/evidence/README.md) with a new session ID. No automated continuation is configured.
