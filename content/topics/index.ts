import type { Unit } from "../curriculum";
import type { TopicNotes } from "./define";
import { javascript } from "./javascript";
import { react } from "./react";
import { next } from "./next";
import { full } from "./full";
import { systems } from "./systems";
import { dsa } from "./dsa";
import { cs } from "./cs";

export const batches = [javascript, react, next, full, systems, dsa, cs];
const notes = new Map(
  batches.flatMap((batch: TopicNotes) => Object.entries(batch)),
);

// Use exact, module-scoped keys. A topic may have different examples in
// several tracks, and senior modules contain independent briefs only.
export function noteFor(unit: Unit, label: string) {
  const group = notes.get(unit.id);
  return group && Object.hasOwn(group, label) ? group[label] : undefined;
}
