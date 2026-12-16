import { expect, it } from "vitest";
import { compile, expected, observe } from "../engines/program";
import { loop } from "../engines/loop";
it("compiles only supported statements and predicts mixed microtasks FIFO", () => {
  for (const i of [0, 1]) {
    const { code, answer } = loop([i]);
    expect(expected(compile(code!))).toBe(answer);
  }
  expect(
    expected(
      compile('queueMicrotask(() => console.log("Z"));\n' + loop([0]).code),
    ),
  ).toBe("ADZCB");
  for (const v of [
    "",
    "a".repeat(641),
    'console.log("A")\n'.repeat(9),
    'fetch("url")',
    'console.log("a")',
    'console.log("A");other()',
  ])
    expect(() => compile(v)).toThrow();
});
it("validates observations before awarding a build", () => {
  const program = compile(
    'console.log("D")\nconsole.log("A")\nqueueMicrotask(() => console.log("B"))\nsetTimeout(() => console.log("C"), 0)',
  );
  const good = program.map((_, index) => ({ index, ms: index }));
  expect(observe(program, good).goal).toBe(true);
  expect(observe(compile(loop([0]).code!), good).goal).toBe(false);
  for (const bad of [
    null,
    good.slice(1),
    good.with(2, good[1]),
    good.with(1, { index: 4, ms: 1 }),
    good.with(3, { index: 3, ms: 1 }),
  ])
    expect(() => observe(program, bad)).toThrow();
});
