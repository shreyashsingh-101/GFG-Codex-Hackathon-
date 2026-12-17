import type { Lesson } from "../engines/core";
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

// Keep recommendation order and stored IDs independent of display order.
export function itemsFor(kind: Kind, category?: string) {
  return catalogue.filter(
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
