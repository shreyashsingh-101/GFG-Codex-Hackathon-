import { levels, type Lesson } from "../engines/core";
import { catalogue } from ".";
import { categories } from "./challenges/case";

export const kinds = ["Lessons", "Experiments", "Debugging"] as const;
export type Kind = (typeof kinds)[number];
export const labels = {
  Lessons: "Lesson",
  Experiments: "Experiment",
  Debugging: "Challenge",
} as const;
export function kindOf(item: Lesson): Kind {
  return item.domain === "Debugging" || item.domain === "Experiments"
    ? item.domain
    : "Lessons";
}
export const topicOf = (item: Lesson) => item.category ?? item.domain;
export const byId = (id: string) => catalogue.find((i) => i.id === id);

// IDs are stable bookmarks. Group the path by level, then topic and authored step.
export const course = catalogue
  .filter((i) => i.guide)
  .sort(
    (a, b) =>
      levels.indexOf(a.guide!.level) - levels.indexOf(b.guide!.level) ||
      categories.findIndex((c) => c === a.category) -
        categories.findIndex((c) => c === b.category) ||
      a.guide!.order - b.guide!.order,
  );
export const learningOrder = [
  ...catalogue.filter((i) => kindOf(i) === "Lessons"),
  ...course,
  ...catalogue.filter((i) => kindOf(i) === "Debugging"),
];
export function experimentLink(item: Lesson, wholeCourse: boolean) {
  return (wholeCourse ? "#Course/" : "#") + item.id;
}
export function itemsFor(kind: Kind, category?: string) {
  return (kind === "Experiments" ? course : catalogue).filter(
    (i) => kindOf(i) === kind && (!category || topicOf(i) === category),
  );
}
export const topicsFor = (kind: Kind) =>
  categories.filter((c) => itemsFor(kind, c).length);
export function libraryRoute(route: string) {
  const alias = categories.find((c) => c === route);
  if (alias)
    return {
      kind: itemsFor("Lessons", alias).length
        ? ("Lessons" as const)
        : ("Experiments" as const),
      category: alias,
    };
  const [name, topic] = route.split("/");
  const kind = kinds.find((k) => k === name);
  if (kind) return { kind, category: topicsFor(kind).find((c) => c === topic) };
}
