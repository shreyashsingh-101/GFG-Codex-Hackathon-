import { assess, type Adapter, type Metrics, type Result } from "./core";
import { model, models } from "./models";
import { systems } from "./simulation";
import { shop } from "./shop";

// Each trial takes two parameters. All other workload settings are fixed.
type Trial = (x: number, y: number) => Result;
function scoped(
  engine: Adapter,
  inputs: (x: number, y: number) => number[],
): Trial {
  return (x, y) => engine(inputs(x, y));
}
function sequence(
  name: string,
  run: (
    x: number,
    y: number,
    step: Parameters<Parameters<typeof model>[1]>[1],
  ) => Metrics,
): Trial {
  const engine = model(name, ([x, y], step) => ({
    answer: "",
    metrics: run(x, y, step),
  }));
  return (x, y) => engine([x, y]);
}
const reads = (
  network: number,
  a: number,
  b: number,
  client: number,
  parallel: number,
  stream: number,
  warm = 0,
) => shop.catalogue([network, a, b, client, parallel, stream, warm]);

export const trials = {
  counters: scoped(models.closure, (x, y) => [2, x, y]),
  overlap: scoped(models.promises, (b, parallel) => [240, b, parallel, 0]),
  failure: scoped(models.promises, (a, parallel) => [a, 500, parallel, 1]),
  chunks: sequence("chunks", (size, yieldTask, step) => {
    let busy = 0,
      peak = 0,
      turns = 1;
    for (let i = 0; i < 24; i += size) {
      const count = Math.min(24 - i, size);
      busy += count * 2;
      peak = Math.max(peak, busy);
      step("Script", "Price the next group", { Items: count, "Busy ms": busy });
      if (i + count < 24) {
        step(
          "Browser",
          yieldTask ? "Yield to another task" : "Continue in a microtask",
        );
        if (yieldTask) {
          turns++;
          busy = 0;
        }
      }
    }
    return { "Longest turn ms": peak, Turns: turns };
  }),
  requests: sequence("requests", (workers, order, step) => {
    const durations = [20, 40, 100, 140],
      ends = Array<number>(workers).fill(0);
    if (order) durations.reverse();
    for (const duration of durations) {
      const start = Math.min(...ends),
        index = ends.indexOf(start);
      ends[index] += duration;
      step("Worker " + (index + 1), "Assign carrier lookup", {
        start,
        duration,
        finish: ends[index],
      });
    }
    return { "Finish ms": Math.max(...ends), Workers: workers };
  }),
  prefix: scoped(shop.search, (delay, gap) => [1, gap, delay, 40, 0, 20]),
  retry: sequence("retry", (base, backoff, step) => {
    let time = 0,
      attempts = 1;
    while (time < 250 && attempts < 5) {
      step("Fetch", "Service unavailable", {
        Attempt: attempts,
        "At ms": time,
      });
      time += base * (backoff ? 2 ** (attempts - 1) : 1);
      attempts++;
    }
    step("Fetch", time >= 250 ? "Quote received" : "Out of attempts", {
      "At ms": time,
    });
    return {
      Attempts: attempts,
      Received: Number(time >= 250),
      "Elapsed ms": time,
    };
  }),
  unique: sequence("unique", (normalise, unique, step) => {
    const sent: string[] = [];
    for (const sku of ["hat", "HAT", "bag", "hat", "Bag"]) {
      const key = normalise ? sku.toLowerCase() : sku;
      const send = !unique || !sent.includes(key);
      if (send) sent.push(key);
      step("Lookup", send ? "Dispatch" : "Reuse pending lookup", {
        sku,
        key,
        Requests: sent.length,
      });
    }
    return { Requests: sent.length };
  }),
  race: sequence("race", (timeout, cancel, step) => {
    step("Search", "Dispatch suggestion lookup", { "At ms": 0 });
    const ok = timeout >= 180;
    step("Caller", ok ? "Use results" : "Show fallback", {
      "At ms": Math.min(180, timeout),
    });
    if (!ok)
      step("Fetch", cancel ? "Abort work" : "Finish unused response", {
        "At ms": cancel ? timeout : 180,
      });
    return {
      "UI wait ms": Math.min(timeout, 180),
      "Wasted ms": ok || cancel ? 0 : 180 - timeout,
    };
  }),
  money: sequence("money", (round, refund, step) => {
    let cents = 0;
    for (const price of [0.29, 0.57, -0.1]) {
      const delta =
        price < 0 && !refund
          ? 0
          : round
            ? Math.round(price * 100)
            : Math.trunc(price * 100);
      cents += delta;
      step("Cart", "Convert line to cents", { price, delta, cents });
    }
    return { Cents: cents };
  }),

  quantity: scoped(models.state, (n, fn) => [n, fn]),
  timers: scoped(models.effects, (dep, clean) => [dep, clean, 4]),
  memo: scoped(models.memo, (stable, work) => [6, stable, work]),
  rerenders: sequence("rerenders", (local, stable, step) => {
    let rows = 8;
    step("Grid", "Mount eight products", { rows });
    for (let i = 0; i < 4; i++) {
      rows += local ? 0 : stable ? 1 : 8;
      step("React", "Toggle one favourite", {
        Click: i + 1,
        "Row renders": rows,
      });
    }
    return { "Row renders": rows };
  }),
  identity: sequence("identity", (keyed, rotate, step) => {
    const ids = ["hat", "bag", "mug", "pen"];
    const next = ids.slice(rotate).concat(ids.slice(0, rotate));
    let wrong = 0;
    next.forEach((id, i) => {
      const owner = keyed ? id : ids[i];
      if (owner !== id) wrong++;
      step("List", "Reconcile " + id, { Draft: owner, wrong });
    });
    return { "Misplaced drafts": wrong };
  }),
  batches: sequence("batches", (perClick, fn, step) => {
    let count = 0,
      commits = 0;
    for (let i = 0; i < 6; i += perClick) {
      const n = Math.min(perClick, 6 - i);
      count += fn ? n : 1;
      commits++;
      step("React", "Commit cart click", { updates: n, count, commits });
    }
    return { Count: count, Commits: commits };
  }),
  draft: sequence("draft", (key, reset, step) => {
    let draft = "",
      lost = 0,
      leaks = 0;
    for (const [buyer, tab] of [
      ["A", "cart"],
      ["A", "delivery"],
      ["B", "delivery"],
    ]) {
      const change = buyer === "B";
      if (draft && (key === 2 || (key === 1 && change) || reset)) draft = "";
      if (!change && tab === "delivery" && !draft) lost++;
      if (change && draft) leaks++;
      step("Form", "Open " + tab, { buyer, Draft: draft || "Empty" });
      draft = buyer + " note";
    }
    return { Leaks: leaks, "Lost edits": lost };
  }),
  derived: sequence("derived", (duringRender, batch, step) => {
    let commits = 1,
      stale = 0;
    for (let i = 0; i < 6; i += batch) {
      commits++;
      step(
        "Render",
        duringRender ? "Compute total during render" : "Commit previous total",
        { commits },
      );
      if (!duringRender) {
        stale++;
        commits++;
        step("Effect", "Commit corrected total", { commits });
      }
    }
    return { Commits: commits, "Stale frames": stale };
  }),
  chat: sequence("chat", (stable, cleanup, step) => {
    let open = 0,
      setups = 0;
    for (const [i, room] of ["hat", "hat", "hat", "bag", "bag"].entries()) {
      if (!i || !stable || i === 3) {
        if (cleanup) open = 0;
        setups++;
        open++;
        step("Effect", "Connect " + room, { open, setups });
      } else step("Render", "Keep connection", { room });
    }
    if (cleanup) open = 0;
    step("Unmount", "Leave chat", { open });
    return { Connections: setups, Remaining: open };
  }),
  optimistic: sequence("optimistic", (rollback, price, step) => {
    let total = 100;
    step("Cart", "Save confirmed balance", { total });
    total += price;
    step("React", "Show pending add", { total });
    total += 20;
    step("Server", "Confirm a separate item", { total });
    total = rollback === 0 ? 100 : rollback === 1 ? total - price : total;
    step("Server", "Reject pending add", { total });
    return { Total: total };
  }),

  shell: (client, stream) => reads(120, 240, 360, client, 0, stream),
  critical: (parallel, client) => reads(150, 350, 500, client, parallel, 0),
  firstProduct: (parallel, stream) => reads(100, 150, 600, 0, parallel, stream),
  inventory: (parallel, stream) => reads(90, 650, 120, 0, parallel, stream),
  warm: (cache, client) => reads(140, 240, 300, client, 1, 0, cache),
  distance: (network, client) => reads(network, 200, 400, client, 1, 1),
  chunk: sequence("chunk", (boundary, lazy, step) => {
    let size = 0;
    for (const [name, kb] of [
      ["Cart", 12],
      ["Gallery", 36],
      ["Static copy", 20],
    ] as const) {
      const include =
        name === "Cart" || (name === "Gallery" ? !lazy : !boundary);
      if (include) size += kb;
      step("Bundle", include ? "Include module" : "Omit from first load", {
        name,
        kb,
        "Initial KB": size,
      });
    }
    return { "Initial KB": size };
  }),
  freshness: sequence("freshness", (ttl, rebuild, step) => {
    let next = ttl,
      ready = Infinity,
      stale = 0;
    for (const time of [0, 25, 40, 55, 80]) {
      if (time >= ready) {
        next = ready + ttl;
        ready = Infinity;
      }
      const old = time >= next;
      if (old) {
        stale++;
        if (ready === Infinity) ready = time + rebuild;
      }
      step("Page", old ? "Serve stale snapshot" : "Serve fresh snapshot", {
        Second: time,
        "Expires at": next,
        stale,
      });
    }
    return { "Stale hits": stale };
  }),
  hydrate: sequence("hydrate", (source, delay, step) => {
    const server = "USD",
      first = source ? "USD" : "INR";
    step("HTML", "Render public price", { Currency: server });
    step("Client", "First render", { Currency: first });
    step("Effect", "Apply local preference", {
      Currency: "INR",
      "At ms": delay,
    });
    return { Mismatches: Number(first !== server), "Preference ms": delay };
  }),
  waterfall: (parallel, stock) => reads(80, 300, stock, 0, parallel, 1),

  expiry: scoped(systems.cache, (ttl, gap) => [10, gap, ttl, 0]),
  invalidation: scoped(systems.cache, (ttl, invalidate) => [
    12,
    100,
    ttl,
    invalidate,
  ]),
  spacing: scoped(systems.cache, (gap, invalidate) => [
    8,
    gap,
    400,
    invalidate,
  ]),
  capacity: scoped(systems.balance, (servers, cap) => [30, servers, cap, 0]),
  outage: scoped(systems.balance, (servers, cap) => [24, servers, cap, 1]),
  queue: scoped(systems.balance, (servers, cap) => [18, servers, cap, 0]),
  edge: scoped(systems.limit, (algorithm, gap) => [8, 8, algorithm, gap]),
  refill: scoped(systems.limit, (capacity, gap) => [10, capacity, 2, gap]),
  sliding: scoped(systems.limit, (gap, capacity) => [6, capacity, 1, gap]),
  pool: scoped(shop.overload, (servers, cache) => [servers, 80, cache]),

  collapse: scoped(shop.search, (cache, delay) => [
    12,
    120,
    delay,
    60,
    cache,
    10,
  ]),
  backlog: scoped(shop.search, (delay, capacity) => [
    6,
    100,
    delay,
    30,
    0,
    capacity,
  ]),
  latency: (parallel, client) => reads(180, 320, 460, client, parallel, 1),
  presale: scoped(shop.sale, (servers, db) => [80, servers, 10, db, 80, 80, 0]),
  atomic: scoped(shop.sale, (unsafe, rate) => [
    40,
    3,
    10,
    30,
    17,
    rate,
    unsafe,
  ]),
  gate: scoped(shop.sale, (rate, servers) => [
    90,
    servers,
    10,
    30,
    80,
    rate,
    0,
  ]),
  tail: scoped(shop.sale, (cap, db) => [60, 3, cap, db, 40, 60, 0]),
} satisfies Record<string, Trial>;

export type Target = readonly [
  metric: string,
  relation: "≤" | "=" | "≥",
  limit: number,
];
export function experiment(
  engine: Trial,
  axes: [number[], number[]],
  targets: Target[],
): Adapter {
  const [xs, ys] = axes;
  const baseline = engine(xs[0], ys[0]).metrics;
  const run: Adapter = ([i, j]) => {
    const { rows, metrics, code } = engine(xs[i], ys[j]);
    const checks: Record<string, boolean> = {};
    for (const [key, relation, limit] of targets) {
      const actual = metrics[key];
      if (typeof actual !== "number" || !Number.isFinite(actual))
        throw Error("Invalid trial metric: " + key);
      checks[key + " " + relation + " " + limit] =
        relation === "≤"
          ? actual <= limit
          : relation === "≥"
            ? actual >= limit
            : actual === limit;
    }
    return {
      rows,
      metrics,
      code,
      answer: "",
      ...assess(checks),
      comparison: targets.map(([key]) => ({
        key,
        start: Number(baseline[key]),
        current: Number(metrics[key]),
      })),
    };
  };
  run.limits = [xs.length - 1, ys.length - 1];
  return run;
}
