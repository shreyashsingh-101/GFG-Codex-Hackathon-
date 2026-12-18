import { readFileSync } from "node:fs";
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

it("keeps every interview's reference and further reading aligned with the review", () => {
  const notes = readFileSync("docs/evidence/INTERVIEWS.md", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("- **INT-"));
  expect(notes).toHaveLength(interviews.length);
  interviews.forEach(({ id, title, sources }, index) => {
    const line = notes[index];
    expect(line).toContain(`**${id} · ${title}**`);
    expect(
      Array.from(
        line.matchAll(/\]\((https:\/\/[^)]+)\)/g),
        (match) => match[1],
      ),
      id,
    ).toEqual(sources.map(({ url }) => url));
  });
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
      expect(line).not.toMatch(
        /\b(starter code|hints?|solutions?|answer key)\b|=>|```/i,
      );
    }
    expect(item.example).toContain(coverage[index][0]);
    expect(item.rubric.join(" ").toLowerCase()).toContain(
      coverage[index][1].toLowerCase(),
    );
    for (const criterion of item.rubric) expect(criterion).toMatch(/\?$/);
    expect(item.sources.map((s) => s.role)).toEqual(["reference", "further"]);
    expect(new Set(item.sources.map((s) => s.url)).size).toBe(
      item.sources.length,
    );
    for (const source of item.sources) {
      expect(source.title.trim()).toBeTruthy();
      expect(source.publisher.trim()).toBeTruthy();
      const target = new URL(source.url);
      expect(target.protocol).toBe("https:");
      expect(target.hostname).toContain(".");
      expect(target.username + target.password).toBe("");
      expect(target.pathname).not.toBe("/");
    }
  });
}

function example(id: string) {
  return interviews.find((item) => item.id === id)!.example;
}

it("accounts for a failed task releasing its slot immediately", () => {
  const text = example("INT-001");
  const [limit, first, second, third, start, finish] = text
    .match(/\d+/g)!
    .map(Number);
  expect(limit).toBe(2);
  expect(start).toBe(Math.min(first, second));
  expect(finish).toBe(Math.max(first, second, start + third));
  expect(text).toContain("A success, B failure and C success in that order");
});

it("reconciles visible positions and the focused product after the grid resize", () => {
  const grid = interviews.find((item) => item.id === "INT-005")!;
  const [row, height] = grid.constraints[0].match(/\d+/g)!.map(Number);
  const [width, scroll, first, last, , focused, resized] = grid.example
    .match(/\d+/g)!
    .map(Number);
  expect(width).toBeGreaterThanOrEqual(800);
  expect(resized).toBeLessThan(800);
  expect(first).toBe(1 + 4 * Math.floor(scroll / row));
  expect(last).toBe(4 * Math.ceil((scroll + height) / row));
  expect(focused).toBeGreaterThanOrEqual(first);
  expect(focused).toBeLessThanOrEqual(last);
  // The second layout must scroll to reveal the same SKU.
  expect(Math.floor((focused - 1) / 2) * row).toBeGreaterThanOrEqual(
    scroll + height,
  );
});

it("counts the accepted cart operation only once", () => {
  const text = example("INT-006").replaceAll(",", "");
  const [initial, price, first, second, pending, final, subtotal] = text
    .match(/\d+/g)!
    .map(Number);
  expect(pending).toBe(initial + first + second);
  expect(final).toBe(initial + second);
  expect(subtotal).toBe(final * price);
});

it("checks the shareable catalogue URL against the decoded example", () => {
  const text = example("INT-007");
  const query = new URL(text.match(/\/products\?\S+/)![0], "https://orbit.test")
    .searchParams;
  expect(query.getAll("brand")).toEqual(["Ash", "Bay", "Ash"]);
  expect(query.has("sort")).toBe(false);
  expect(query.get("page")).toBe("0");
  expect(query.get("q")).toBe("A&B");
  expect(text).toContain("A&B, both brands, newest first and page 1");
});

it("gives version conflicts priority over insufficient stock", () => {
  const inventory = interviews.find((item) => item.id === "INT-010")!;
  const [debit, initial, version, remaining, next, retry] = inventory.example
    .match(/\d+/g)!
    .map(Number);
  expect(remaining).toBe(initial - debit);
  expect(next).toBe(version + 1);
  expect(remaining - retry).toBeLessThan(0);
  expect(inventory.requirements.join(" ")).toContain(
    "stale version takes priority",
  );
});

it("specifies the checkout replay window and expiry outcome", () => {
  const checkout = interviews.find((item) => item.id === "INT-011")!;
  expect(checkout.constraints.join(" ")).toContain(
    "Keys expire 24 hours after first use. Reject expired keys",
  );
  expect(checkout.example).toContain("a minute later");
});

it("makes the tracking gap larger than the entire history", () => {
  const problem = interviews.find((item) => item.id === "INT-012")!;
  const [retained] = problem.constraints[0].match(/\d+/g)!.map(Number);
  const [before, after, shown, delayed] = problem.example
    .match(/\d+/g)!
    .map(Number);
  expect(after - before).toBeGreaterThan(retained);
  expect(shown).toBe(after);
  expect(delayed).toBeLessThan(shown);
});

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
      for (const id of [order[0], order[0], order[1], "X"]) {
        if (accepted.has(id) || remaining.includes(0)) continue;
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
