import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { cases, labFor } from "../content/cases";
import { noteFor } from "../content/topics";
import { units } from "../content/study";

it("provides one comparison and repair for every study module and none in interviews", () => {
  const study = units.filter((unit) => unit.level !== "Senior");
  expect(cases.flatMap(Object.keys).sort()).toEqual(
    study.map((unit) => unit.id).sort(),
  );
  expect(
    new Set(study.map((unit) => labFor(unit.id)!.repair.prompt)).size,
  ).toBe(61);
  for (const id of ["__proto__", "INT-001", "js-interviews"])
    expect(labFor(id)).toBeUndefined();
});
for (const unit of units.filter((unit) => unit.level !== "Senior")) {
  it(
    unit.id +
      " has two distinct illustrative outcomes, an assessment and an exact topic reference",
    () => {
      const lab = labFor(unit.id)!;
      const note = noteFor(unit, lab.topic)!;
      expect(note.sources[0].url).toMatch(/^https:\/\//);
      expect(lab.control.trim()).toBeTruthy();
      expect(lab.setup.trim().length).toBeGreaterThan(30);
      expect(lab.settings).toHaveLength(2);
      for (const i of [0, 1]) {
        const cells = lab.settings.map((row) => row[i].trim());
        expect(cells.every(Boolean)).toBe(true);
        expect(cells[0]).not.toBe(cells[1]);
      }
      expect(lab.repair.prompt).toMatch(/\?$/);
      expect(lab.repair.prompt).not.toBe(note.prompt);
      expect(lab.repair.explanation.trim().length).toBeGreaterThan(25);
      expect(lab.repair.options[lab.repair.correct]).toBeTruthy();
      expect(new Set(lab.repair.options).size).toBe(2);
    },
  );
}

it("matches computed examples for sorting, pagination, service time and capacity", () => {
  const results = (id: string) => labFor(id)!.settings.map((s) => s[1]);
  const bids = [8, 30, 12];
  expect(results("js-data").map(parseFloat)).toEqual([
    bids.toSorted()[0],
    Math.min(...bids),
  ]);
  expect(results("next-search")).toEqual(
    [2, 3].map((page) =>
      expect.stringContaining(
        (page - 1) * 10 + 1 + " to " + Math.min(page * 10, 23),
      ),
    ),
  );
  expect(results("full-request").map(parseFloat)).toEqual(
    [1, 3].map((size) => 80 * (3 / size) + 30),
  );
  expect(results("dsa-complexity").map(parseFloat)).toEqual(
    [2, 5].map((n) => 6 * n),
  );
  const deadlines = results("system-requirements");
  for (const [i, denominator] of [98, 100].entries())
    expect(deadlines[i]).toContain(Math.round(9600 / denominator) + "%");
  expect(results("cs-os")).toEqual(
    [2, 3].map((offset) =>
      expect.stringContaining(
        Math.ceil((offset + 6) / 4) === 2 ? "Two pages" : "Three pages",
      ),
    ),
  );
});

it("keeps all topic links and experiment labels in the review inventory in sync", () => {
  const inventory = readFileSync("docs/evidence/TOPICS.md", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("| `"))
    .map((line) =>
      line
        .split("|")
        .slice(1, 4)
        .map((cell) => cell.trim()),
    );
  const expected = units
    .filter((unit) => unit.level !== "Senior")
    .map((unit) => [
      "`" + unit.id + "`",
      labFor(unit.id)!.topic,
      unit.topics
        .map(
          (label) =>
            "[" + label + "](" + noteFor(unit, label)!.sources[0].url + ")",
        )
        .join(" · "),
    ]);
  expect(inventory).toEqual(expected);
});
