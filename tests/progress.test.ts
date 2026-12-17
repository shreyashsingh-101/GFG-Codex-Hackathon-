import { it, expect } from "vitest";
import { combine, empty, record, skill, restore } from "../engines/progress";
import { catalogue } from "../content";
const item = catalogue[0],
  id = item.id;
it("keeps failed checks and settings separate from skill evidence", () => {
  const changed = record(empty, { item, values: [0] });
  expect(skill(empty, id)).toBe("New");
  expect(skill(changed, id)).toBe("Exploring");
  const retry = record(changed, { item, values: [0], outcome: "retry" });
  expect(skill(retry, id)).toBe("Needs practice");
  expect(retry.passed).toEqual([]);
  const guided = record(retry, { item, values: [0], outcome: "guided" });
  expect(skill(guided, id)).toBe("Passed");
  const pass = (values: number[], p = guided) =>
    record(p, { item, values, outcome: "independent" });
  expect(skill(pass([0], pass([0])), id)).toBe("Demonstrated");
  const twice = pass([1], pass([0]));
  expect(skill(twice, id)).toBe("Mastered");
  expect(restore(twice, catalogue)).toEqual(twice);
  expect(twice.practice[id].attempts).toBe(4);
  expect(() => pass([99])).toThrow();
});
it("migrates legacy data and ignores malformed fields", () => {
  expect(restore(null, catalogue)).toEqual(empty);
  expect(
    restore(
      {
        passed: [id, id, "bad"],
        recent: 23,
        values: { [id]: Array(1) },
        practice: { [id]: { attempts: -1 } },
      },
      catalogue,
    ),
  ).toEqual({ ...empty, passed: [id] });
});
it("combines offline checks with existing progress without counting duplicate designs toward mastery", () => {
  const pass = (n: number) =>
    record(empty, { item, values: [n], outcome: "independent" });
  const original = pass(0);
  const repeat = combine(original, pass(0));
  expect(skill(repeat, id)).toBe("Demonstrated");
  const both = combine(repeat, pass(1));
  expect(skill(both, id)).toBe("Mastered");
  expect(both.practice[id].attempts).toBe(3);
  expect(both.values[id]).toEqual([1]);
  expect(both.passed).toEqual([id]);
  expect(combine(empty, both)).toEqual(both);
  expect(original).toEqual(pass(0));
});
