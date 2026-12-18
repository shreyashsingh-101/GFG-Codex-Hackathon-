import { expect, it } from "vitest";
import { tracks } from "../content/curriculum";
import { interviews } from "../content/interviews";
import { articles } from "../content/sources";
import { batches, noteFor } from "../content/topics";
import { units } from "../content/study";

const counts = [41, 36, 35, 37, 35, 38, 46];
for (const [index, track] of tracks.entries()) {
  it(
    track.title +
      " covers its exact syllabus in order and excludes senior practice",
    () => {
      const units = track.modules.slice(0, -1);
      const batch = batches[index];
      expect(Object.keys(batch)).toEqual(units.map((unit) => unit.id));
      expect(units.flatMap((unit) => unit.topics)).toHaveLength(counts[index]);
      for (const unit of units) {
        expect(Object.keys(batch[unit.id])).toEqual(unit.topics);
        expect(noteFor(unit, "__proto__")).toBeUndefined();
        for (const label of unit.topics) {
          const note = noteFor(unit, label)!;
          const key = unit.id + " " + label;
          expect(note.concept.trim().length, key).toBeGreaterThan(35);
          expect(note.prompt.trim().length, key).toBeGreaterThan(20);
          expect(note.explanation.trim().length, key).toBeGreaterThan(20);
          expect(note.options, key).toHaveLength(2);
          expect(
            new Set(note.options.map((option) => option.trim().toLowerCase()))
              .size,
            key,
          ).toBe(2);
          expect(
            note.options.every((option) => option.trim().length > 0),
            key,
          ).toBe(true);
          expect([0, 1], key).toContain(note.correct);
          expect(new Set(note.sources.map((s) => s.url)).size, key).toBe(
            note.sources.length,
          );
          for (const [i, source] of note.sources.entries()) {
            expect(source.role, key).toBe(i === 0 ? "reference" : "further");
            const url = new URL(source.url);
            expect(url.protocol, key).toBe("https:");
            expect(url.hostname, key).toContain(".");
            expect(url.username + url.password, key).toBe("");
            expect(url.pathname, key).not.toBe("/");
            expect(source.publisher.trim(), key).toBeTruthy();
            expect(source.title.trim(), key).toBeTruthy();
          }
        }
      }
      expect(
        Object.values(batch).some((group) =>
          Object.values(group).some((note) => note.sources.length > 1),
        ),
      ).toBe(true);
      const senior = track.modules.at(-1)!;
      expect(noteFor(senior, senior.topics[0])).toBeUndefined();
    },
  );
}

const all = batches.flatMap((batch) =>
  Object.values(batch).flatMap((group) => Object.values(group)),
);
it("uses unique questions and consistent publications across every format", () => {
  expect(new Set(all.map((note) => note.prompt)).size).toBe(268);
  const credits = new Map<string, string>();
  for (const { url, publisher, title } of [
    ...Object.values(articles),
    ...interviews.flatMap((problem) => problem.sources),
    ...units.flatMap((unit) => unit.sources),
    ...all.flatMap((note) => note.sources),
  ]) {
    const credit = publisher + " · " + title;
    expect.soft(credits.get(url) ?? credit, url).toBe(credit);
    credits.set(url, credit);
  }
});

// Sample mechanisms independently of the option ordering used by the view.
it("keeps the selected answers stable when topics use different choice orders", () => {
  const answer = (id: string, label: string) => {
    const note = noteFor(
      units.find((unit) => unit.id === id)!,
      label,
    )!;
    return note.options[note.correct];
  };
  expect(answer("js-values", "Coercion")).toBe(2 + 3 + " left");
  const count = Array.from([]).length;
  expect(answer("react-components", "JSX")).toBe(
    "The number " + (count && "In stock"),
  );
  expect(answer("next-routes", "Dynamic routes")).toBe(
    new URL("https://orbit.example/products/hat?colour=blue").pathname
      .split("/")
      .at(-1),
  );
  expect(answer("full-request", "Network latency")).toBe(65 * 2 + " ms");
  expect(answer("system-requirements", "Performance budgets")).toBe(
    20000 * 0.01 - 180 + " views",
  );
  const scans = [5, "5", 5, "05"];
  expect(answer("dsa-collections", "Frequency counting")).toBe(
    scans.filter((value) => value === 5).length + " scans",
  );
  const latencies = [...Array(94).fill(80), ...Array(5).fill(300), 900];
  expect(answer("cs-engineering", "Performance analysis")).toBe(
    latencies[Math.ceil(latencies.length * 0.95) - 1] + " ms",
  );
});
