import { solutions } from "./solutions";
import { categories } from "../content/challenges/case";
import { it, expect } from "vitest";
import { catalogue, adapters } from "../content";
import { execute, evaluate } from "../engines/core";
const repairs = catalogue.filter((i) => i.domain === "Debugging");
for (const item of repairs) {
  it(item.id + " checks the broken starter and every implementation", () => {
    const run = (values: number[]) =>
      execute(item, values, adapters[item.adapter]);
    const defaults = item.controls.map((c) => c.start);
    expect(evaluate(run(defaults), "")).toBe(false);
    const inputs =
      item.controls.length === 1
        ? item.controls[0].options!.map((_, i) => [i])
        : [
            [1, 80, 0],
            [2, 60, 1],
            [3, 60, 1],
            [4, 80, 1],
            [4, 80, 0],
            [4, 60, 1],
          ];
    const runs = inputs.map(run);
    expect(inputs.filter((_, i) => evaluate(runs[i], ""))).toEqual(
      solutions[item.id],
    );
    expect(() => run(item.controls.map((c) => c.max + 1))).toThrow(
      "Check control ranges",
    );
    for (const [i, result] of runs.entries()) {
      expect(result).toEqual(run(inputs[i]));
      expect(result.rows.length).toBeGreaterThan(0);
      expect(Object.values(result.checks!).every(Boolean)).toBe(result.pass);
      if (Number(item.id.slice(6)) > 6) {
        expect(result.rows.length).toBeGreaterThanOrEqual(3);
        for (const r of result.rows)
          expect(r.payload.Actual === r.payload.Expected).toBe(
            result.checks![r.description],
          );
      }
    }
  });
}
it("contains exactly ten unique challenges in each lab", () => {
  expect(repairs.map((c) => c.id).sort()).toEqual(
    Object.keys(solutions).sort(),
  );
  expect(new Set(repairs.map((c) => c.title)).size).toBe(50);
  for (const category of categories)
    expect(repairs.filter((c) => c.category === category)).toHaveLength(10);
});
