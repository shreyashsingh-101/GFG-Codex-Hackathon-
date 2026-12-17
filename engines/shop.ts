import { assess } from "./core";
import { clock, simulation, limit } from "./simulation";
function percent(n: number, total: number) {
  return Math.round((100 * n) / (total || 1));
}
function search(
  v: number[],
  add: Parameters<Parameters<typeof simulation>[1]>[1],
) {
  const [users, interval, delay, latency, cache, capacity] = v;
  const sim = clock(),
    seen = new Set<string>(),
    queue: number[] = [];
  let requests = 0,
    hits = 0,
    queries = 0,
    peak = 0,
    rejected = 0,
    finish = 0;
  const word = "orbit";
  for (let u = 0; u < users; u++) {
    const start = Math.floor(sim.random() * 50);
    for (let i = 0; i < word.length; i++) {
      const time = start + i * interval,
        key = word.slice(0, i + 1),
        id = u + "-" + i;
      const send = i === 4 || delay <= interval;
      sim.at(time, () =>
        add(
          time,
          "React",
          "Input “" + key + "”",
          {
            User: u + 1,
            State: key,
            Timer: send ? "send after delay" : "superseded",
          },
          id,
        ),
      );
      if (!send) continue;
      const t = time + delay + latency;
      sim.at(time + delay, () => {
        requests++;
        add(time + delay, "Network", "GET " + key, { requests }, id);
      });
      sim.at(t, () => {
        if (cache && seen.has(key)) {
          hits++;
          add(t, "Cache", "Hit " + key, { hits }, id);
          return;
        }
        while (queue.length && queue[0] <= t) queue.shift();
        if (!capacity) {
          rejected++;
          add(t, "API", "Offline", { rejected }, id);
          return;
        }
        const done = Math.max(t, finish) + 1000 / capacity;
        finish = done;
        queue.push(done);
        peak = Math.max(peak, queue.length - 1);
        queries++;
        if (cache) seen.add(key);
        add(
          t,
          "DB",
          "Schedule lookup " + key,
          { Waiting: queue.length - 1, queries, "Done ms": Math.ceil(done) },
          id,
        );
      });
    }
  }
  sim.run();
  if (!users) add(0, "Client", "No traffic");
  return {
    Inputs: users * 5,
    Requests: requests,
    Hits: hits,
    Misses: requests - hits,
    Queries: queries,
    "Peak queue": peak,
    "Busy %": percent(queries * 1000, finish * capacity),
    Rejected: rejected,
  };
}
function burst(
  v: number[],
  add: Parameters<Parameters<typeof simulation>[1]>[1],
) {
  const [n, servers, cap, db, rate] = v;
  const admit = limit(0, rate),
    dist = Array<number>(servers).fill(0),
    latencies: number[] = [];
  let rejected = 0,
    admitted = 0;
  const throughput = Math.min(servers * cap, db);
  for (let i = 0; i < n; i++) {
    if (!admit(0) || !throughput) {
      rejected++;
      continue;
    }
    const server = admitted % servers;
    dist[server]++;
    admitted++;
  }
  const peak = Math.max(0, admitted - throughput);
  add(0, "Gateway", "Burst → limiter → round robin", {
    admitted,
    rejected,
    Distribution: dist.join(" / ") || "offline",
    Waiting: peak,
  });
  for (let i = 0; i < admitted; i++) {
    const ms = (1 + Math.floor(i / throughput)) * 1000;
    latencies.push(ms);
  }
  const rounds = latencies.at(-1)! / 1000 || 0;
  return {
    latencies,
    throughput,
    Rejected: rejected,

    "Peak queue": peak,
    "Server %": percent(admitted, rounds * servers * cap),
    "DB %": percent(admitted, rounds * db),
    "p50 ms": latencies[Math.ceil(admitted * 0.5) - 1] ?? 0,
    "p95 ms": latencies[Math.ceil(admitted * 0.95) - 1] ?? 0,
  };
}
export function sale(v: number[], add: Parameters<typeof burst>[1]) {
  const [n, servers, cap, db, stock, rate, unsafe] = v;
  const { throughput, latencies, ...metrics } = burst(
    [n, servers, cap, db, rate],
    add,
  );
  let sold = 0;
  latencies.forEach((ms, i) => {
    // A snapshot batch reads the prior total once. Atomic purchases see each decrement.
    const success =
      (unsafe ? Math.floor(i / throughput) * throughput : sold) < stock;
    if (success) sold++;
    add(
      ms,
      "DB",
      success ? "Purchase committed" : "Sold out",
      {
        sold,
        Remaining: stock - sold,
        Waiting: Math.max(0, latencies.length - (ms / 1000 + 1) * throughput),
      },
      String(i),
    );
  });
  return {
    ...metrics,
    Sold: sold,
    "Sold out": latencies.length - sold,
    Oversold: Math.max(0, sold - stock),
  };
}
export function waterfall(
  v: number[],
  add: Parameters<Parameters<typeof simulation>[1]>[1],
) {
  const [network, a, b, client, parallel, stream, cache] = v;
  const first = cache ? 0 : a,
    second = cache ? 0 : b,
    offset = network * (client ? 2 : 1);
  const A = offset + first,
    B = offset + (parallel ? 0 : first) + second,
    end = Math.max(A, B),
    sim = clock();
  const shell = client || stream ? network : end;
  add(0, "Browser", "Request catalogue", { Cache: cache ? "Warm" : "Cold" });
  sim.at(shell, () =>
    add(shell, "HTML", "Shell visible", {
      Fallback: shell < end ? "Loading" : "Ready",
    }),
  );
  for (const [name, start, done] of [
    ["Products", offset, A],
    ["Stock", B - second, B],
  ] as const) {
    sim.at(start, () =>
      add(start, name, cache ? "Cache hit" : "Start read (offset)", {
        Duration: done - start,
      }),
    );
    sim.at(done, () =>
      add(done, name, "Data ready", { Visible: stream ? done : end }),
    );
    const visible = stream ? done : end;
    sim.at(visible, () => add(visible, name, "Content visible"));
  }
  sim.run();
  return {
    "Shell ms": shell,
    "Products ms": stream ? A : end,
    "Stock ms": stream ? B : end,
    "Full ms": end,
  };
}
export const shop = {
  productsPrediction: simulation("productsPrediction", (v, add) => {
    const metrics = waterfall(v, add);
    return { metrics, answer: String(metrics["Products ms"]) };
  }),
  search: simulation("search", (v, add) => {
    const m = search(v, add),
      base = search(v.with(2, 0), () => {});
    return {
      metrics: {
        ...m,
        "Direct requests": base.Requests,
        "Direct queries": base.Queries,
      },
      answer: "",
      ...assess({
        "At least five shoppers": v[0] >= 5,
        "One request per shopper": m.Requests === v[0],
        "At most one database query": m.Queries <= 1,
        "No rejected requests": !m.Rejected,
      }),
    };
  }),
  catalogue: simulation("catalogue", (v, add) => {
    const m = waterfall(v, add),
      baseline = waterfall([...v.slice(0, 3), 1, 0, 0, v[6]], () => {});
    return {
      metrics: { ...m, "Client serial ms": baseline["Full ms"] },
      answer: "",
      ...assess({
        "Cold data sources": !v[6],
        "Each delay at least 100 ms": v.slice(0, 3).every((n) => n >= 100),
        "Faster than client serial": m["Full ms"] < baseline["Full ms"],
        "Shell visible before completion": m["Shell ms"] < m["Full ms"],
      }),
    };
  }),
  sale: simulation("sale", (v, add) => {
    const m = sale(v, add),
      base = sale(v.with(1, 1), () => {});
    return {
      metrics: { ...m, "Single p95 ms": base["p95 ms"] },
      answer: "",
      ...assess({
        "At least 50 buyers": v[0] >= 50,
        "Reserve 25 units atomically": v[4] === 25 && v[6] === 0,
        "Sell all stock without overselling": m.Sold === v[4] && !m.Oversold,
        "p95 at most 2 seconds": m["p95 ms"] <= 2000,
        "No rejections": m.Rejected === 0,
      }),
    };
  }),
  overload: simulation("overload", ([servers, rate, cache], add) => {
    const { latencies, throughput, ...metrics } = burst(
      [80, servers, 10, cache ? 40 : 20, rate],
      add,
    );
    latencies.forEach((ms, i) =>
      add(
        ms,
        "API",
        "Read complete",
        {
          Served: i + 1,
          Waiting: Math.max(0, latencies.length - (ms / 1000 + 1) * throughput),
        },
        String(i),
      ),
    );
    return {
      metrics: { ...metrics, Served: latencies.length },
      answer: "",
      ...assess({
        "Serve 60 or more reads": latencies.length >= 60,
        "p95 at most 2 seconds": metrics["p95 ms"] <= 2000,
        "Four servers or fewer": servers <= 4,
      }),
    };
  }),
};
