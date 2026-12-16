# Resume Engineering Playground

**Start here on a different computer.** The project runs without keys or a hosted database. The working release is 0.2.0. The tested application checkpoint is `a935089`. Later documentation commits include this handoff. Preserve those commits.

## Get running

The repository is private. Authenticate Git with a GitHub account that has repository access. Install Git and Node 24. The tested toolchain used Node 24.22.3 and pnpm 11.25.0. Install the pinned pnpm version if necessary.

```sh
npm install -g pnpm@11.25.0
git clone https://github.com/shreyashsingh-101/GFG-Codex-Hackathon-.git
cd GFG-Codex-Hackathon-
git log -4 --oneline
git merge-base --is-ancestor a935089 HEAD
pnpm install --frozen-lockfile
pnpm dev
```

Open [the challenge library](http://localhost:3000/#Debugging) on the default development port. Select Full-Stack, open **The double checkout**, step through a duplicate request and check the starter. Choose the atomic buyer and operation policy, check again, reload, then reset. A pass persists. Reset restores the controls. Previous browser history and saved answers live in IndexedDB on the original device and origin. Git carries the source and evidence only.

For an existing checkout, inspect `git status` first. Preserve changes before fetching and fast-forwarding the branch. Use a fresh clone if histories have diverged. Do not copy node_modules or .next between machines. A mismatched pnpm store path can trigger a noninteractive reinstall failure.

## Done

- 12 foundations, 50 debugging cases and 3 cross-layer experiments. Each of the five categories has ten repairs. The six original IDs still work. All scenarios use synthetic data.
- Search, difficulty, per-category progress and direct links work from Debug challenges. The knowledge map and progress dashboard use the same catalogue.
- See the [case-by-case checks](docs/evidence/CHALLENGE_VERIFICATION.md), [review](docs/evidence/VERIFICATION.md) and [source guide](docs/AUTHORING.md). Original cases are practical interview exercises inspired by engineering failure patterns. No claim of company interviews or customer incidents.

## Verify before changing code

Stop the development server. Use a free port 3100. Install Chromium with the command below or set CHROMIUM to an installed executable. Browser installation may need network access and system packages.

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

## Remaining work, in order

1. Confirm the official competition window against the recorded development start and current participation rules. Review the remote Actions run for the commit. Public access requires a separate visibility decision. Record accessible evidence links.
2. With web access, check each external reference and the provisional competitor analysis. Record primary sources and access dates. Review third-party notices and the reporting channel.
3. With more browsers or devices, retest the category filters, radio choices and stored progress in Firefox, WebKit and a screen reader. Ask an independent reviewer to assess the cases and explanations.
4. Hosting and submission need separate participant decisions. Before any deployment check resource limits, headers, streamed responses and the live demo. Keep hosted results separate from local evidence.

Read [AGENTS.md](AGENTS.md), [state](docs/PROJECT_STATE.md), [backlog](docs/BACKLOG.md), [architecture](docs/ARCHITECTURE.md) and [limitations](docs/KNOWN_ISSUES.md) before resuming development. Continue the [session log](docs/evidence/README.md) with a new session ID. No automated continuation is configured.
