import { expect, it } from "vitest";
import { catalogue, adapters } from "../content";
import { execute, validate, recommend, trace, evaluate } from "../engines/core";
const first = catalogue[0];
it("models both browser schedules", () => {
  for (const [i, out] of ["ADCB", "ADBC"].entries()) {
    const result = execute(first, [i], adapters.loop);
    expect(result.rows[4].payload.Stack).toBe("empty");
    expect(evaluate(result, out)).toBe(true);
    expect(evaluate(result, "ABCD")).toBe(false);
  }
});
it("rejects graph and range errors", () => {
  for (const list of [
    [first, first],
    [{ ...first, requires: ["missing"] }],
    [{ ...first, requires: [first.id] }],
    [{ ...first, controls: [{ start: 2, label: "x", max: 1 }] }],
  ])
    expect(() => validate(list, adapters)).toThrow();
  expect(() => execute(first, [2], adapters.loop)).toThrow();
  expect(recommend(catalogue, [])).toEqual(first);
});
it("bounds replay", () => {
  const t = trace("test");
  for (let i = 0; i < 400; i++) t.add(i, "x", "ok");
  expect(t.rows).toHaveLength(300);
  expect(() => t.add(0, "x", "bad")).toThrow();
});
it("rejects ambiguous numeric predictions and non-finite times", () => {
  expect(evaluate({ rows: [], metrics: {}, answer: "12" }, "1,2")).toBe(false);
  expect(() => trace("bad").add(NaN, "bad", "bad")).toThrow();
});
it("rejects sparse inputs, unbound controls and dangling concept links", () => {
  expect(() => execute(first, Array(1), adapters.loop)).toThrow();
  expect(() => validate([{ ...first, controls: [] }], adapters)).toThrow();
  expect(() =>
    validate([{ ...first, related: ["JS-900"] }], adapters),
  ).toThrow();
});
it("rejects control schemas exceeding the declared execution budget", () => {
  expect(() =>
    validate(
      [{ ...first, controls: [{ label: "Variant", start: 0, max: 2000 }] }],
      adapters,
    ),
  ).toThrow(/contract/);
});
