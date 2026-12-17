import { validInputs, type Lesson } from "./core";
type Practice = {
  attempts: number;
  last: "correct" | "retry";
  independent: number[][];
};
export type Progress = {
  passed: string[];
  recent: string[];
  values: Record<string, number[]>;
  practice: Record<string, Practice>;
};
export const empty: Progress = {
  passed: [],
  recent: [],
  values: {},
  practice: {},
};
export type Activity = {
  item: Lesson;
  values: number[];
  outcome?: "retry" | "guided" | "independent";
};
export function record(
  p: Progress,
  { item, values, outcome }: Activity,
): Progress {
  if (!validInputs(item, values)) throw Error("Invalid settings");
  const id = item.id;
  const next = {
    ...p,
    recent: [id, ...p.recent.filter((i) => i !== id)],
    values: { ...p.values, [id]: values },
  };
  if (!outcome) return next;
  const prev = p.practice[id];
  const independent = prev?.independent ?? [];
  const add =
    outcome === "independent" &&
    independent.length < 2 &&
    !independent.some((v) => v.join() === values.join());
  next.practice = {
    ...p.practice,
    [id]: {
      attempts: (prev?.attempts ?? 0) + 1,
      last: outcome === "retry" ? "retry" : "correct",
      independent: add ? [...independent, values] : independent,
    },
  };
  if (outcome !== "retry" && !p.passed.includes(id))
    next.passed = [...p.passed, id];
  return next;
}
export function skill(p: Progress, id: string) {
  const a = p.practice[id];
  if (a?.last === "retry") return "Needs practice";
  if (!p.passed.includes(id))
    return a || p.recent.includes(id) ? "Exploring" : "New";
  return a?.independent.length === 2
    ? "Mastered"
    : a?.independent.length
      ? "Demonstrated"
      : "Passed";
}
// Read only known records. Preserve legacy passes without inventing past attempts.
export function restore(raw: unknown, items: Lesson[]): Progress {
  const p = (raw ?? {}) as Partial<Progress>;
  const known = (a: unknown) =>
    Array.isArray(a)
      ? [...new Set<string>(a.filter((x) => items.some((i) => i.id === x)))]
      : [];
  const safe: Progress = {
    passed: known(p.passed),
    recent: known(p.recent),
    values: {},
    practice: {},
  };
  for (const item of items) {
    const v = p.values?.[item.id];
    if (validInputs(item, v)) safe.values[item.id] = v;
    const a = p.practice?.[item.id];
    if (
      !a ||
      !Number.isSafeInteger(a.attempts) ||
      a.attempts < 1 ||
      !["correct", "retry"].includes(a.last) ||
      !Array.isArray(a.independent)
    )
      continue;
    const independent = a.independent
      .slice(0, 2)
      .filter((v) => validInputs(item, v));
    if (
      independent.length === 2 &&
      independent[0].join() === independent[1].join()
    )
      independent.pop();
    safe.practice[item.id] = {
      attempts: a.attempts,
      last: a.last,
      independent,
    };
  }
  return safe;
}

// Merge attempts made without a database into the last durable snapshot.
// The caller is responsible for applying a batch exactly once.
export function combine(previous: Progress, delta: Progress): Progress {
  const practice = { ...previous.practice };
  for (const [id, incoming] of Object.entries(delta.practice)) {
    const before = practice[id];
    const independent = [...(before?.independent ?? [])];
    for (const values of incoming.independent) {
      if (
        independent.length < 2 &&
        !independent.some((v) => v.join() === values.join())
      )
        independent.push(values);
    }
    practice[id] = {
      last: incoming.last,
      attempts: Math.min(
        Number.MAX_SAFE_INTEGER,
        (before?.attempts ?? 0) + incoming.attempts,
      ),
      independent,
    };
  }
  return {
    passed: [...new Set([...previous.passed, ...delta.passed])],
    recent: [...new Set([...delta.recent, ...previous.recent])],
    values: { ...previous.values, ...delta.values },
    practice,
  };
}
