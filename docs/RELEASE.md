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
