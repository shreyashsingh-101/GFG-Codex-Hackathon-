import type { Category } from "../challenges/case";
import { choice, define } from "../define";
import { experiment, trials, type Target } from "../../engines/experiments";

export function axis(label: string, ...values: (number | string)[]) {
  return {
    control: choice(label, ...values.map(String)),
    values: values.map((v, i) => (typeof v === "number" ? v : i)),
  };
}
type Axis = ReturnType<typeof axis>;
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
  ) {
    const id = "EXP-" + String(number).padStart(3, "0");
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
      ),
      category,
      technology: category + " model",
      minutes: goals.length === 1 ? 5 : 8,
    };
    return {
      item,
      run: experiment(trials[engine], [x.values, y.values], goals),
    };
  };
}
