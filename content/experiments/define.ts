import type { Category } from "../challenges/case";
import { choice, define } from "../define";
import { experiment, trials, type Target } from "../../engines/experiments";
import { foundations } from "../foundations";
import { missions } from "../missions";

export function axis(label: string, ...values: (number | string)[]) {
  return {
    control: choice(label, ...values.map(String)),
    values: values.map((v, i) => (typeof v === "number" ? v : i)),
  };
}
type Axis = ReturnType<typeof axis>;
const sources = [...foundations, ...missions];
export function lab(category: Category) {
  return function scenario(
    number: number,
    engine: keyof typeof trials,
    title: string,
    prerequisite: string,
    description: string,
    x: Axis,
    y: Axis,
    goals: [Target, ...Target[]],
    hint: string,
    solution: string,
    reference?: string,
  ) {
    const id = "EXP-" + String(number).padStart(3, "0");
    const source = sources.find((s) => s.id === prerequisite);
    if (!source) throw Error("Unknown foundation " + prerequisite);
    const objective = "Target " + goals.map((g) => g.join(" ")).join(" · ");
    const item = {
      ...define(
        id,
        title,
        "trial-" + engine,
        [prerequisite],
        description,
        [x.control, y.control],
        objective,
        [
          hint,
          "Compare the starter and current values. Meet every target in the same run.",
        ],
        solution,
        reference ?? source.reference,
      ),
      category,
      technology: category + " model",
      difficulty:
        goals.length === 1 ? ("Starter" as const) : ("Intermediate" as const),
      minutes: goals.length === 1 ? 5 : 8,
    };
    return {
      item,
      run: experiment(trials[engine], [x.values, y.values], goals),
    };
  };
}
