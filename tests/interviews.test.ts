import { expect, it } from "vitest";
import { interviews } from "../content/interviews";

const inventory = [
  ["javascript", "Concurrency limiter", 40, "JavaScript"],
  ["javascript", "Cancellable request manager", 45, "JavaScript"],
  ["javascript", "LRU cache", 40, "JavaScript"],
  ["react", "Accessible autocomplete", 50, "JavaScript"],
  ["react", "Virtualised product grid", 55, "JavaScript"],
  ["react", "Optimistic shopping cart", 50, "JavaScript"],
  ["nextjs", "URL-driven catalogue", 50, "JavaScript"],
  ["nextjs", "Protected order updates", 50, "JavaScript"],
  ["nextjs", "Cache invalidation strategy", 45, "System design"],
  ["full-stack", "Inventory API", 55, "JavaScript"],
  ["full-stack", "Idempotent checkout", 60, "JavaScript"],
  ["full-stack", "Real-time order tracking", 55, "JavaScript"],
  ["system-design", "Product search architecture", 55, "System design"],
  ["system-design", "Flash-sale infrastructure", 60, "System design"],
  ["system-design", "Distributed order processing", 60, "System design"],
  ["dsa", "Rolling-window maximum", 35, "JavaScript"],
  ["dsa", "Top-K products", 40, "JavaScript"],
  ["dsa", "Delivery dependency graph", 45, "JavaScript"],
  ["cs", "SQL sales analytics", 45, "SQL"],
  ["cs", "Transaction isolation failures", 45, "SQL"],
  ["cs", "Concurrent reservation deadlock", 45, "SQL"],
] as const;

// An observable example outcome and a distinct review concern per brief.
const coverage = [
  ["C starts at 10 ms", "active count"],
  ["A1 reports cancellation", "ignored abort"],
  ["C now misses", "eviction"],
  ["H2 selected", "accessible name"],
  ["9 through 28", "keyboard focus"],
  ["2,250 cents", "duplicate replies"],
  ["Back restores both brands", "hydration"],
  ["version 8", "competing edits"],
  ["12:00:30", "30-second target"],
  ["2 at version 2", "stale version"],
  ["same paid order", "one charge"],
  ["show 31", "history"],
  ["within 60 seconds", "wrong-market"],
  ["one order may be fulfilled", "overselling"],
  ["one parcel only", "duplicate delivery"],
  ["k = 7", "peak memory"],
  ["A1 and A2", "cutoff"],
  ["cycle report", "closing pair"],
  ["[0, 0, 50, -50]", "midnight UTC"],
  ["never commit both", "isolation-level"],
  ["A = 0 and B = 0", "abort"],
];

it("preserves the independently reviewed interview inventory in curriculum order", () => {
  expect(
    interviews.map((i) => [i.track, i.title, i.minutes, i.format]),
  ).toEqual(inventory);
  expect(coverage).toHaveLength(interviews.length);
});

for (const [index, item] of interviews.entries()) {
  it(item.id + " is a self-contained brief with a review checklist", () => {
    expect(item.id).toBe("INT-" + String(index + 1).padStart(3, "0"));
    expect(Object.keys(item).sort()).toEqual([
      "brief",
      "constraints",
      "example",
      "format",
      "id",
      "minutes",
      "requirements",
      "rubric",
      "sources",
      "title",
      "track",
    ]);
    expect(item.brief).toContain("Orbit");
    expect(item.requirements.length).toBeGreaterThanOrEqual(3);
    expect(item.constraints.length).toBeGreaterThanOrEqual(2);
    expect(item.rubric.length).toBeGreaterThanOrEqual(4);
    const text = [
      item.brief,
      ...item.requirements,
      ...item.constraints,
      item.example,
      ...item.rubric,
    ];
    expect(new Set(text).size).toBe(text.length);
    for (const line of text) {
      expect(line.trim().length).toBeGreaterThan(30);
      expect(line).not.toMatch(/\b(starter code|hint|solution|answer key)\b/i);
    }
    expect(item.example).toContain(coverage[index][0]);
    expect(item.rubric.join(" ").toLowerCase()).toContain(
      coverage[index][1].toLowerCase(),
    );
    for (const criterion of item.rubric) expect(criterion).toMatch(/\?$/);
    expect(item.sources.length).toBeGreaterThan(0);
    for (const source of item.sources) {
      expect(source.title.trim()).toBeTruthy();
      expect(source.publisher.trim()).toBeTruthy();
      expect(new URL(source.url).protocol).toBe("https:");
      expect(source.role).toBe("reference");
    }
  });
}

