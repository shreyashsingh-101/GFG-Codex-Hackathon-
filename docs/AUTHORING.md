# Register an activity

## Add curriculum material

Keep the [syllabus](evidence/SYLLABUS.md) and [topic inventory](evidence/TOPICS.md) aligned with content/curriculum.ts. Check one progression per track and require earlier modules only. Give every study topic a short mechanism, an original Orbit decision, two plausible choices, feedback and a reviewed primary article. The topic helper accepts additional related readings. Each study module needs an independent exercise and check in content/checks plus a comparison and repair in content/cases. Use JavaScript for algorithm work and synthetic data throughout.

Keep senior briefs separate. Supply the task, constraints, unambiguous example, expected behaviour, review criteria and readings. Leave out scaffolding, hints and solutions. Preserve existing IDs, settings and stored rubric labels. Check keyboard and small-screen behaviour through the dashboard and the local Pages export. The instructions below refer to the graded catalogue.

## Graded activities

See JS-001 in content/index.ts and its matching tests/core.test.ts. Use define with the next stable ID, a title, registered adapter key, prerequisite IDs, concept explanation, ordered controls (range or choice), measurable objective, escalating hints and explanation. Never reuse an ID or change control order without migrating stored values. Reuse an adapter with the same inputs and objective. For new behaviour, supply a pure Adapter in engines that returns bounded ordered trace rows, final metrics and an expected prediction or behavioural pass flag. Register it beside loop. Test defaults, limits and an alternate outcome. Check keyboard access, replay and reset before shipping.

For each Orbit activity, add its ID to the readings in [sources.ts](../content/sources.ts). Choose a primary reference for the mechanism and a distinct article for further reading. Verify each article title, publisher and direct HTTPS link. Record the review in [SOURCES.md](evidence/SOURCES.md). Mark any separately adapted material with the adapted role and identify its actual source.

## Worked registration

Compare NEXT-003 in content/foundations.ts and EXP-002 in content/missions.ts. Both use the same waterfall model. NEXT-003 asks the learner to predict when products first appear via shop.productsPrediction. With the default settings the answer is 950 ms. Changing only delivery to Progressive gives 450 ms. EXP-002 uses shop.catalogue to check a design constraint. The seven controls have the same order (network, products, stock, render location, parallel reads, progressive delivery, warm cache). The default blocking server model fails early visibility. The EXP-002 test uses [100, 200, 300, 1, 1, 0, 0]. A client shell appears at 100 ms and parallel reads finish at 500 ms, beating the 700 ms serial baseline. The corresponding scheduling logic and trace lanes require no second component.

To add ordinary content after the scope gate opens, append a define call to the relevant array using a compatible adapter. Add its independent expected outcome to tests/catalogue.test.ts as part of the reviewed inventory change. Add targeted tests for newly introduced semantics. Use pnpm check, pnpm build and pnpm e2e. Never edit the release-count expectations to hide an unexpected removal.

## Contract checks

When introducing a new adapter, register the implementation and its positional upper bounds in content/index.ts. These limits protect the replay budget independently of the labels. Test select values by looking up their visible text, especially for binary choices. Preserve the numeric semantics of saved controls. The sale policy example uses a nonzero default for the unsafe mode. For multi-condition tasks pass named assertions to assess in engines/core.ts. Test failed conditions individually as well as alternative valid designs.

## Add a two-control experiment

Start with EXP-004 in [javascript.ts](../content/experiments/javascript.ts) and the shared [factory](../content/experiments/define.ts). After a scope review, choose a stable number, category and prerequisite, then describe the workload and the assumption that matters to the learner. Select readings for the experiment independently of its prerequisite.

1. Define the pure calculation in [experiments.ts](../engines/experiments.ts). Reuse a compatible adapter with fixed workload parameters, or use an illustrative sequence for ordered steps. Never mark a computed result as a browser observation.
2. Define two finite option lists. Numbers supply numeric parameters and strings supply zero-based indices. The first pair is the starter. Preserve positions after release because they are saved locally.
3. Supply a nonempty list of numeric metric targets. Require a result that fails at the starter and succeeds for a reachable design. Check that reducing the workload or dropping requests cannot produce an unintended pass.
4. Add a guide under the same ID in [content/guides](../content/guides/index.ts). Supply a concise concept, a mechanism, a practical comparison with valid settings, and a plain-language check explaining every passing condition. Add an explanation keyed to each exact control label, including its units or choices and the observable effect. Assign a contiguous topic order. Use Beginner for direct cause and effect, Intermediate for combining decisions and Advanced for edge cases or competing constraints. Keep every prerequisite earlier in the course or link a foundation. Preserve saved control indices independently of teaching order. Separate the comparison from the design target. Verify the predicted effect against the model. Catalogue validation requires guides for experiments only.
5. Calculate a solution independently in [experiment-answers.ts](../tests/experiment-answers.ts). Include a before and after value. Exercise every combination in the unit suite and check the library, keyboard controls, reset and progress in the browser. Update the inventory and handoff for the approved change.

## Add a repair case

See DEBUG-008 in [javascript.ts](../content/challenges/javascript.ts). It covers a free quote, missing quote and positive charge. Its independent answer selector lives in [solutions.ts](../tests/solutions.ts).

1. Append a typed call to the relevant array in content/challenges. Supply the next unique number, difficulty, title, prerequisite, incident and objective. Include units, timing ties and initial state when they affect the outcome.
2. Provide at least three named examples with small JSON inputs and independently calculated expected values. Use scalar or ordered array results. Comparison uses JSON representation, so avoid object-order dependence, undefined, cycles and non-finite values.
3. Give three labelled pure functions with bounded work. Index zero must reproduce the defect. Add two progressive hints, a mechanism-focused explanation and a relevant primary source. Never reorder previously released variants.
4. Record accepted indices in tests/solutions.ts, update the explicit count assertions in both challenge suites for an authorised inventory change and rerun the commands in HANDOFF.md. Confirm the wrong policy fails on a meaningful edge case. Inspect reset, the trace and progress at all three widths. Update the release matrix.

Examples DEBUG-049 and DEBUG-050 use this same path for partial updates and terminal order states. They require no custom route or rendering branch.
