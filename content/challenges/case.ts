import { assess, trace, type Adapter } from "../../engines/core";
import { define, choice } from "../define";
export const categories = [
  "JavaScript",
  "React",
  "Next.js",
  "System Design",
  "Full-Stack",
] as const;
export type Category = (typeof categories)[number];
type Variant<T> = [string, (input: T) => unknown];
export function casesFor(
  category: Category,
  technology: string,
  reference: string,
) {
  return function study<T>(
    number: number,
    title: string,
    prerequisite: string,
    incident: string,
    objective: string,
    examples: [string, T, unknown][],
    variants: [Variant<NoInfer<T>>, Variant<NoInfer<T>>, Variant<NoInfer<T>>],
    hint: string,
    mechanism: string,
    explanation: string,
    link = reference,
  ) {
    const id = "DEBUG-" + String(number).padStart(3, "0");
    const adapter = "repair" + number;
    const labels = variants.map(([label]) => label);
    if (
      new Set(labels).size !== 3 ||
      examples.length < 3 ||
      new Set(examples.map(([name]) => name)).size !== examples.length
    )
      throw Error("Check fixtures for " + id);
    const item = {
      ...define(
        id,
        title,
        adapter,
        [prerequisite],
        incident,
        [choice("Implementation", ...labels)],
        objective,
        [hint, mechanism],
        explanation,
        link,
      ),
      category,
      technology,
      difficulty: [
        7, 8, 9, 10, 11, 15, 17, 18, 22, 23, 25, 27, 28, 31, 32, 36, 40, 43, 49,
      ].includes(number)
        ? ("Starter" as const)
        : ("Intermediate" as const),
    };
    const run: Adapter = ([index]) => {
      const { rows, add } = trace(id + "-" + index);
      const [method, apply] = variants[index];
      const checks: Record<string, boolean> = {};
      for (const [label, input, expected] of examples) {
        const value = apply(structuredClone(input));
        const actual =
          typeof value === "number" && !Number.isFinite(value)
            ? String(value)
            : JSON.stringify(value);
        const target = JSON.stringify(expected);
        checks[label] = actual === target;
        add(rows.length, category, label, {
          Input: JSON.stringify(input),
          Expected: target,
          Actual: actual ?? "undefined",
          Verdict: checks[label] ? "Pass" : "Retry",
        });
      }
      return {
        rows,
        metrics: {
          Passed: Object.values(checks).filter(Boolean).length,
          Cases: examples.length,
        },
        answer: "",
        code: "Selected policy · " + method,
        ...assess(checks),
      };
    };
    run.limits = [2];
    return { item, run };
  };
}
