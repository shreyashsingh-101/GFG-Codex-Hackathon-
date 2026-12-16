import {
  validate,
  type Adapter,
  type Control,
  type Lesson,
} from "../engines/core";
import { loop } from "../engines/loop";
export const adapters: Record<string, Adapter> = { loop };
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
      EXP: "Full-Stack",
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
export const catalogue = validate(
  [
    define(
      "JS-001",
      "Event loop",
      "loop",
      [],
      "The browser runs the current script to completion. A resolved promise queues its reaction as a microtask. The checkpoint drains microtasks before another task can run. A zero-delay timer only becomes eligible for a later task.",
      [choice("Callback labels", "Timer B · Promise C", "Timer C · Promise B")],
      "Predict the four letters in console order",
      [
        "Start with the two synchronous logs.",
        "Drain microtasks before timers.",
      ],
      "A and D share the script stack. The promise reaction runs next, then the timer. Steps show order, not elapsed time.",
      "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide",
    ),
  ],
  adapters,
);
