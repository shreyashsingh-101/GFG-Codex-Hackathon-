import { it, expect } from "vitest";
import { catalogue, adapters } from "../content";
import { categories } from "../content/challenges/case";
import { execute } from "../engines/core";
import { designs } from "./experiment-answers";
const experiments = catalogue.filter((i) => i.domain === "Experiments");
it("registers ten independent experiments per category without counting repairs", () => {
  expect(experiments).toHaveLength(50);
  expect(new Set(experiments.map((i) => i.title)).size).toBe(50);
  for (const c of categories)
    expect(experiments.filter((i) => i.category === c)).toHaveLength(10);
  expect(experiments.map((i) => i.id)).toEqual(
    Array.from(
      { length: 50 },
      (_, i) => "EXP-" + String(i + 1).padStart(3, "0"),
    ),
  );
});
for (const [id, [x, y, key, start, end]] of Object.entries(designs)) {
  it(id + " starts below target and supports a verified design", () => {
    const item = experiments.find((i) => i.id === id)!;
    const run = (a: number, b: number) =>
      execute(item, [a, b], adapters[item.adapter]);
    const initial = run(0, 0);
    expect(initial.pass).toBe(false);
    expect(initial.metrics[key]).toBe(start);
    const solved = run(x, y);
    expect(solved.metrics[key]).toBe(end);
    expect(solved.pass).toBe(true);
    expect(solved.comparison).toContainEqual({ key, start, current: end });
    const [a, b] = item.controls;
    for (let i = 0; i <= a.max; i++)
      for (let j = 0; j <= b.max; j++) {
        const result = run(i, j);
        expect(result.rows.length).toBeGreaterThan(0);
        expect(result.rows.length).toBeLessThanOrEqual(300);
        expect(result).toEqual(run(i, j));
        expect(result.pass).toBe(Object.values(result.checks!).every(Boolean));
        expect(
          result.comparison?.every(
            (m) =>
              Number.isFinite(m.current) && m.start === initial.metrics[m.key],
          ),
        ).toBe(true);
      }
    expect(() => run(a.max + 1, 0)).toThrow("Check control ranges");
  });
}
