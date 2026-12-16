import { it, expect } from "vitest";
import { catalogue, adapters } from "../content";
import { execute, evaluate } from "../engines/core";
export const repairs = catalogue.filter((i) => i.domain === "Debugging");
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
          ];
    const runs = inputs.map(run);
    expect(runs.some((r) => evaluate(r, ""))).toBe(true);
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
