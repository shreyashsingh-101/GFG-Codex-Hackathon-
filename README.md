# Engineering Playground

**Don't just learn the code. Understand the system.**

Why would changing a React handler reduce database load? Follow a search in a synthetic shop, compare the same workload with different policies and test a fix. Twelve foundations, six debugging scenarios and three full-stack design exercises share a prerequisite map, step-through traces and local checks.

![Workspace with the search experiment and progress panel](docs/evidence/home.png)

## Run the local alpha

Use Node 24 and pnpm 11.25.0 (install with npm install -g pnpm@11.25.0 if needed). From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Next. No account, secrets, paid service or database required. For production use `pnpm build` then `pnpm start`. See [release notes](docs/RELEASE.md).

1. Start JavaScript → Event loop. Change the labels and predict console order before stepping.
2. Open Debug challenges → The search race condition. Inspect both arrivals, repair and check.
3. Launch the featured experiment. Change debounce to 300 ms, coalesce duplicate reads and compare with direct requests. Try “orbit” below the simulation for real fetch calls.

## Engineering

Next.js App Router, React, strict TypeScript, Tailwind, Lucide, Zod, IndexedDB. Content registers against pure bounded adapters. The browser replays virtual events. Live route observations stay separate. See [architecture](docs/ARCHITECTURE.md), [authoring](docs/AUTHORING.md) and [security](SECURITY.md).

```sh
pnpm check
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm e2e
pnpm evidence
```

The browser suite starts its own production server on port 3100. With a compatible installed Chromium, skip browser installation and use `CHROMIUM=/usr/bin/chromium pnpm e2e`. Run `pnpm format` before committing. [Limitations](docs/KNOWN_ISSUES.md) include controlled presets and simplified resource models. [Evidence](docs/evidence/README.md) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE).
