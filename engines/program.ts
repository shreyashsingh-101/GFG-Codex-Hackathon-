import { trace } from "./core";
import { z } from "zod";
const operations = ["sync", "promise", "microtask", "timer"] as const;
type Operation = (typeof operations)[number];
export type Command = { kind: Operation; letter: string };
const forms: Record<Operation, RegExp> = {
  sync: /^console\.log\("([A-Z])"\)$/,
  promise: /^Promise\.resolve\(\)\.then\(\(\)=>console\.log\("([A-Z])"\)\)$/,
  microtask: /^queueMicrotask\(\(\)=>console\.log\("([A-Z])"\)\)$/,
  timer: /^setTimeout\(\(\)=>console\.log\("([A-Z])"\),0\)$/,
};
export function compile(source: string): Command[] {
  if (source.length > 640) throw Error("Use at most 640 characters.");
  const lines = source.trim().split("\n");
  if (!source.trim() || lines.length > 8)
    throw Error("Use one to eight statements.");
  return lines.map((line, i) => {
    const compact = line
      .trim()
      .replace(/;$/, "")
      .replace(/\s*(=>|[(),])\s*/g, "$1");
    for (const kind of operations) {
      const match = forms[kind].exec(compact);
      if (match) return { kind, letter: match[1] };
    }
    throw Error(
      "Line " +
        (i + 1) +
        " must use a supported statement and one uppercase letter in double quotes.",
    );
  });
}
export function expected(program: Command[]) {
  return [["sync"], ["promise", "microtask"], ["timer"]]
    .flatMap((group) => program.filter((c) => group.includes(c.kind)))
    .map((c) => c.letter)
    .join("");
}
const result = z
  .array(
    z
      .object({
        index: z.number().int().nonnegative(),
        ms: z.number().nonnegative(),
      })
      .strict(),
  )
  .min(1)
  .max(8);
export function observe(program: Command[], raw: unknown) {
  const data = result.parse(raw);
  const seen = new Set<number>();
  const { rows, add } = trace("worker", "observed");
  if (data.length !== program.length) throw Error("Incomplete output");
  for (const { index, ms } of data) {
    if (!program[index] || seen.has(index)) throw Error("Unexpected callback");
    seen.add(index);
    const { kind, letter } = program[index];
    add(ms, kind, letter, { index });
  }
  const output = rows.map((r) => r.description).join("");
  const goal =
    output === "DABC" &&
    program.some((c) => c.kind === "timer") &&
    program.some((c) => c.kind === "promise" || c.kind === "microtask") &&
    program.some((c) => c.kind === "sync");
  return { rows, output, goal };
}
