import { expect, it } from "vitest";
import { sale, shop } from "../engines/shop";
import { systems, limit } from "../engines/simulation";
import { repairs } from "../engines/debug";
it("replays a seeded workload and shrinks network fanout", () => {
  const v = [12, 100, 200, 50, 1, 5],
    a = shop.search(v);
  expect(a).toEqual(shop.search(v));
  expect(a.metrics).toMatchObject({
    Requests: 12,
    Queries: 1,
    "Direct requests": 60,
    "Direct queries": 5,
  });
  expect(shop.search([0, 0, 0, 0, 0, 0]).pass).toBe(false);
  expect(shop.search(v.with(5, 0)).metrics.Rejected).toBe(12);
});
it("bounds sales and accounts for every request", () => {
  for (const n of [0, 1, 20, 60])
    for (const stock of [0, 1, 12, 60])
      for (const db of [0, 5, 20]) {
        const m = sale([n, 2, 10, db, stock, 40, 0], () => {});
        expect(m.Sold).toBe(Math.min(n, stock, db ? 40 : 0));
        expect(m.Sold + m.Rejected + m["Sold out"]).toBe(n);
      }
  expect(shop.sale([20, 2, 10, 10, 2, 20, 1]).metrics.Oversold).toBe(8);
});
it("expires exactly at TTL, invalidates on update and distributes round robin", () => {
  expect(systems.cache([5, 50, 100, 0]).metrics).toMatchObject({
    Hits: 2,
    Stale: 1,
  });
  expect(systems.cache([5, 50, 100, 1]).metrics.Stale).toBe(0);
  expect(systems.balance([7, 3, 1, 1]).metrics).toMatchObject({
    Distribution: "2 / 2",
    rejected: 3,
    queued: 2,
  });
});
it("checks window edge and continuous refill", () => {
  expect(systems.limit([5, 5, 0, 100]).metrics).toMatchObject({
    Fixed: 10,
    Sliding: 5,
    Bucket: 5,
  });
  for (const mode of [0, 1, 2]) {
    const f = limit(mode, 1);
    expect([f(0), f(999), f(1000)]).toEqual([true, false, true]);
  }
});
it("accepts independent repairs and rejects shortcuts", () => {
  for (const a of [repairs.stale, repairs.race, repairs.invalidation]) {
    expect(a([2]).pass).toBe(true);
  }
  expect(repairs.race([3]).pass).toBe(false);
  expect(repairs.invalidation([3]).pass).toBe(false);
  expect(repairs.effectLoop([2]).pass).toBe(false);
  expect(repairs.hydration([2]).pass).toBe(false);
});
import { clock } from "../engines/simulation";
it("orders follow-up events, keeps ties stable and drains only once", () => {
  const sim = clock(),
    seen: number[] = [];
  sim.at(2, () => {
    seen.push(2);
    sim.at(3, () => seen.push(3));
  });
  sim.at(4, () => seen.push(4));
  sim.at(2, () => seen.push(2.5));
  sim.run();
  sim.run();
  expect(seen).toEqual([2, 2.5, 3, 4]);
  expect(() => sim.at(1, () => {})).toThrow();
});
it("supports bounded stepping and seed reset", () => {
  const sim = clock(9),
    first = sim.random();
  expect(sim.step()).toBe(false);
  sim.at(50, () => {});
  sim.step();
  expect(sim.now).toBe(50);
  for (let i = 0; i < 999; i++) sim.at(60, () => {});
  expect(() => sim.at(60, () => {})).toThrow();
  sim.reset();
  expect(sim.pending).toBe(0);
  expect(sim.random()).toBe(first);
});
import { typingInterval } from "../engines/typing";
it("maps a complete observed word to a bounded virtual input and correlates the final key", () => {
  expect(typingInterval([1, 2])).toBeUndefined();
  expect(typingInterval([0, 2, 1, 5, 6])).toBeUndefined();
  expect(typingInterval([0, 10, 50, 700, 3000])).toEqual({
    average: 750,
    interval: 500,
  });
  const { interval } = typingInterval([10, 130, 190, 240, 410])!;
  expect(interval).toBe(100);
  const result = shop.search([5, interval, 150, 20, 1, 10]);
  // Seeded start times mean shopper 0 need not reach the cache first.
  const arrivals = result.rows.filter((r) => r.source === "Network");
  expect(arrivals).toHaveLength(5);
  for (const [i, request] of arrivals.entries()) {
    const path = result.rows.filter(
      (r) => r.correlation === request.correlation,
    );
    expect(path.map((r) => r.source)).toEqual([
      "React",
      "Network",
      i === 0 ? "DB" : "Cache",
    ]);
    expect(path[1].time - path[0].time).toBe(150);
    expect(path[2].time - path[1].time).toBe(20);
  }
  expect(result.metrics.Requests).toBe(5);
});
