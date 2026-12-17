import { expect, it } from "vitest";
import { solutions } from "./solutions";
import { designs } from "./experiment-answers";
import { catalogue, adapters } from "../content";
import { execute, evaluate, recommend } from "../engines/core";
const answers: Record<string, string | number[]> = {
  "JS-001": "ADCB",
  "JS-002": "5",
  "JS-003": "500",
  "REACT-001": "1",
  "REACT-002": "1",
  "REACT-003": "5",
  "NEXT-001": "yes",
  "NEXT-002": "600",
  "NEXT-003": "950",
  "SYS-001": "6",
  "SYS-002": "4",
  "SYS-003": "10",
  "DEBUG-001": [1],
  "DEBUG-002": [1],
  "DEBUG-003": [1],
  "DEBUG-004": [1],
  "DEBUG-005": [1],
  "DEBUG-006": [3, 60, 1],
  "EXP-001": [10, 100, 200, 60, 1, 8],
  "EXP-002": [100, 200, 300, 1, 1, 0, 0],
  "EXP-003": [60, 3, 10, 30, 25, 80, 0],
};
it("matches exact release scope and unlocks the graph", () => {
  expect(catalogue.map((x) => x.id)).toEqual([
    ...Object.keys(answers),
    ...Object.keys(solutions).filter((id) => !Object.hasOwn(answers, id)),
    ...Object.keys(designs),
  ]);
  const done: string[] = [];
  for (const i of catalogue) {
    const item = recommend(catalogue, done)!;
    expect(item.id).toBe(i.id);
    done.push(item.id);
  }
  expect(recommend(catalogue, done)).toBeUndefined();
});
for (const i of catalogue.filter((item) => Object.hasOwn(answers, item.id)))
  it(i.id, () => {
    const run = (v: number[]) => execute(i, v, adapters[i.adapter]);
    const defaults = i.controls.map((c) => c.start);
    const a = answers[i.id];
    if (typeof a === "string") expect(evaluate(run(defaults), a)).toBe(true);
    else {
      expect(run(defaults).pass).toBe(false);
      expect(run(a).pass).toBe(true);
    }
    for (const v of [
      defaults,
      i.controls.map(() => 0),
      i.controls.map((c) => c.max),
    ]) {
      const result = run(v);
      expect(result.rows.length).toBeGreaterThan(0);
      expect(result.rows.length).toBeLessThanOrEqual(300);
      expect(result).toEqual(run(v));
      expect(
        Object.values(result.metrics).every(
          (x) => typeof x === "string" || Number.isFinite(x),
        ),
      ).toBe(true);
    }
  });
it("separates a visibility prediction from the delivery design check", () => {
  const item = catalogue.find((i) => i.id === "NEXT-003")!;
  for (const [client, parallel, progressive, warm, expected] of [
    [0, 1, 0, 0, 650],
    [0, 0, 1, 0, 450],
    [1, 1, 1, 0, 600],
    [1, 0, 0, 1, 300],
  ]) {
    const result = execute(
      item,
      [150, 300, 500, client, parallel, progressive, warm],
      adapters[item.adapter],
    );
    expect(result.pass).toBeUndefined();
    expect(result.answer).toBe(String(expected));
    expect(
      result.rows.find(
        (row) =>
          row.source === "Products" && row.description === "Content visible",
      )?.time,
    ).toBe(expected);
  }
});
it("matches labelled consistency choices to inventory semantics", () => {
  const sale = catalogue.find((i) => i.id === "EXP-003")!;
  const options = sale.controls[6].options!;
  const run = (strategy: string) =>
    execute(
      sale,
      [60, 3, 10, 30, 25, 80, options.indexOf(strategy)],
      adapters.sale,
    );
  expect(run("Atomic").metrics.Sold).toBe(25);
  expect(run("Atomic").pass).toBe(true);
  expect(run("Batch snapshot").metrics.Oversold).toBe(5);
  expect(run("Batch snapshot").pass).toBe(false);
});
it("describes overload as read traffic in both results and events", () => {
  const result = adapters.overload([4, 80, 1]);
  expect(result.metrics.Served).toBe(80);
  expect(result.rows.some((row) => row.description.includes("Purchase"))).toBe(
    false,
  );
});
