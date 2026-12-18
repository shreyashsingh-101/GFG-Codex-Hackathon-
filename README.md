# Engineering Playground

**Don't just learn the code. Understand the system.**

Why would changing a React handler reduce database load? Follow a search in a synthetic shop, compare the same workload with different policies and test a fix. Twelve foundations, 50 experiments and 50 debugging challenges share a prerequisite map, step-through traces and local checks.

[Open Engineering Playground](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/) · [Try the tutorial](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Tutorial) · [Start the course](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Course/EXP-004)

![Orbit Shop course dashboard](docs/evidence/curriculum-home.png)

## Interview curriculum

Choose [Curriculum](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Curriculum) for a path from fundamentals to senior practice in JavaScript, React, Next.js, Full-Stack, System Design, Coding & DSA or CS Foundations. Each of the 61 study modules has topic lessons, a comparison, a debugging decision and an independent exercise. These checks provide feedback without changing your score. The [syllabus](docs/evidence/SYLLABUS.md) maps 268 topic entries to their modules.

The [21 senior briefs](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Interviews) are original Orbit Shop problems. Work independently in your own editor and use the rubric to review your work. The browser saves reviews separately from the 112 graded activities. See the [release review](docs/evidence/CURRICULUM_RELEASE.md) for checks and limitations.

## How to learn

1. Try the two baskets in the [tutorial](https://shreyashsingh-101.github.io/GFG-Codex-Hackathon-/#Tutorial). Change one dropdown, watch the count and try **Check design**. The practice round leaves your progress untouched.
2. Open **Experiments**. The full path has 15 Beginner, 21 Intermediate and 14 Advanced experiments. Each of the five topic paths has ten steps. Start with the first unfinished step or jump to any activity.
3. Read **Theory**, follow the **Practical** comparison and inspect **What to check**. Each slider and menu has its own explanation. Change one input at a time. Use **Step** for a single event or **Finish** to inspect the totals. Drag the trace slider to revisit an event.
4. Use **Check design** to see each condition. Try another configuration or use a hint. **Reset** restores the starting controls and retains a pass. Use **Next experiment** to stay on the selected path. **Progress** shows recent attempts and **Knowledge map** links to the related concepts.

GitHub Pages runs all 112 activities, the browser worker and the tutorial. Search fetches prebuilt product results there. Use the full Next.js server below for live API reads, streaming and incremental regeneration.

[Continue on another machine](HANDOFF.md) · [50-case verification matrix](docs/evidence/CHALLENGE_VERIFICATION.md)

## Run version 0.2.0 locally

Use Node 24 and pnpm 11.25.0 (install with npm install -g pnpm@11.25.0 if needed). From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Next. No account, secrets, paid service or database required. For production use `pnpm build` then `pnpm start`. See [release notes](docs/RELEASE.md).

Each topic on the dashboard has separate progress links. [Lessons](docs/evidence/catalogue-lessons.png) introduce a concept and ask for a prediction. Experiments pair **Theory** with a **Practical** comparison and a design target. Debug challenges ask you to reproduce and repair an incident. The first four topics have three lessons each. Full-Stack applies those ideas in experiments and challenges.

Choose **Experiments** in the sidebar or **All 50 experiments** on the dashboard. Each lab has ten. For example, open [React experiments](http://localhost:3000/#Experiments/React) and select **Show the correct subtotal immediately**. Compare commits and stale frames when deriving the total during render with three edits per group. Press **Check design**, then **Finish** to see the totals. [Browse the library screenshot](docs/evidence/course-library.png) or [view the experiment](docs/evidence/course-controls.png).

1. Start JavaScript → Event loop. Predict console order before stepping. In the editor, schedule four logs to produce DABC using all three scheduling categories.
2. Open Debug challenges. Each of JavaScript, React, Next.js, System Design and Full-Stack has ten cases. Try Full-Stack → The search race condition. Inspect both arrivals, repair and check.
3. Launch the featured experiment. Change debounce to 300 ms, coalesce duplicate reads and compare with direct requests. Try “orbit” below the simulation one letter at a time for real fetch calls. Apply your measured typing interval and inspect one keystroke across layers.
4. Change server versus client reads, parallelism and progressive delivery in the catalogue experiment. Open the live example and compare its measured read times with the model.

[Challenge library](docs/evidence/cases.png) · [Double checkout trace](docs/evidence/repair.png) · [Search lab screenshot](docs/evidence/search.png) · [Knowledge map screenshot](docs/evidence/map.png)

Switch themes using the button at the top right. Your preference, completed checks, attempt counts and settings stay in the current browser on the same site. A phone, a different port or a hosted URL has separate storage. [See a mobile experiment in dark mode](docs/evidence/course-phone.png).

## Engineering

Next.js App Router, React, strict TypeScript, Tailwind, Lucide, Zod, IndexedDB. Content registers against pure bounded adapters. The browser replays virtual events. Live route observations stay separate. See [architecture](docs/ARCHITECTURE.md), [authoring](docs/AUTHORING.md) and [security](SECURITY.md).

```sh
pnpm check
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm e2e
pnpm evidence
```

The browser suite starts its own production server on port 3100. With a compatible installed Chromium, skip browser installation and use `CHROMIUM=/usr/bin/chromium pnpm e2e`. Run `pnpm format` before committing. From a clean Git checkout, use `pnpm release:verify` to generate a ZIP and exercise it in a fresh directory. [Limitations](docs/KNOWN_ISSUES.md) include controlled presets and simplified resource models. [Evidence](docs/evidence/README.md) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Dependency inventory](docs/THIRD_PARTY.md).
