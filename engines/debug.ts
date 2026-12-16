import { assess } from "./core";
import { model } from "./models";
export const repairs = {
  stale: model("timer", ([strategy], step) => {
    let count = 0;
    const captured = count;
    for (let i = 1; i <= 4; i++) {
      count = (strategy ? count : captured) + 1;
      step("Interval", "Tick " + i, { count });
    }
    return {
      metrics: { count },
      ...assess({ "One increment per tick": count === 4 }),
      answer: "",
      code: [
        "setCount(initial + 1)",
        "setCount(c => c + 1)",
        "setCount(++counterRef.current)",
      ][strategy],
    };
  }),
  effectLoop: model("sync", ([design], step) => {
    let runs = 0,
      valid = true;
    for (const price of [10, 15]) {
      let total = design === 2 ? 20 : price * 2;
      for (let i = 0; i < (design === 0 ? 5 : 1); i++) {
        runs++;
        if (!design) total++;
        step("Render", "Price " + price, { total });
      }
      valid &&= total === price * 2;
    }
    return {
      answer: "",
      metrics: { Attempts: runs },
      ...assess({
        "Correct total at both prices": valid,
        "No extra renders": runs <= 2,
      }),
      code: [
        "useEffect(() => setTotal(total + 1), [total])",
        "const total = price * 2",
        "const total = 20",
      ][design],
    };
  }),
  race: model("race", ([strategy], step) => {
    const schedules: Record<string, boolean> = {};
    for (const order of [
      [2, 1],
      [1, 2],
    ]) {
      let shown = 0;
      step("Search", "Issue #1 then #2");
      for (const id of order) {
        const ignore =
          strategy === 1
            ? id !== 2
            : strategy === 2
              ? id === 1
              : strategy === 3 && shown !== 0;
        if (!ignore) shown = id;
        step("Network", "Response #" + id, {
          Shown: shown || "loading",
          Action: ignore ? "ignored" : "commit",
        });
      }
      schedules["Response order " + order.join(" then ") + " ends on #2"] =
        shown === 2;
    }
    return {
      answer: "",
      metrics: {
        "Correct schedules": Object.values(schedules).filter(Boolean).length,
      },
      ...assess(schedules),
    };
  }),
  hydration: model("hydration", ([mode], step) => {
    const server = mode === 1 ? "…" : "UTC",
      client = mode === 0 ? "Local" : server;
    step("HTML", "Server zone", { server });
    step("React", "First client render", { client });
    const final = mode === 2 ? "UTC" : "Local";
    step("Effect", "After hydration", { final });
    return {
      answer: "",
      ...assess({
        "Initial text matches": server === client,
        "Client shows local time": final === "Local",
      }),
      metrics: { Matching: String(server === client), final },
    };
  }),
  invalidation: model("invalidation", ([mode], step) => {
    const prices = [8, 9, 12],
      cache = new Map([
        ["hat", 8],
        ["bag", 30],
      ]);
    let fresh = true;
    for (const price of prices.slice(1)) {
      if (mode === 1) cache.delete("hat");
      if (mode === 2) cache.set("hat", price);
      if (mode === 3) cache.clear();
      step("Write", "Set hat to " + price, {
        Cached: cache.get("hat") ?? "empty",
      });
      const shown = cache.get("hat") ?? price;
      cache.set("hat", shown);
      fresh &&= shown === price;
      step("Read", "Read back hat", {
        shown,
        bag: cache.get("bag") ?? "evicted",
      });
    }
    return {
      answer: "",
      ...assess({
        "Fresh after both writes": fresh,
        "Preserve bag entry": cache.has("bag"),
      }),
      metrics: { "Fresh reads": String(fresh) },
    };
  }),
};
