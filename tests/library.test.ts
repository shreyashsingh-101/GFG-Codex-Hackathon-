import { expect, it } from "vitest";
import { catalogue, adapters } from "../content";
import { guides } from "../content/guides";
import { categories } from "../content/challenges/case";
import {
  byId,
  itemsFor,
  kinds,
  libraryRoute,
  topicsFor,
} from "../content/library";
import { execute, validate } from "../engines/core";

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
