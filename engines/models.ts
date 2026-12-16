import { trace, type Metrics, type Adapter } from "./core";
export function model(
  id: string,
  run: (
    v: number[],
    step: (source: string, description: string, payload?: Metrics) => void,
  ) => { answer: string; metrics: Metrics; code?: string; pass?: boolean },
): Adapter {
  return (values) => {
    const { rows, add } = trace(id + "-" + values.join("-"));
    const result = run(values, (s, d, p) => add(rows.length, s, d, p));
    return { ...result, rows };
  };
}
export const models = {
  closure: model("closure", ([initial, n, m], step) => {
    const factory = () => {
      let value = initial;
      return () => ++value;
    };
    const a = factory(),
      b = factory();
    let A = initial,
      B = initial;
    step("Factory", "Create independent lexical environments", { A, B });
    for (let i = 0; i < n; i++) {
      A = a();
      step("scope A", "increment A", { A, B });
    }
    for (let i = 0; i < m; i++) {
      B = b();
      step("scope B", "increment B", { A, B });
    }
    return {
      answer: String(A),
      metrics: { A, B },
      code:
        "function counter(value) {\n  return () => ++value\n}\nconst A = counter(" +
        initial +
        "), B = counter(" +
        initial +
        ")",
    };
  }),
  promises: model("promises", ([a, b, parallel, fail], step) => {
    const total = parallel ? Math.max(a, b) : fail ? a : a + b;
    step("Caller", "0 ms · A pending" + (parallel ? ", B pending" : ""));
    if (parallel && b < a) step("B", b + " ms · fulfilled");
    step("A", a + " ms · " + (fail ? "rejected → catch" : "fulfilled"));
    if (!parallel && !fail) step("Caller", a + " ms · start B");
    if ((parallel && b >= a) || (!parallel && !fail))
      step("B", (parallel ? b : a + b) + " ms · fulfilled");
    return {
      answer: String(total),
      metrics: {
        "Last settled ms": total,
        "Caller settles ms": fail ? a : total,
        Sequential: fail ? a : a + b,
        Concurrent: Math.max(a, b),
      },
      code: parallel ? "await Promise.all([A(), B()])" : "await A()\nawait B()",
    };
  }),
  state: model("state", ([n, fn], step) => {
    let count = 0;
    step("Render", "Snapshot count = 0");
    for (let i = 0; i < n; i++) {
      count = fn ? count + 1 : 1;
      step("Queue", fn ? "Apply updater" : "Replace with snapshot + 1", {
        Pending: count,
        Snapshot: 0,
      });
    }
    step("Commit", "Finish handler", { count });
    return {
      answer: String(count),
      metrics: { count, Commits: n ? 2 : 1, Direct: n ? 1 : 0, Functional: n },
      code:
        "// One click, repeat " +
        n +
        " times\n" +
        (fn ? "setCount(c => c + 1)" : "setCount(count + 1)"),
    };
  }),
  effects: model("effects", ([dep, clean, n], step) => {
    let timers: number[] = [];
    for (let i = 0; i <= n; i++) {
      step("React", i ? "Update product " + i : "Mount product 0");
      if (!i || dep) {
        if (i && clean) {
          timers = [];
          step("Cleanup", "Clear old timer");
        }
        timers.push(i);
        step("Effect", "Subscribe", { Captures: timers.join(", ") });
      }
    }
    if (clean) timers = [];
    step("Unmount", clean ? "Clear current timer" : "No cleanup");
    return {
      answer: String(timers.length),
      metrics: { "Active after unmount": timers.length },
      code:
        "useEffect(() => {\n const id = setInterval(() => log(product), 1000)" +
        (clean ? "\n return () => clearInterval(id)" : "") +
        "\n}, " +
        (dep ? "[product]" : "[]") +
        ")",
    };
  }),
  memo: model("memo", ([n, stable, work], step) => {
    for (let i = 0; i <= n; i++)
      step("Parent", "Render " + (i + 1), {
        Plain: i + 1,
        Memo: stable ? 1 : i + 1,
      });
    return {
      answer: String(stable ? 1 : n + 1),
      metrics: {
        "Plain operations": (n + 1) * work,
        "Memo operations": (stable ? 1 : n + 1) * work,
      },
    };
  }),
  boundary: model("boundary", ([client, op], step) => {
    const valid = op === 2 || client === op;
    step("Server", "Shop → Product", {
      Product: client ? "Client boundary" : "Server",
    });
    step(
      "Product",
      [
        "Read server-only inventory",
        "Register click handler",
        "Receive serializable price",
      ][op],
      { Allowed: valid ? "yes" : "no" },
    );
    return {
      answer: valid ? "yes" : "no",
      metrics: { Placement: valid ? "Valid" : "Invalid" },
    };
  }),
  render: model("render", ([strategy, latency, source], step) => {
    const ms = [2 * latency + source, latency + source, latency, latency][
      strategy
    ];
    step("Browser", "Request document");
    if (strategy === 1) step("Server", "Read inventory · " + source + " ms");
    step(
      "HTML",
      (strategy === 0 ? latency : ms) +
        " ms · " +
        (strategy === 0 ? "Shell" : "Products"),
    );
    step("Client", "Hydrate interactive controls (zero cost assumed)");
    if (strategy === 0) step("Browser", "Fetch data → " + ms + " ms");
    if (strategy === 3)
      step("Server", "Stale page served, refresh in background");
    return {
      answer: String(ms),
      metrics: {
        "CSR ms": 2 * latency + source,
        "SSR ms": latency + source,
        "Static ms": latency,
        "ISR hit ms": latency,
      },
    };
  }),
};
