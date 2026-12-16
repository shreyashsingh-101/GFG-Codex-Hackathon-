# 0.1.0-alpha.1 • local runnable release

First Orbit Shop workspace, 12 foundations, six debugging checks and three cross-layer designs. Reproduce using Node 24 and pnpm 11.25.0 on a clean source checkout. The initial release candidate code checkpoint is 0c85296. Documentation and evidence follow it.

1. Install via `pnpm install --frozen-lockfile`. Check peers with `pnpm peers check` and advisories with `pnpm audit --audit-level high`.
2. Run `pnpm check`, `pnpm build`, `pnpm exec playwright install --with-deps chromium` and `pnpm e2e`. A compatible system Chromium can be selected via CHROMIUM. Check recorded outcomes in docs/evidence.
3. Run `pnpm start` and navigate to the printed origin. Launch search, raise debounce over 120 ms, choose coalescing and finish. At 12 users expect 12 simulated requests, one query. Verify /orbit shows stock and client total after adding an item.
4. Run `pnpm evidence` and inspect the generated summary. From a reviewed commit, package with `git archive --format=zip --prefix=engineering-playground/ HEAD -o ../engineering-playground.zip`. The archive contains sources and lockfile. Repeat installation after extracting.
5. Public deployment is pending authorisation. For an approved Next host, use Node 24, the frozen install and production build above with normal Next server support. Do not use a static export. Verify headers, streaming, error behaviour and progress on the actual origin. Retain the previous known-good build for rollback.

See KNOWN_ISSUES.md and SECURITY.md before publication. No public URL claimed.
