export const systemGuides = {
  "EXP-034": {
    level: "Beginner",
    order: 1,
    controls: {
      "TTL (ms)":
        "Choose how many milliseconds a copy lasts after a cache miss. A longer lifetime lets more shoppers reuse the copy, even after the price changes.",
      "Read gap (ms)":
        "Set the time between consecutive reads. A wider gap gives the entry more time to expire before the next shopper arrives.",
    },
    check:
      "Aim for at least 7 cache hits across 10 reads. A stale response still counts as a hit, so inspect Stale before deciding whether this policy suits a sale.",
    concept: "How long a cached price stays useful",
    theory:
      "On a cache miss, Orbit reads a price from the database and stores a copy. Its time to live (TTL) starts at that moment. Each hit saves a database query, but the copy can still show the old price after a sale starts. Hit rate measures reuse. Freshness measures whether shoppers see the current price.",
    practical:
      "Keep Read gap at 100 ms. Compare a TTL of 300 ms with 500 ms. Before stepping through read four, predict which run will return the old price. Check Hits and Stale together.",
  },
  "EXP-035": {
    level: "Intermediate",
    order: 4,
    controls: {
      "TTL (ms)":
        "Set the lifetime of each newly fetched price in milliseconds. Watch how often Orbit needs a database query to refill the cache.",
      "Price change":
        "Keep entry lets the cached price live until expiry. Invalidate removes it immediately when the sale price changes.",
    },
    check:
      "All 12 shoppers must see the correct price using at most 2 database queries in total. A nonzero Stale count means someone saw the previous price.",
    concept: "Refreshing a price when it changes",
    theory:
      "A time limit gives the cache a rough schedule for checking the database. A price update gives Orbit a more precise signal. Invalidating the entry discards the old copy so the next shopper triggers a fresh read. This model assumes the write and invalidation both finish before that shopper arrives.",
    practical:
      "Set TTL to 900 ms. Run Keep entry and Invalidate, inspecting the fourth and tenth reads in each trace. How can both runs issue the same number of queries yet serve different prices?",
  },
  "EXP-036": {
    level: "Intermediate",
    order: 5,
    controls: {
      "Gap (ms)":
        "Space the reads by 100, 150 or 400 ms. Compare the arrival times in the trace with the 400 ms lifetime of each copy.",
      "Price change":
        "Keep entry relies on the expiry clock. Invalidate forces read four to fetch the new price and start a fresh clock.",
    },
    check:
      "At least 5 of the 8 reads must reuse a cached price, and every read must return the current price. Check the hit count and stale count in the same run.",
    concept: "Read spacing and the expiry clock",
    theory:
      "Orbit checks the clock when a shopper asks for a price. A cached copy can expire between visits, and the next request starts a new lifetime when it refills the cache. Hits leave the original deadline untouched. A small change in the gap between shoppers can move a price update across that deadline.",
    practical:
      "Choose Keep entry. Compare gaps of 100 and 150 ms. Find the expiry set by read one and calculate when read four arrives. Which gap lets a stale price through?",
  },
  "EXP-037": {
    level: "Beginner",
    order: 2,
    controls: {
      Nodes:
        "Choose how many servers share the burst. Distribution shows how many requests each server accepted, including those waiting.",
      "Slots per batch":
        "Set how many requests each server starts immediately. The server also has that many places in its queue.",
    },
    check:
      "Accept all 30 requests with zero rejections. A queued request counts as accepted because the server has reserved a place for it.",
    concept: "Running slots and waiting slots",
    theory:
      "Round robin sends each new request to the next server in turn. When all its execution slots are busy, the server adds the request to a queue. Only when that queue fills does it turn buyers away. With simultaneous arrivals, no slot becomes free during assignment.",
    practical:
      "Fix Nodes at three and compare four with five slots per batch. Step through the first run until a rejection appears. How many requests has each node accepted at that point?",
  },
  "EXP-038": {
    level: "Advanced",
    order: 9,
    controls: {
      "Provisioned nodes":
        "Choose the number of servers before the outage. The failed server disappears from Distribution and contributes no capacity.",
      "Slots per batch":
        "Give each surviving server this many running slots and the same number of waiting slots. Increasing the batch size changes both limits.",
    },
    check:
      "After the outage, accept all 24 requests and keep the queue at 8 or fewer across the whole pool. Both conditions must hold for the same burst.",
    concept: "Planning for one server to fail",
    theory:
      "A healthy dashboard can hide a shortage of spare capacity. Losing an Orbit server removes its running slots and its queue together. The balancer spreads new requests over the remaining servers. Even if they accept every buyer, more buyers may now wait for a slot. That delay matters during checkout.",
    practical:
      "Keep four slots per batch. Try four provisioned nodes, then five. Count the healthy servers in Distribution. How many buyers move from waiting to running when you add one node?",
  },
  "EXP-039": {
    level: "Beginner",
    order: 3,
    controls: {
      Nodes:
        "Spread the buyers across this many healthy servers. More nodes add room for both running and waiting requests.",
      "Running slots":
        "Set how many buyers can start on each server at once. Any further buyers assigned there must queue or face rejection.",
    },
    check:
      "All 18 buyers must start immediately. Both queued and rejected must be zero, since either outcome leaves a buyer without an active slot.",
    concept: "What a short queue can hide",
    theory:
      "Each request in Orbit’s burst has one outcome at arrival. It starts, waits or gets rejected. A short queue can mean plenty of capacity, but it can also mean the servers turned buyers away. To find how many started immediately, subtract both waiting and rejected requests from the total.",
    practical:
      "Set Running slots to three. Compare two nodes with three and check both queued and rejected. Why does the larger pool let more buyers start while also making more buyers wait?",
  },
  "EXP-040": {
    level: "Advanced",
    order: 8,
    controls: {
      Policy:
        "Fixed resets on whole seconds, Sliding remembers recent admissions and Token bucket refills continuously. The trace and Rejected count follow the selected policy.",
      "Gap (ms)":
        "Delay the second burst by 100, 250 or 750 ms. Every option crosses a fixed window boundary while keeping both groups within one second.",
    },
    check:
      "The first 8 requests get through. Reject all 8 requests in the second burst for the chosen gap, then test whether the same policy holds at other gaps.",
    concept: "Bursts across a rate limit boundary",
    theory:
      "A fixed window gives Orbit a fresh allowance at the start of each second. Two groups of shoppers arriving on opposite sides of that boundary can spend two allowances in quick succession. A sliding window tracks recent admissions individually. A token bucket restores spending power gradually as time passes.",
    practical:
      "Keep Gap at 250 ms and run all three policies. Step to the ninth request in each trace. Which policy accepts some of the second burst while refusing the rest?",
  },
  "EXP-041": {
    level: "Intermediate",
    order: 7,
    controls: {
      "Tokens per second":
        "Set the refill rate. Orbit also uses this number as the bucket capacity and the starting balance, so changing it can affect both bursts.",
      "Gap (ms)":
        "Choose how long the bucket can refill between groups. Once the bucket is full, additional waiting earns no more tokens.",
    },
    check:
      "Use the Bucket total to admit exactly 15 of 20 requests across both groups. Count any unused tokens from the first group when explaining the second.",
    concept: "How a token bucket recovers",
    theory:
      "Think of a token as permission to send one request to Orbit. Unused tokens carry over, and the bucket earns more at a steady rate up to its capacity. In this model a fraction of a token survives between arrivals, but each admission needs a whole token. A long idle period cannot fill the bucket beyond its cap.",
    practical:
      "Set Tokens per second to 12. Count what remains after ten arrivals, then compare 250 ms and 500 ms gaps. How many tokens can the second group spend in each run?",
  },
  "EXP-042": {
    level: "Intermediate",
    order: 6,
    controls: {
      "Gap (ms)":
        "Place the second group 999, 1,000 or 1,200 ms after the first. These times test the window just before, exactly at and after expiry.",
      "Limit per second":
        "Set how many requests can enter during a rolling second. Each admission occupies one place until it ages out.",
    },
    check:
      "Serve all 12 requests under the sliding policy. Use the Sliding total to judge success, even when Fixed or Bucket accepts a different number.",
    concept: "When a request leaves the sliding window",
    theory:
      "For each new request, Orbit counts admissions in the preceding 1,000 ms and drops any that have just reached that age. A rejected request uses no space in this history. Since the first group arrives at one instant, all its admissions leave the window together. That can produce a sharp jump in available capacity.",
    practical:
      "Hold Limit per second at eight. Compare gaps of 999 and 1,000 ms. Inspect the seventh request and the final Sliding total. How many additional requests does that single millisecond admit?",
  },
  "EXP-043": {
    level: "Advanced",
    order: 10,
    controls: {
      Nodes:
        "Each application server can process 10 reads per second. Add nodes and watch whether the waiting line shrinks or the database stays saturated.",
      "Read cache":
        "Off lets the shared data layer handle 20 reads per second. On halves the database work per read in this model, raising that limit to 40.",
    },
    check:
      "Complete all 80 reads and keep p95 at or below 2,000 ms. That means the 76th completion must occur by the end of the second batch.",
    concept: "Finding the bottleneck behind slow reads",
    theory:
      "Every Orbit read passes through an application node and depends on the shared data layer. The slower stage limits how many reads finish per batch. Caching reduces database work per read in this model. To judge the effect on slower requests, sort completion times and find p95, the time by which at least 95 percent have finished.",
    practical:
      "Leave Read cache off and compare two nodes with six. Then switch the cache on at six nodes. Which change moves the 76th completed read into an earlier batch, and why?",
  },
} as const;
