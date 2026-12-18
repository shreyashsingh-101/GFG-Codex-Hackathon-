import { expect, it } from "vitest";
import { restoreChecks } from "../components/reviews";
import { tracks } from "../content/curriculum";
import { interviews } from "../content/interviews";
import {
  matchesProblem,
  matchesUnit,
  moduleProgress,
  reviewedCount,
  reviewState,
  unitFor,
  unitLink,
} from "../content/study";

it("finds each topic, stable bookmark and interview across mixed search terms", () => {
  for (const track of tracks) {
    for (const unit of track.modules) {
      expect(unitFor(unit.id)).toBe(unit);
      expect(unitLink(unit)).toBe("#Curriculum/" + track.id + "/" + unit.id);
      for (const topic of unit.topics)
        expect(matchesUnit(unit, track.title + " " + topic), topic).toBe(true);
      for (const id of unit.activities)
        expect(matchesUnit(unit, id), unit.id + " " + id).toBe(true);
    }
  }
  for (const problem of interviews) {
    expect(matchesProblem(problem, problem.id)).toBe(true);
    expect(matchesProblem(problem, problem.title)).toBe(true);
  }
  expect(matchesUnit(unitFor("js-async")!, "javascript event loop")).toBe(true);
  expect(matchesUnit(unitFor("cs-sql")!, "cs-sql")).toBe(true);
  expect(matchesUnit(unitFor("cs-sql")!, "JS-001")).toBe(false);
  expect(matchesProblem(interviews[0], "unknown-scenario")).toBe(false);
});

it("rejects malformed, stale, repeated and oversized checklist entries", () => {
  const [problem] = interviews;
  const [first, second] = problem.rubric;
  for (const data of [
    null,
    "{",
    "null",
    "42",
    "{}",
    JSON.stringify([first, "x".repeat(16000)]),
  ])
    expect(restoreChecks(problem, data)).toEqual([]);
  expect(
    restoreChecks(
      problem,
      JSON.stringify([second, "earlier wording", first, second, null]),
    ),
  ).toEqual([first, second]);
});

it("counts only completed self-reviews and keeps them separate from passes", () => {
  const [problem, partial] = interviews;
  const reviews = {
    [problem.id]: problem.rubric,
    [partial.id]: partial.rubric.slice(1),
  };
  expect(reviewState(problem, reviews)).toBe("Reviewed");
  expect(reviewState(partial, reviews)).toBe("In review");
  expect(reviewState(interviews[2], reviews)).toBe("Not reviewed");
  expect(reviewedCount(interviews, reviews)).toBe(1);
  const senior = tracks[0].modules.at(-1)!;
  const first = tracks[0].modules[0];
  expect(moduleProgress(senior, senior.activities, reviews)).toBe(
    "1 / 3 reviewed",
  );
  expect(moduleProgress(first, senior.activities, reviews)).toBe(
    "0 / 3 passed",
  );
  expect(moduleProgress(first, [first.activities[0]], {})).toBe("1 / 3 passed");
});
