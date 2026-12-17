import type { Control, Lesson } from "../engines/core";
export const choice = (label: string, ...options: string[]): Control => ({
  label,
  options,
  max: options.length - 1,
  start: 0,
});
export const range = (label: string, start: number, max: number): Control => ({
  label,
  start,
  max,
});
export function define(
  id: string,
  title: string,
  adapter: string,
  requires: string[],
  description: string,
  controls: Control[],
  question: string,
  hints: string[],
  solution: string,
  reference: string,
): Lesson {
  const key = id.split("-")[0],
    domain: Record<string, string> = {
      JS: "JavaScript",
      REACT: "React",
      NEXT: "Next.js",
      SYS: "System Design",
      DEBUG: "Debugging",
      EXP: "Experiments",
    };
  return {
    version: 1,
    id,
    title,
    domain: domain[key],
    topic: title,
    difficulty: requires.length ? "Intermediate" : "Starter",
    minutes: key === "EXP" ? 15 : 8,
    requires,
    description,
    objective: question,
    modes:
      key === "DEBUG"
        ? ["Break and Fix"]
        : key === "EXP"
          ? ["Experiment", "Build"]
          : adapter === "loop"
            ? ["Understand", "Experiment", "Build"]
            : ["Understand", "Experiment"],
    adapter,
    views: ["trace", "metrics"],
    controls,
    question,
    hints,
    solution,
    technology:
      key === "NEXT"
        ? "Next.js 16"
        : key === "REACT"
          ? "React 19"
          : "Browser / model v1",
    reference,
  };
}
