# Register an activity

See JS-001 in content/index.ts and its matching tests/core.test.ts. Use define with the next stable ID, a title, registered adapter key, prerequisite IDs, concept explanation, ordered controls (range or choice), measurable objective, escalating hints, explanation and HTTPS documentation. Never reuse an ID or change control order without migrating stored values. Reuse an adapter with the same inputs and objective. For new behaviour, supply a pure Adapter in engines that returns bounded ordered trace rows, final metrics and an expected prediction or behavioural pass flag. Register it beside loop. Test defaults, limits and an alternate outcome. Check keyboard access, replay and reset before shipping.

## Worked registration

Compare NEXT-003 in content/foundations.ts and EXP-002 in content/missions.ts. Both reuse shop.catalogue. NEXT-003 introduces delivery and EXP-002 reframes it as a design constraint. The seven controls have the same order (network, products, stock, render location, parallel reads, progressive delivery, warm cache). The default blocking server model fails early visibility. The EXP-002 test uses [100, 200, 300, 1, 1, 0, 0]. A client shell appears at 100 ms and parallel reads finish at 500 ms, beating the 700 ms serial baseline. The corresponding scheduling logic and trace lanes require no second component.

To add ordinary content after the scope gate opens, append a define call to the relevant array using a compatible adapter. Add its independent expected outcome to tests/catalogue.test.ts as part of the reviewed inventory change. Add targeted tests for newly introduced semantics. Use pnpm check, pnpm build and pnpm e2e. Never edit the release-count expectations to hide an unexpected removal.

## Contract checks

When introducing a new adapter, register the implementation and its positional upper bounds in content/index.ts. These limits protect the replay budget independently of the labels. Test select values by looking up their visible text, especially for binary choices. Preserve the numeric semantics of saved controls. The sale policy example uses a nonzero default for the unsafe mode. For multi-condition tasks pass named assertions to assess in engines/core.ts. Test failed conditions individually as well as alternative valid designs.
