import { z } from "zod";
const name = z.string().min(1);
export const levels = ["Beginner", "Intermediate", "Advanced"] as const;
export const control = z
  .object({
    label: name,
    start: z.number().int().nonnegative(),
    max: z.number().int().positive().max(2000),
    options: z.array(name).optional(),
    radio: z.boolean().optional(),
  })
  .refine(
    (c) =>
      (!c.radio || !!c.options) &&
      c.start <= c.max &&
      (!c.options || c.options.length === c.max + 1),
  );
export type Control = z.infer<typeof control>;
export const schema = z.object({
  version: z.literal(1),
  id: name.regex(/^[A-Z]+-\d{3}$/),
  title: name,
  domain: name,
  category: name.optional(),
  topic: name,
  difficulty: z.enum(["Starter", ...levels]),
  minutes: z.number().positive(),
  requires: z.array(name),
  description: name,
  guide: z
    .object({
      concept: name,
      theory: name,
      practical: name,
      level: z.enum(levels),
      order: z.number().int().positive(),
      controls: z.record(name, z.string().trim().min(1)),
      check: name,
    })
    .optional(),
  objective: name,
  modes: z
    .array(z.enum(["Understand", "Experiment", "Break and Fix", "Build"]))
    .min(1),
  adapter: name,
  views: z.array(z.enum(["trace", "metrics"])).min(1),
  controls: z.array(control).min(1),
  question: name,
  hints: z.array(name).min(1),
  solution: name,
  related: z.array(name).optional(),
  technology: name,
  reference: z.url().startsWith("https://"),
});
export type Lesson = z.infer<typeof schema>;
export function validate(items: unknown[], adapters: Record<string, Adapter>) {
  const all = items.map((x) => schema.parse(x)),
    map = new Map(all.map((i) => [i.id, i]));
  if (map.size !== all.length) throw Error("Duplicate ID");
  const done = new Set<string>();
  function visit(id: string, path: string[]) {
    if (path.includes(id)) throw Error("Cycle " + id);
    if (done.has(id)) return;
    const item = map.get(id);
    if (!item || !Object.hasOwn(adapters, item.adapter))
      throw Error("Missing definition or adapter " + id);
    if ((item.domain === "Experiments") !== Boolean(item.guide))
      throw Error("Expected a guide for experiments only " + id);
    const guide = item.guide;
    if (
      guide &&
      (guide.level !== item.difficulty ||
        Object.keys(guide.controls).length !== item.controls.length ||
        item.controls.some((c) => !Object.hasOwn(guide.controls, c.label)))
    )
      throw Error(
        "Experiment guide does not match controls or difficulty " + id,
      );
    const bounds = adapters[item.adapter].limits;
    if (
      bounds &&
      (bounds.length !== item.controls.length ||
        item.controls.some((c, i) => c.max > bounds[i]))
    )
      throw Error("Control contract mismatch " + id);
    if (item.related?.some((link) => !map.has(link)))
      throw Error("Missing related concept " + id);
    item.requires.forEach((p) => visit(p, [...path, id]));
    done.add(id);
  }
  all.forEach((i) => visit(i.id, []));
  return all;
}
export type Metrics = Record<string, number | string>;
export type EventRow = {
  version: 1;
  id: string;
  run: string;
  sequence: number;
  time: number;
  clock: "virtual" | "monotonic";
  source: string;
  type: string;
  description: string;
  payload: Metrics;
  correlation?: string;
  origin: "illustrative" | "simulated" | "observed" | "measured" | "derived";
};
export function trace(
  run: string,
  origin: EventRow["origin"] = "illustrative",
) {
  const rows: EventRow[] = [];
  function add(
    time: number,
    source: string,
    description: string,
    payload: Metrics = {},
    correlation?: string,
  ) {
    if (!Number.isFinite(time) || time < (rows.at(-1)?.time ?? 0))
      throw Error("Time reversal");
    if (rows.length < 300)
      rows.push({
        version: 1,
        id: run + "-" + rows.length,
        run,
        sequence: rows.length,
        time,
        clock:
          origin === "observed" || origin === "measured"
            ? "monotonic"
            : "virtual",
        source,
        type: "step",
        description,
        payload,
        correlation,
        origin,
      });
  }
  return { rows, add };
}
export type Result = {
  comparison?: { key: string; start: number; current: number }[];
  rows: EventRow[];
  metrics: Metrics;
  answer: string;
  code?: string;
  pass?: boolean;
  checks?: Record<string, boolean>;
};
export type Adapter = ((values: number[]) => Result) & {
  limits?: readonly number[];
};
export function validInputs(item: Lesson, values: unknown): values is number[] {
  return (
    Array.isArray(values) &&
    values.length === item.controls.length &&
    item.controls.every(
      (c, i) =>
        Number.isInteger(values[i]) && values[i] >= 0 && values[i] <= c.max,
    )
  );
}
export function execute(item: Lesson, values: number[], adapter: Adapter) {
  if (!validInputs(item, values)) throw Error("Check control ranges");
  return adapter(values);
}
export function evaluate(result: Result, input: string) {
  if (result.pass !== undefined) return result.pass;
  const answer = input.trim().toLowerCase();
  const expected = result.answer.toLowerCase();
  return (
    !!answer &&
    (/^[a-d]{4}$/.test(expected) ? answer.replaceAll(/[,\s]/g, "") : answer) ===
      expected
  );
}
export function recommend(all: Lesson[], passed: string[]) {
  return all.find(
    (i) =>
      !passed.includes(i.id) && i.requires.every((p) => passed.includes(p)),
  );
}

export function assess(checks: Record<string, boolean>) {
  const outcomes = Object.values(checks);
  return { checks, pass: outcomes.length > 0 && outcomes.every(Boolean) };
}
