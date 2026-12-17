import { expect, it } from "vitest";
import { catalogue, adapters } from "../content";
import { guides } from "../content/guides";
import { categories } from "../content/challenges/case";
import {
  byId,
  course,
  learningOrder,
  itemsFor,
  kinds,
  libraryRoute,
  topicsFor,
} from "../content/library";
import { execute, validate, levels } from "../engines/core";

it("accounts for every activity once in the dashboard and topic libraries", () => {
  expect(categories).toEqual([
    "JavaScript",
    "React",
    "Next.js",
    "System Design",
    "Full-Stack",
  ]);
  expect(
    categories.map((topic) =>
      kinds.map((kind) => itemsFor(kind, topic).length),
    ),
  ).toEqual([
    [3, 10, 10],
    [3, 10, 10],
    [3, 10, 10],
    [3, 10, 10],
    [0, 10, 10],
  ]);
  const rows = kinds.flatMap((kind) =>
    topicsFor(kind).flatMap((topic) => itemsFor(kind, topic)),
  );
  expect(rows).toHaveLength(112);
  expect(new Set(rows.map((i) => i.title)).size).toBe(112);
  expect(rows.map((i) => i.id).sort()).toEqual(
    catalogue.map((i) => i.id).sort(),
  );
  for (const [index, item] of catalogue.entries())
    for (const id of item.requires)
      expect(catalogue.slice(0, index)).toContain(byId(id));
});

it("preserves topic bookmarks and keeps each kind separate", () => {
  for (const topic of categories) {
    expect(libraryRoute(topic)).toEqual({
      kind: topic === "Full-Stack" ? "Experiments" : "Lessons",
      category: topic,
    });
    for (const kind of kinds)
      if (itemsFor(kind, topic).length)
        expect(libraryRoute(kind + "/" + topic)).toEqual({
          kind,
          category: topic,
        });
  }
  for (const kind of kinds)
    for (const item of itemsFor(kind)) {
      const result = execute(
        item,
        item.controls.map((c) => c.start),
        adapters[item.adapter],
      );
      if (kind === "Lessons") {
        expect(result.pass).toBeUndefined();
        expect(result.answer.length).toBeGreaterThan(0);
        expect(item.modes).not.toContain("Experiment");
      } else expect(result.pass).toBe(false);
    }
});

it("requires distinct two-part guides for exactly the 50 experiments", () => {
  const experiments = itemsFor("Experiments");
  expect(Object.keys(guides).sort()).toEqual(
    experiments.map((i) => i.id).sort(),
  );
  for (const field of ["concept", "theory", "practical"] as const) {
    const entries = experiments.map((i) => i.guide![field]);
    expect(new Set(entries).size).toBe(50);
    for (const entry of entries)
      expect(entry.trim().length).toBeGreaterThan(field === "concept" ? 5 : 80);
  }
  expect(() =>
    validate([{ ...experiments[0], guide: undefined }], adapters),
  ).toThrow(/guide/);
  expect(() =>
    validate([{ ...catalogue[0], guide: experiments[0].guide }], adapters),
  ).toThrow(/guide/);
});
it("provides an unbroken path across all 50 experiments and within every topic", () => {
  expect(course.map((i) => i.id)).toHaveLength(50);
  expect(course[0].id).toBe("EXP-004");
  expect(course.at(-1)?.id).toBe("EXP-003");
  expect(
    levels.map((level) => course.filter((i) => i.difficulty === level).length),
  ).toEqual([15, 21, 14]);
  expect(course.map((i) => i.difficulty)).toEqual(
    levels.flatMap((l) =>
      course.filter((i) => i.difficulty === l).map(() => l),
    ),
  );
  for (const category of categories) {
    const items = itemsFor("Experiments", category);
    expect(items.map((i) => i.guide!.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
    expect([...new Set(items.map((i) => i.difficulty))]).toEqual([...levels]);
  }
  for (const [index, item] of learningOrder.entries())
    for (const prerequisite of item.requires)
      expect(learningOrder.slice(0, index)).toContain(byId(prerequisite));
});
it("explains exactly the 114 experiment inputs and each design check", () => {
  expect(course.flatMap((i) => i.controls)).toHaveLength(114);
  expect(new Set(course.map((i) => i.guide!.check)).size).toBe(50);
  for (const item of course) {
    const guide = item.guide!;
    expect(guide.level).toBe(item.difficulty);
    expect(Object.keys(guide.controls).sort()).toEqual(
      item.controls.map((c) => c.label).sort(),
    );
    for (const c of item.controls)
      expect(guide.controls[c.label].length).toBeGreaterThan(30);
  }
  const first = course[0];
  expect(() =>
    validate(
      [{ ...first, requires: [], guide: { ...first.guide, controls: {} } }],
      adapters,
    ),
  ).toThrow(/guide/);
});
