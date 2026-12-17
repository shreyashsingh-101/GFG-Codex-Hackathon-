export const fullStackGuides = {
  "EXP-001": {
    level: "Advanced",
    order: 9,
    controls: {
      Users:
        "Each shopper types the same five letters. Adding shoppers creates five more input events per person and more chances for requests to share a prefix.",
      "Key interval (ms)":
        "Set the gap between consecutive letters for each shopper. A longer gap gives the pending request more time to leave before the next letter arrives.",
      "Debounce (ms)":
        "The browser waits this long after each key before sending a request. The next key resets the timer if it arrives before the deadline, but the timer wins an exact tie.",
      "One-way network (ms)":
        "Each request takes this many milliseconds to reach the server after it leaves the browser. Raising the delay shifts all arrivals later by the same amount.",
      Cache:
        "Off sends every request to the database worker. Coalesce lets requests for the same prefix share a pending or completed lookup for the rest of the run.",
      "Backend queries/s":
        "Raising the number of queries the worker can finish per second drains the queue faster. At zero the backend rejects incoming requests.",
    },
    check:
      "With at least five shoppers, send exactly one request per shopper, perform at most one database query and reject no requests. Compare Requests with Users, then check Queries and Rejected to see how much work reached the database.",
    concept: "Follow a keystroke to the database",
    theory:
      "Orbit can update the text in a search box immediately while delaying the request for suggestions. A trailing debounce timer gives the shopper time to type another letter. Once a request leaves the browser, the server can also share a lookup among shoppers who typed the same prefix. Count inputs, requests and queries separately to see where work disappears.",
    practical:
      "Keep Cache off and the key interval at 120 ms. Compare debounce delays of 120 and 121 ms. Predict the request count for each run. What happens to the number of inputs?",
  },
  "EXP-002": {
    level: "Advanced",
    order: 8,
    controls: {
      "Network round trip (ms)":
        "Set the time for one request and response. Each trip adds this many milliseconds to the data path, including in the client comparison.",
      "Products (ms)":
        "Set the duration of a cold product read. With sequential fetching, a longer read also delays the start of the stock check.",
      "Stock (ms)":
        "Set the duration of a cold inventory read. When stock finishes last, its completion determines when the full page is ready.",
      Render:
        "Server can deliver the data in the original response. Client shows the shell after one trip and needs another trip for data.",
      Fetching:
        "Sequential reads products first and then stock. Parallel starts both reads together, allowing the two waits to overlap.",
      Delivery:
        "Blocking reveals both sections together and holds the server shell until both are ready. Progressive shows the shell after one trip and reveals each section when ready.",
      Cache:
        "Cold uses both read durations, while Warm assumes both lookups hit the cache immediately. Both settings still include network time.",
    },
    check:
      "Use Cold data and keep the network, product and stock delays at 100 ms or more each. Full ms must be lower than Client serial ms for those settings. Shell ms must also be lower than Full ms so shoppers see the frame before completion.",
    concept: "When each part of the storefront appears",
    theory:
      "A shopper can see the page frame, browse products and learn what is in stock at different times. Orbit controls when reads begin and when each result becomes visible. Starting independent reads together can shorten the total wait. Revealing a finished section early can make the page useful while the remaining work continues.",
    practical:
      "Use Server, Cold and Progressive with the original delays. Compare Sequential and Parallel fetching. Follow the Stock start event in each trace. Which of the shell, product and full page times change?",
  },
  "EXP-003": {
    level: "Advanced",
    order: 10,
    controls: {
      Buyers:
        "All buyers try to purchase one unit at the same instant. More arrivals can increase the queue, gate rejections or sold-out replies.",
      Servers:
        "The gate distributes admitted buyers across these servers in turn. Extra servers increase combined capacity only until the database becomes the limit.",
      "Per server / s":
        "Set how many checkout attempts each server can handle in one second. Multiply by Servers to find the pool’s limit per batch.",
      "Database / s":
        "Set how many attempts the shared database can process each second across all servers. Sold-out replies also use slots in this limit.",
      Stock:
        "Set the units available at the start of the sale. Compare Sold with this count to see whether units remain or the shop promised more than it had.",
      "Rate limit / s":
        "Set the maximum number of requests the gate admits per second. Everyone arrives at once, so excess buyers are rejected before they can queue.",
      Consistency:
        "Atomic checks and reserves one unit at a time. Batch snapshot lets everyone in a batch see the same opening stock, so several buyers can claim the last unit.",
    },
    check:
      "Admit at least 50 buyers with zero rejections. Start with 25 units and reserve them atomically. Sell all 25 without overselling. At least 95% of buyers must receive a reply within two seconds, including buyers who hear that stock ran out.",
    concept: "Separate stock correctness from checkout speed",
    theory:
      "During a sale, several buyers can see the same remaining unit. An atomic reservation checks availability and decrements stock in one operation, so the next buyer sees the updated count. Speed depends on a different constraint. Each batch can process only as many requests as both the application servers and the shared database can handle.",
    practical:
      "Reset the sale and finish the starter run. Switch only Consistency to Atomic. Compare Sold, Oversold and p95 ms. Which problem remains even after every successful buyer has a real unit?",
  },
  "EXP-044": {
    level: "Beginner",
    order: 2,
    controls: {
      Cache:
        "Off starts a separate lookup for each request. Coalesce lets shoppers share a pending or completed lookup for the same prefix, reducing Queries while leaving Requests unchanged.",
      "Delay (ms)":
        "Each key starts a timer before the browser sends a request. The next key arrives 120 ms later and cancels the timer only if it arrives before the deadline.",
    },
    check:
      "All 60 requests must leave the browsers, one for each of five prefixes from twelve shoppers. The database must handle no more than five queries. Check both counts to see whether the shop shared work while preserving every prefix.",
    concept: "Share work across shoppers",
    theory:
      "When two shoppers type the same prefix, the second request may arrive before the first lookup finishes. Orbit can record the pending lookup under that prefix and let both callers share its result. This is request coalescing. Here the result also stays available for the rest of the run, so later arrivals can reuse it too.",
    practical:
      "Set Delay to zero so every prefix reaches the server. Compare Off and Coalesce. Check Requests and Queries, then find a repeated prefix in the trace. Where does its second request go?",
  },
  "EXP-045": {
    level: "Intermediate",
    order: 4,
    controls: {
      "Delay (ms)":
        "Set the wait after each key before sending a request. The next key resets a pending timer, but at exactly 100 ms the timer fires first.",
      "Database queries/s":
        "Choose how many queries a single worker can finish per second. A higher rate lets it start the next waiting request sooner.",
    },
    check:
      "Complete exactly six database queries with zero rejections. Peak queue must stay at four or fewer throughout the run. Count only requests waiting behind the one currently in service.",
    concept: "Why a queue grows during a short burst",
    theory:
      "A database worker handling five queries per second spends 200 ms on each lookup. If several shoppers send requests within a few milliseconds, most will wait even if the server is idle later. Orbit counts only the requests waiting behind the active lookup. Debouncing changes the number of arrivals, while worker capacity changes how quickly the line moves.",
    practical:
      "Hold Delay at 200 ms. Compare database rates of 5 and 60 queries per second. Use the first lookup’s completion time and the last arrival to explain why the peak queue changes.",
  },
  "EXP-046": {
    level: "Beginner",
    order: 1,
    controls: {
      Reads:
        "Sequential waits for the 320 ms product read before starting stock. Parallel starts stock alongside products without changing when products appear.",
      Location:
        "The shell appears after one trip in both cases. Server delivers data on the original request, while Client adds a second 180 ms trip for data.",
    },
    check:
      "The product list must be visible within 500 ms and the full page within 650 ms. Compare Products ms and Full ms to see whether the shop meets both deadlines in one run.",
    concept: "Budget network time across layers",
    theory:
      "For a distant shopper, Orbit can spend much of the page budget waiting for messages to cross the network. Parallel reads let the product and inventory services work together. The browser still needs to receive the page shell before it can start a client fetch in this model. That extra trip delays both results.",
    practical:
      "Set Reads to Parallel. Compare the Server and Client locations with the same service times. How far do the product and stock visibility events shift, and what happens to the shell?",
  },
  "EXP-047": {
    level: "Beginner",
    order: 3,
    controls: {
      Servers:
        "Each server can process ten orders per second. Adding servers raises the number of buyers the pool can serve together until the database limits the batch.",
      "Database writes/s":
        "Choose how many orders the database can record each second across all servers. A lower limit can leave server slots idle while buyers wait.",
    },
    check:
      "Sell all 80 units and return at least 95% of replies within two seconds. Check Sold for the final count and p95 ms for how long the 76th buyer waited.",
    concept: "Find the shared limit on preorder throughput",
    theory:
      "Every preorder needs both a server slot and a database write. Servers can divide requests among themselves, but they draw from the same pool of writes. Once the servers can send work faster than the database can accept it, adding another server leaves the batch size unchanged. The waiting buyers still need another round.",
    practical:
      "Hold the database at 20 writes per second. Compare two and six servers. Use Finish to inspect Server %, DB % and p95 ms. Which resource still runs at full capacity?",
  },
  "EXP-048": {
    level: "Intermediate",
    order: 5,
    controls: {
      Reservation:
        "Atomic reserves each ticket before checking the next buyer. Batch snapshot checks everyone in a round against the same opening stock, which can inflate Sold.",
      "Gate per second":
        "Set how many of the 40 simultaneous requests may enter checkout. The gate rejects the rest immediately, before anyone checks inventory.",
    },
    check:
      "Sell exactly 17 tickets with zero oversales and zero gate rejections. Buyers who reach checkout after the last ticket sells should receive a sold-out reply. They still count as admitted buyers.",
    concept: "Who gets the final ticket?",
    theory:
      "A gate decides which buyers reach checkout. It cannot guarantee a ticket for everyone it admits. If a whole batch checks the same opening count, several sales can claim the same unit. An atomic reservation lets later buyers see earlier purchases. Those who reach an empty inventory receive a sold-out response, distinct from rejection at the gate.",
    practical:
      "Raise the gate to 40 and compare Batch snapshot with Atomic. Step to the eighteenth reservation attempt. How does its outcome explain the difference in Oversold between the two runs?",
  },
  "EXP-049": {
    level: "Intermediate",
    order: 6,
    controls: {
      "Gate per second":
        "Choose how many of the 90 simultaneous arrivals enter checkout. Lowering this limit can shorten the line by rejecting more buyers at the gate.",
      Servers:
        "Each server handles ten buyers per second. The shared database can serve at most 30 per second, so extra servers may leave the first batch unchanged.",
    },
    check:
      "Sell at least 60 units and keep Peak queue at 30 buyers or fewer. Only admitted buyers who cannot start in the first batch have to wait. Check Sold to see whether a shorter line cost too many sales.",
    concept: "What a shorter checkout line can hide",
    theory:
      "A queue lets Orbit accept a burst larger than one batch can serve. Tightening the gate can shorten the queue by turning buyers away before checkout. Increasing capacity can shorten the queue by starting more work immediately. To tell these effects apart, compare waiting buyers with rejected requests and completed sales.",
    practical:
      "Keep Servers at three. Run the gate at 90, 60 and 45 requests per second. Compare Peak queue, Rejected and Sold. What does the shortest line cost in lost sales?",
  },
  "EXP-050": {
    level: "Intermediate",
    order: 7,
    controls: {
      "Writes per node/s":
        "Set how many attempts each of three servers processes per second. Their combined limit applies to purchases and sold-out replies alike.",
      "Database writes/s":
        "Choose the total number of attempts the database can process per second. Even if the servers have spare slots, the next attempt over this limit waits for another round.",
    },
    check:
      "Exactly 20 buyers must receive sold-out replies, and at least 95% of all buyers must hear back within one second. Check Sold out for the count and p95 ms for the time of reply 57.",
    concept: "Measure the wait for sold-out buyers",
    theory:
      "Orbit’s p95 is the time by which at least 95% of admitted buyers have received a reply. With sixty buyers, the 57th completed response sets that time. Processing continues after the last unit sells because remaining buyers still need an inventory decision. Their wait can determine the reported p95.",
    practical:
      "Set database capacity to 60 and compare 15 with 20 writes per node per second. Find the batch containing reply 57 in each run. Why can p95 change while Sold out stays fixed?",
  },
} as const;
