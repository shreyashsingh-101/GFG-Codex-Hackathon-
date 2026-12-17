export const systemGuides = {
  "EXP-034": {
    concept: "How long a cached price stays useful",
    theory:
      "On a cache miss, Orbit reads a price from the database and stores a copy. Its time to live (TTL) starts at that moment. Each hit saves a database query, but the copy can still show the old price after a sale starts. Hit rate measures reuse. Freshness measures whether shoppers see the current price.",
    practical:
      "Keep Read gap at 100 ms. Compare a TTL of 300 ms with 500 ms. Before stepping through read four, predict which run will return the old price. Check Hits and Stale together.",
  },
  "EXP-035": {
    concept: "Refreshing a price when it changes",
    theory:
      "A time limit gives the cache a rough schedule for checking the database. A price update gives Orbit a more precise signal. Invalidating the entry discards the old copy so the next shopper triggers a fresh read. This model assumes the write and invalidation both finish before that shopper arrives.",
    practical:
      "Set TTL to 900 ms. Run Keep entry and Invalidate, inspecting the fourth and tenth reads in each trace. How can both runs issue the same number of queries yet serve different prices?",
  },
  "EXP-036": {
    concept: "Read spacing and the expiry clock",
    theory:
      "Orbit checks the clock when a shopper asks for a price. A cached copy can expire between visits, and the next request starts a new lifetime when it refills the cache. Hits leave the original deadline untouched. A small change in the gap between shoppers can move a price update across that deadline.",
    practical:
      "Choose Keep entry. Compare gaps of 100 and 150 ms. Find the expiry set by read one and calculate when read four arrives. Which gap lets a stale price through?",
  },
  "EXP-037": {
    concept: "Running slots and waiting slots",
    theory:
      "Round robin sends each new request to the next server in turn. When all its execution slots are busy, the server adds the request to a queue. Only when that queue fills does it turn buyers away. With simultaneous arrivals, no slot becomes free during assignment.",
    practical:
      "Fix Nodes at three and compare four with five slots per batch. Step through the first run until a rejection appears. How many requests has each node accepted at that point?",
  },
  "EXP-038": {
    concept: "Planning for one server to fail",
    theory:
      "A healthy dashboard can hide a shortage of spare capacity. Losing an Orbit server removes its running slots and its queue together. The balancer spreads new requests over the remaining servers. Even if they accept every buyer, more buyers may now wait for a slot. That delay matters during checkout.",
    practical:
      "Keep four slots per batch. Try four provisioned nodes, then five. Count the healthy servers in Distribution. How many buyers move from waiting to running when you add one node?",
  },
  "EXP-039": {
    concept: "What a short queue can hide",
    theory:
      "Each request in Orbit’s burst has one outcome at arrival. It starts, waits or gets rejected. A short queue can mean plenty of capacity, but it can also mean the servers turned buyers away. To find how many started immediately, subtract both waiting and rejected requests from the total.",
    practical:
      "Set Running slots to three. Compare two nodes with three and check both queued and rejected. Why does the larger pool let more buyers start while also making more buyers wait?",
  },
  "EXP-040": {
    concept: "Bursts across a rate limit boundary",
    theory:
      "A fixed window gives Orbit a fresh allowance at the start of each second. Two groups of shoppers arriving on opposite sides of that boundary can spend two allowances in quick succession. A sliding window tracks recent admissions individually. A token bucket restores spending power gradually as time passes.",
    practical:
      "Keep Gap at 250 ms and run all three policies. Step to the ninth request in each trace. Which policy accepts some of the second burst while refusing the rest?",
  },
  "EXP-041": {
    concept: "How a token bucket recovers",
    theory:
      "Think of a token as permission to send one request to Orbit. Unused tokens carry over, and the bucket earns more at a steady rate up to its capacity. In this model a fraction of a token survives between arrivals, but each admission needs a whole token. A long idle period cannot fill the bucket beyond its cap.",
    practical:
      "Set Tokens per second to 12. Count what remains after ten arrivals, then compare 250 ms and 500 ms gaps. How many tokens can the second group spend in each run?",
  },
  "EXP-042": {
    concept: "When a request leaves the sliding window",
    theory:
      "For each new request, Orbit counts admissions in the preceding 1,000 ms and drops any that have just reached that age. A rejected request uses no space in this history. Since the first group arrives at one instant, all its admissions leave the window together. That can produce a sharp jump in available capacity.",
    practical:
      "Hold Limit per second at eight. Compare gaps of 999 and 1,000 ms. Inspect the seventh request and the final Sliding total. How many additional requests does that single millisecond admit?",
  },
  "EXP-043": {
    concept: "Finding the bottleneck behind slow reads",
    theory:
      "Every Orbit read passes through an application node and depends on the shared data layer. The slower stage limits how many reads finish per batch. Caching reduces database work per read in this model. To judge the effect on slower requests, sort completion times and find p95, the time by which at least 95 percent have finished.",
    practical:
      "Leave Read cache off and compare two nodes with six. Then switch the cache on at six nodes. Which change moves the 76th completed read into an earlier batch, and why?",
  },
} as const;