function example(id: string) {
  return interviews.find((item) => item.id === id)!.example;
}

it("checks the repeated and negative peaks against every complete window", () => {
  const input = [4, 4, -2, -5, -3, 6];
  const text = example("INT-016");
  expect(text).toContain(JSON.stringify(input).replaceAll(",", ", "));
  for (const k of [3, 7]) {
    const maxima = [];
    for (let i = 0; i + k <= input.length; i++)
      maxima.push(Math.max(...input.slice(i, i + k)));
    expect(text).toContain("k = " + k + ", return [" + maxima.join(", ") + "]");
  }
});

it("checks the top-K example independently including the tie at the cutoff", () => {
  const sales = ["B2", "A2", "A1", "B2", "A2", "A1", "B2"];
  const ranked = Array.from(new Set(sales))
    .sort()
    .map((sku) => ({ sku, total: sales.filter((s) => s === sku).length }))
    .sort((a, b) => b.total - a.total);
  expect(ranked[1].total).toBe(ranked[2].total);
  const top = ranked
    .slice(0, 2)
    .map(({ sku, total }) => "[" + sku + ", " + total + "]");
  expect(example("INT-017")).toContain(
    "[" + sales.join(", ") + "] and k = 2, return [" + top.join(", ") + "]",
  );
});

it("checks the dependency example includes the isolated task and a closed directed cycle", () => {
  const text = example("INT-018");
  const lists = Array.from(text.matchAll(/\[([a-z, ]+)\]/g), (m) =>
    m[1].split(", "),
  );
  const [tasks, first, second, order, added, cycle] = lists;
  expect([...order].sort()).toEqual([...tasks].sort());
  for (const [a, b] of [first, second])
    expect(order.indexOf(a)).toBeLessThan(order.indexOf(b));
  expect(cycle[0]).toBe(cycle.at(-1));
  for (let i = 1; i < cycle.length; i++)
    expect([first, second, added]).toContainEqual([cycle[i - 1], cycle[i]]);
});

it("reconciles each daily sales row independently of the number of refunds", () => {
  const report = example("INT-019");
  expect(report).toContain(
    "1,000 cents on 1 May, refunded by 200 and 100 that day and 50 on 2 May",
  );
  const row = (sales: number[], refunds: number[]) => {
    const gross = sales.reduce((a, b) => a + b, 0);
    const refunded = refunds.reduce((a, b) => a + b, 0);
    return (
      "[" + [sales.length, gross, refunded, gross - refunded].join(", ") + "]"
    );
  };
  expect(report).toContain(row([1000], [200, 100]) + " and " + row([], [50]));
  expect(report).toContain("Store B has " + row([], []) + " on both days");
});

it("checks both possible first commits leave one counter open under the safe contract", () => {
  const item = interviews.find((i) => i.id === "INT-020")!;
  expect(item.requirements.join(" ")).toMatch(
    /Read Committed.*Repeatable Read.*Serializable/,
  );
  expect(item.example).toContain("never commit both closures");
  for (const first of ["A", "B"]) {
    const open = new Set(["A", "B"]);
    // Both checks could pass on the original snapshot.
    expect(
      [...open].every((id) => [...open].some((other) => other !== id)),
    ).toBe(true);
    open.delete(first);
    const survivor = [...open][0];
    expect([...open].some((id) => id !== survivor)).toBe(false);
  }
});

it("reconciles successful reservations and replays for either deadlock victim", () => {
  const text = example("INT-021");
  for (const order of [
    ["X", "Y"],
    ["Y", "X"],
  ]) {
    for (const stock of [1, 2]) {
      const accepted = new Set<string>();
      const remaining = [2, stock];
      for (const id of order) {
        if (remaining.includes(0)) continue;
        accepted.add(id);
        remaining[0]--;
        remaining[1]--;
      }
      if (stock === 2) {
        expect(text).toContain(
          "A = " + remaining[0] + " and B = " + remaining[1],
        );
        expect(accepted.has("X")).toBe(true);
        expect(text).toContain("Replaying X must leave both counts at zero");
      } else {
        expect(remaining).toEqual([1, 0]);
        expect(accepted.size).toBe(1);
        expect(text).toContain("exactly one order can succeed");
      }
    }
  }
});
