import { tracks, type Unit } from "./curriculum";
import { interviews, type Interview } from "./interviews";
import { byId, kindOf, labels } from "./library";

export const units = tracks.flatMap((track) => track.modules);
export const trackFor = (id?: string) =>
  tracks.find((track) => track.id === id);
export const unitFor = (id?: string) => units.find((unit) => unit.id === id);
export const interviewFor = (id?: string) =>
  interviews.find((problem) => problem.id === id);
export const trackProblems = (track: string) =>
  interviews.filter((problem) => problem.track === track);

const owner = (unit: Unit) => tracks.find((t) => t.modules.includes(unit))!;

export function unitLink(unit: Unit) {
  const track = owner(unit);
  return "#Curriculum/" + track.id + "/" + unit.id;
}

export type Reviews = Record<string, string[]>;
export function reviewState(problem: Interview, reviews: Reviews) {
  const count = reviews[problem.id]?.length ?? 0;
  return count === problem.rubric.length
    ? "Reviewed"
    : count
      ? "In review"
      : "Not reviewed";
}
export const reviewedCount = (items: Interview[], reviews: Reviews) =>
  items.filter((problem) => reviewState(problem, reviews) === "Reviewed")
    .length;

// Only the catalogue and independent interview rubrics award durable progress.
export function moduleProgress(unit: Unit, passed: string[], reviews: Reviews) {
  if (!unit.activities.length) return "Graded labs planned";
  const count = unit.activities.filter((id) => {
    const problem = interviewFor(id);
    return problem
      ? reviewState(problem, reviews) === "Reviewed"
      : passed.includes(id);
  }).length;
  return (
    count +
    " / " +
    unit.activities.length +
    (unit.level === "Senior" ? " reviewed" : " passed")
  );
}

const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function matches(query: string, ...fields: string[]) {
  const value = normalise(fields.join(" "));
  return normalise(query)
    .split(" ")
    .every((term) => value.includes(term));
}
function problemFields(problem: Interview) {
  return [
    "interview",
    problem.title,
    problem.id,
    problem.format,
    problem.brief,
    ...problem.requirements,
    ...problem.constraints,
    trackFor(problem.track)!.title,
  ];
}

export function matchesProblem(problem: Interview, query: string) {
  return matches(query, ...problemFields(problem));
}

export function matchesUnit(unit: Unit, query: string) {
  const context = [
    owner(unit).title,
    unit.id,
    unit.title,
    unit.level,
    ...unit.topics,
    unit.overview,
  ];
  if (matches(query, ...context)) return true;
  return unit.activities.some((id) => {
    const problem = interviewFor(id);
    if (problem) return matches(query, ...context, ...problemFields(problem));
    const item = byId(id)!;
    const kind = kindOf(item);
    return matches(
      query,
      ...context,
      id,
      item.title,
      item.objective,
      item.description,
      kind,
      labels[kind],
    );
  });
}
