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
      pass: count === 4,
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
      pass: runs <= 2 && valid,
      code: [
        "useEffect(() => setTotal(total + 1), [total])",
        "const total = price * 2",
        "const total = 20",
      ][design],
    };
  }),
  race: model("race", ([strategy], step) => {
    let valid = true;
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
      valid &&= shown === 2;
    }
    return {
      answer: "",
      metrics: { "Both schedules correct": String(valid) },
      pass: valid,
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
      pass: server === client && final === "Local",
      metrics: { Matching: String(server === client), final },
    };
  }),
  invalidation: model("invalidation", ([mode], step) => {
    const prices = [8, 9, 12],
      cache = new Map([
        ["hat", 8],
        ["bag", 30],
      ]);
    let valid = true;
    for (const price of prices.slice(1)) {
      if (mode === 1) cache.delete("hat");
      if (mode === 2) cache.set("hat", price);
      if (mode === 3) cache.clear();
      step("Write", "Set hat to " + price, {
        Cached: cache.get("hat") ?? "empty",
      });
      const shown = cache.get("hat") ?? price;
      cache.set("hat", shown);
      valid &&= shown === price && cache.has("bag");
      step("Read", "Read back hat", {
        shown,
        bag: cache.get("bag") ?? "evicted",
      });
    }
    return { answer: "", pass: valid, metrics: { Consistent: String(valid) } };
  }),
};
