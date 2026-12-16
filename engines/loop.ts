import { trace, type Adapter } from "./core";
export const loop: Adapter = ([flip]) => {
  const { rows, add } = trace("loop" + flip);
  const [task, micro] = flip ? ["C", "B"] : ["B", "C"];
  let output = "";
  function step(stack: string, queue = "", tasks = "") {
    add(rows.length, "Browser", stack, {
      Stack: stack,
      Microtasks: queue || "—",
      Timers: tasks || "—",
      Output: output,
    });
  }
  output = "A";
  step("script → log A");
  step("script → setTimeout", "", task);
  step("script → then", micro, task);
  output += "D";
  step("script → log D", micro, task);
  step("empty", micro, task);
  output += micro;
  step("promise → log " + micro, "", task);
  output += task;
  step("timer → log " + task);
  return {
    rows,
    metrics: { Output: output, Microtasks: 1, Timers: 1 },
    answer: output,
    code: `console.log("A")
setTimeout(() => console.log("${task}"), 0)
Promise.resolve().then(() => console.log("${micro}"))
console.log("D")`,
  };
};
