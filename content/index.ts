import { originals, studies } from "./challenges";
import { experiments } from "./experiments";
import { guides } from "./guides";
import { define, choice } from "./define";
import { foundations } from "./foundations";
import { missions } from "./missions";
import { models } from "../engines/models";
import { repairs } from "../engines/debug";
import { systems } from "../engines/simulation";
import { shop } from "../engines/shop";
import { validate, type Adapter } from "../engines/core";
import { loop } from "../engines/loop";
const implementations = {
  loop,
  ...models,
  ...repairs,
  ...systems,
  ...shop,
};
// Match each positional input to its maximum safe value, independent of lesson presets.
const limits: Record<keyof typeof implementations, number[]> = {
  loop: [1],
  closure: [10, 8, 8],
  promises: [900, 900, 1, 1],
  state: [8, 1],
  effects: [1, 1, 6],
  memo: [10, 1, 2000],
  boundary: [1, 2],
  render: [3, 500, 900],
  cache: [24, 500, 1500, 1],
  balance: [60, 8, 10, 1],
  limit: [25, 20, 2, 1500],
  stale: [2],
  effectLoop: [2],
  race: [3],
  hydration: [2],
  invalidation: [3],
  overload: [6, 80, 1],
  search: [20, 500, 800, 300, 1, 60],
  catalogue: [500, 900, 900, 1, 1, 1, 1],
  productsPrediction: [500, 900, 900, 1, 1, 1, 1],
  sale: [100, 8, 40, 80, 60, 100, 1],
};
export const adapters: Record<string, Adapter> = Object.fromEntries(
  (Object.keys(implementations) as (keyof typeof implementations)[]).map(
    (name) => [
      name,
      Object.assign(implementations[name], { limits: limits[name] }),
    ],
  ),
);
for (const { item, run } of [...studies, ...experiments])
  adapters[item.adapter] = run;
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
    ...foundations,
    ...missions.map((m) => ({
      ...m,
      ...(m.domain === "Experiments"
        ? { guide: guides[m.id], difficulty: guides[m.id]?.level }
        : {}),
      category: m.domain === "Experiments" ? "Full-Stack" : originals[m.id],
    })),
    ...studies.map((s) => s.item),
    ...experiments.map(({ item }) => ({
      ...item,
      guide: guides[item.id],
      difficulty: guides[item.id]?.level,
    })),
  ],
  adapters,
);
