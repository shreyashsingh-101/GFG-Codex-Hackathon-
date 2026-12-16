import { trace, type Adapter, type Metrics } from "./core";
export function clock(seed = 42) {
  let now = 0,
    scheduled = 0,
    state = seed;
  const events: { time: number; fn: () => void }[] = [];
  function step() {
    const event = events.shift();
    if (!event) return false;
    now = event.time;
    event.fn();
    return true;
  }
  return {
    get now() {
      return now;
    },
    get pending() {
      return events.length;
    },
    random() {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 2 ** 32;
    },
    at(time: number, fn: () => void) {
      if (!Number.isFinite(time) || time < now)
        throw Error("Invalid schedule time");
      if (scheduled >= 1000) throw Error("Run budget exceeded");
      scheduled++;
      // Insert after all equal timestamps, including when scheduled by a callback.
      const index = events.findLastIndex((e) => e.time <= time) + 1;
      events.splice(index, 0, { time, fn });
    },
    step,
    run() {
      while (events.length) step();
    },
    reset() {
      events.length = 0;
      scheduled = now = 0;
      state = seed;
    },
  };
}
export function simulation(
  name: string,
  run: (
    v: number[],
    add: ReturnType<typeof trace>["add"],
  ) => { metrics: Metrics; answer: string; pass?: boolean },
): Adapter {
  return (v) => {
    const { rows, add } = trace(name + "-" + v.join("-"), "simulated");
    const result = run(v, add);
    return { ...result, rows };
  };
}
export function limit(algorithm: number, max: number) {
  let window = -1,
    count = 0,
    tokens = max,
    last = 0;
  const recent: number[] = [];
  return (t: number) => {
    if (algorithm === 0) {
      if (Math.floor(t / 1000) !== window) {
        window = Math.floor(t / 1000);
        count = 0;
      }
      return ++count <= max;
    }
    if (algorithm === 1) {
      while (recent.length && recent[0] <= t - 1000) recent.shift();
      if (recent.length >= max) return false;
      recent.push(t);
      return true;
    }
    tokens = Math.min(max, tokens + ((t - last) * max) / 1000);
    last = t;
    if (tokens < 1) return false;
    tokens--;
    return true;
  };
}
export const systems = {
  cache: simulation("cache", ([n, gap, ttl, invalidate], add) => {
    let expiry = -1,
      cached = 0,
      hits = 0,
      stale = 0;
    for (let i = 0; i < n; i++) {
      const t = i * gap,
        price = i < 3 ? 20 : 30;
      if (i === 3 && invalidate) expiry = -1;
      const hit = t < expiry;
      if (hit) hits++;
      else {
        cached = price;
        expiry = t + ttl;
      }
      if (cached !== price) stale++;
      add(t, "Cache", hit ? "Hit" : "Miss → database", {
        price,
        cached,
        expiry,
      });
    }
    if (!n) add(0, "Client", "No traffic");
    return {
      answer: String(hits),
      metrics: {
        Hits: hits,
        "Hit %": Math.round((100 * hits) / (n || 1)),
        Queries: n - hits,
        Stale: stale,
      },
    };
  }),
  balance: simulation("balance", ([n, servers, cap, fail], add) => {
    const loads = Array<number>(Math.max(0, servers - fail)).fill(0);
    let rejected = 0,
      queued = 0;
    for (let i = 0; i < n; i++) {
      const s = i % loads.length;
      if (!loads.length || loads[s] >= cap * 2) {
        rejected++;
        add(0, "Balancer", "Reject", { rejected });
      } else {
        loads[s]++;
        if (loads[s] > cap) queued++;
        add(0, "Balancer", "Server " + (s + 1), {
          Assigned: loads.join(" / "),
          queued,
        });
      }
    }
    if (!n) add(0, "Client", "No traffic");
    return {
      answer: String(rejected),
      metrics: {
        Distribution: loads.join(" / ") || "offline",
        queued,
        rejected,
        "Busy %": Math.round(
          (100 * (n - rejected - queued)) / (loads.length * cap || 1),
        ),
      },
    };
  }),
  limit: simulation("limit", ([n, capacity, algorithm, gap], add) => {
    const filters = [0, 1, 2].map((i) => limit(i, capacity)),
      counts = [0, 0, 0];
    for (let i = 0; i < 2 * n; i++) {
      const t = i < n ? 950 : 950 + gap;
      filters.forEach((f, j) => {
        const accepted = f(t);
        if (accepted) counts[j]++;
        if (j === algorithm)
          add(t, "Limiter", accepted ? "Accepted" : "Rejected", {
            Accepted: counts[j],
            Rejected: i + 1 - counts[j],
          });
      });
    }
    if (!n) add(0, "Client", "No traffic");
    return {
      answer: String(counts[algorithm]),
      metrics: {
        Fixed: counts[0],
        Sliding: counts[1],
        Bucket: counts[2],
        Rejected: n * 2 - counts[algorithm],
      },
    };
  }),
};
