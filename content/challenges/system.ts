import { casesFor } from "./case";
import { limit } from "../../engines/simulation";
const patterns =
  "https://learn.microsoft.com/en-us/azure/architecture/patterns/";
const system = casesFor("System Design", "Deterministic infrastructure model");
export const systemsCases = [
  system<number[]>(
    34,
    "Intermediate",
    "Stampede after expiry",
    "SYS-001",
    "A popular landing page expires. Reads within 100 ms of the first miss share an in-flight load. The item stays fresh for 100 ms after completion. Arrivals are ordered ms.",
    "Count origin reads including requests exactly at expiry.",
    [
      ["Simultaneous", [0, 0, 0], 1],
      ["Boundary", [0, 99, 100, 199, 200], 2],
      ["Cold again", [0, 250, 500], 3],
    ],
    [
      ["Start an origin call per visitor", (a) => a.length],
      [
        "Merge in-flight work then apply TTL",
        (a) => {
          let expires = -1,
            n = 0;
          for (const t of a)
            if (t >= expires) {
              n++;
              expires = t + 200;
            }
          return n;
        },
      ],
      ["Keep the first result indefinitely", (a) => Math.min(1, a.length)],
    ],
    "Does time spent loading count toward freshness?",
    "The first fill completes at 100 and expires at 200.",
    "Single-flight work shares one pending result. Start the TTL at completion. In production also handle failed fills.",
    patterns + "cache-aside",
  ),
  system<number[]>(
    35,
    "Intermediate",
    "Minute-edge traffic spike",
    "SYS-003",
    "A supplier permits at most three admissions during the trailing second. Input gives arrival times in ms. A request exactly 1000 ms old no longer counts.",
    "Return the number accepted under the strict rolling limit.",
    [
      ["Boundary spike", [990, 990, 990, 1000, 1000, 1000], 3],
      ["Expired slot", [0, 5, 10, 1000], 4],
      ["Gradual refill", [0, 0, 0, 400], 3],
    ],
    [
      [
        "Reset a fixed window every second",
        (a) => a.filter(limit(0, 3)).length,
      ],
      ["Refill three tokens per second", (a) => a.filter(limit(2, 3)).length],
      [
        "Expire accepted timestamps with a sliding window",
        (a) => a.filter(limit(1, 3)).length,
      ],
    ],
    "Check arrivals on both sides of a whole second.",
    "Continuous refill can admit a fourth request before a full second passes.",
    "A rolling log removes expired admissions and counts only the remaining accepted timestamps.",
    "https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit",
  ),
  system<number[]>(
    36,
    "Starter",
    "The database connection ceiling",
    "SYS-002",
    "A worker uses one DB connection per concurrent job. Input is [workers, pool size per worker, database connection limit, connections reserved for admin].",
    "Compute the maximum safe simultaneous jobs with a shared admission gate.",
    [
      ["Many replicas", [8, 10, 50, 5], 45],
      ["Small fleet", [2, 4, 90, 5], 8],
      ["No spare connections", [3, 10, 5, 5], 0],
    ],
    [
      ["Multiply worker pool sizes", ([n, p]) => n * p],
      ["Use all unreserved DB capacity", ([, , d, r]) => d - r],
      [
        "Take the smaller of pool supply and unreserved capacity",
        ([n, p, d, r]) => Math.min(n * p, d - r),
      ],
    ],
    "Which layer becomes saturated first?",
    "Compute two limits separately.",
    "Pool limits bound application concurrency while the shared database must keep reserved connections available.",
    patterns + "bulkhead",
  ),
  system<number[]>(
    37,
    "Intermediate",
    "The retry storm",
    "SYS-003",
    "A payment gateway asks clients to wait at least Retry-After ms. Local policy doubles an initial 100 ms wait per retry up to 800 ms. Ignore jitter for this calculation. Input is [zero-based retry index, Retry-After].",
    "Return the earliest retry delay satisfying both constraints.",
    [
      ["First attempt", [0, 0], 100],
      ["Long outage", [8, 100], 800],
      ["Provider instruction", [2, 1200], 1200],
      ["Second retry", [1, 20], 200],
    ],
    [
      ["Always retry in 100 ms", () => 100],
      [
        "Apply the provider minimum after capping local backoff",
        ([i, r]) => Math.max(r, Math.min(800, 100 * 2 ** i)),
      ],
      [
        "Cap the provider delay too",
        ([i, r]) => Math.min(800, Math.max(r, 100 * 2 ** i)),
      ],
    ],
    "An upstream minimum may exceed your local cap.",
    "Cap local backoff before enforcing the provider floor.",
    "Use bounded retries with jitter in production. A server minimum must not be shortened by the local cap.",
    patterns + "retry",
  ),
  system<number[]>(
    38,
    "Intermediate",
    "Queue overflow after lunch",
    "SYS-002",
    "At each tick the export queue receives a batch, rejects arrivals above five total slots, then drains two jobs. It starts empty.",
    "Return [total rejected, remaining backlog] after the last tick.",
    [
      ["Single spike", [8], [3, 3]],
      ["Carry over", [5, 5], [3, 3]],
      ["Quiet ticks", [5, 0, 0], [0, 0]],
    ],
    [
      ["Reset backlog every tick", (a) => queue(a, 0)],
      ["Carry outstanding jobs and cap before service", (a) => queue(a, 1)],
      ["Drain before each arrival with no final service", (a) => queue(a, 2)],
    ],
    "Track what survives between batches.",
    "Admission runs before service in this model.",
    "Carry queue depth between ticks. Reject only overflow and never drain below zero.",
    patterns + "queue-based-load-leveling",
  ),
  system<number[]>(
    39,
    "Intermediate",
    "A misleading latency dashboard",
    "SYS-002",
    "The SLO dashboard hides slow requests by showing the average. Input contains completed latencies in ms. The contract uses nearest-rank p95.",
    "Return p95 without interpolation.",
    [
      ["Outlier", [20, 10, 800, 12], 800],
      ["Twenty samples", [...Array.from({ length: 19 }, () => 10), 900], 10],
      ["One sample", [42], 42],
    ],
    [
      ["Use the mean", (a) => a.reduce((n, t) => n + t, 0) / a.length],
      ["Use the maximum", (a) => Math.max(...a)],
      [
        "Sort and take rank ceil(0.95 × count)",
        (a) => a.sort((x, y) => x - y)[Math.ceil(a.length * 0.95) - 1],
      ],
    ],
    "The highest sample need not be the 95th percentile.",
    "Nearest rank uses a one-based rank.",
    "Sort numerically, round the rank upward and subtract one for array indexing. Small samples can make p95 equal the maximum.",
    "https://learn.microsoft.com/en-us/kusto/query/percentiles-aggregation-function",
  ),
  system<number[]>(
    40,
    "Starter",
    "Capacity during a zone outage",
    "SYS-002",
    "Two zones must tolerate either one going offline. Input lists per-node capacities [zone A node 1, A node 2, zone B node 1, B node 2] in requests per second.",
    "Find the largest load guaranteed after losing either zone.",
    [
      ["Unequal zones", [10, 20, 40, 20], 30],
      ["Equal zones", [10, 10, 10, 10], 20],
      ["Degraded zone", [0, 0, 30, 40], 0],
    ],
    [
      ["Sum all nodes", (a) => a.reduce((n, x) => n + x, 0)],
      [
        "Budget for the smaller surviving zone",
        ([a, b, c, d]) => Math.min(a + b, c + d),
      ],
      [
        "Take half the combined capacity",
        (a) => a.reduce((n, x) => n + x, 0) / 2,
      ],
    ],
    "Consider each outage separately.",
    "An even split of traffic does not imply equal capacity.",
    "The guarantee is the minimum remaining capacity over all permitted failures. In production leave extra headroom.",
    patterns + "geodes",
  ),
  system<string[]>(
    41,
    "Intermediate",
    "A hot key falls out of cache",
    "SYS-001",
    "A two-entry cache begins empty. Every miss loads the key. The eviction policy should protect recently read products.",
    "Return the final keys in least-to-most recently used order.",
    [
      ["Read refresh", ["A", "B", "A", "C"], ["A", "C"]],
      ["Single key", ["X", "X"], ["X"]],
      ["Ordinary eviction", ["A", "B", "C"], ["B", "C"]],
    ],
    [
      ["Evict by insertion time", (a) => cache(a, 0)],
      ["Evict most recent on overflow", (a) => cache(a, 1)],
      ["Move hits to the tail and remove the head", (a) => cache(a, 2)],
    ],
    "Track the last read of A.",
    "Insertion order changes on a hit only if you explicitly refresh it.",
    "An LRU cache updates recency on reads and writes. FIFO ignores repeated reads.",
    patterns + "cache-aside",
  ),
];
function queue(a: number[], mode: number) {
  let dropped = 0,
    q = 0;
  for (const n of a) {
    if (!mode) q = 0;
    if (mode === 2) q = Math.max(0, q - 2);
    dropped += Math.max(0, q + n - 5);
    q = Math.min(5, q + n);
    if (mode !== 2) q = Math.max(0, q - 2);
  }
  return [dropped, q];
}
function cache(a: string[], mode: number) {
  const keys = new Set<string>();
  for (const key of a) {
    if (mode) keys.delete(key);
    if (keys.size === 2 && !keys.has(key))
      keys.delete([...keys][mode === 1 ? 1 : 0]);
    keys.add(key);
  }
  return [...keys];
}
