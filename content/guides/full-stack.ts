export const fullStackGuides = {
  "EXP-001": {
    concept: "Follow a keystroke to the database",
    theory:
      "Orbit can update the text in a search box immediately while delaying the request for suggestions. A trailing debounce timer gives the shopper time to type another letter. Once a request leaves the browser, the server can also share a lookup among shoppers who typed the same prefix. Count inputs, requests and queries separately to see where work disappears.",
    practical:
      "Keep Cache off and the key interval at 120 ms. Compare debounce delays of 120 and 121 ms. Predict the request count for each run. What happens to the number of inputs?",
  },
  "EXP-002": {
    concept: "When each part of the storefront appears",
    theory:
      "A shopper can see the page frame, browse products and learn what is in stock at different times. Orbit controls when reads begin and when each result becomes visible. Starting independent reads together can shorten the total wait. Revealing a finished section early can make the page useful while the remaining work continues.",
    practical:
      "Use Server, Cold and Progressive with the original delays. Compare Sequential and Parallel fetching. Follow the Stock start event in each trace. Which of the shell, product and full page times change?",
  },
  "EXP-003": {
    concept: "Separate stock correctness from checkout speed",
    theory:
      "During a sale, several buyers can see the same remaining unit. An atomic reservation checks availability and decrements stock in one operation, so the next buyer sees the updated count. Speed depends on a different constraint. Each batch can process only as many requests as both the application servers and the shared database can handle.",
    practical:
      "Reset the sale and finish the starter run. Switch only Consistency to Atomic. Compare Sold, Oversold and p95 ms. Which problem remains even after every successful buyer has a real unit?",
  },
  "EXP-044": {
    concept: "Share work across shoppers",
    theory:
      "When two shoppers type the same prefix, the second request may arrive before the first lookup finishes. Orbit can record the pending lookup under that prefix and let both callers share its result. This is request coalescing. Here the result also stays available for the rest of the run, so later arrivals can reuse it too.",
    practical:
      "Set Delay to zero so every prefix reaches the server. Compare Off and Coalesce. Check Requests and Queries, then find a repeated prefix in the trace. Where does its second request go?",
  },
  "EXP-045": {
    concept: "Why a queue grows during a short burst",
    theory:
      "A database worker handling five queries per second spends 200 ms on each lookup. If several shoppers send requests within a few milliseconds, most will wait even if the server is idle later. Orbit counts only the requests waiting behind the active lookup. Debouncing changes the number of arrivals, while worker capacity changes how quickly the line moves.",
    practical:
      "Hold Delay at 200 ms. Compare database rates of 5 and 60 queries per second. Use the first lookup’s completion time and the last arrival to explain why the peak queue changes.",
  },
  "EXP-046": {
    concept: "Budget network time across layers",
    theory:
      "For a distant shopper, Orbit can spend much of the page budget waiting for messages to cross the network. Parallel reads let the product and inventory services work together. The browser still needs to receive the page shell before it can start a client fetch in this model. That extra trip delays both results.",
    practical:
      "Set Reads to Parallel. Compare the Server and Client locations with the same service times. How far do the product and stock visibility events shift, and what happens to the shell?",
  },
  "EXP-047": {
    concept: "Find the shared limit on preorder throughput",
    theory:
      "Every preorder needs both a server slot and a database write. Servers can divide requests among themselves, but they draw from the same pool of writes. Once the servers can send work faster than the database can accept it, adding another server leaves the batch size unchanged. The waiting buyers still need another round.",
    practical:
      "Hold the database at 20 writes per second. Compare two and six servers. Use Finish to inspect Server %, DB % and p95 ms. Which resource still runs at full capacity?",
  },
  "EXP-048": {
    concept: "Who gets the final ticket?",
    theory:
      "A gate decides which buyers reach checkout. It cannot guarantee a ticket for everyone it admits. If a whole batch checks the same opening count, several sales can claim the same unit. An atomic reservation lets later buyers see earlier purchases. Those who reach an empty inventory receive a sold-out response, distinct from rejection at the gate.",
    practical:
      "Raise the gate to 40 and compare Batch snapshot with Atomic. Step to the eighteenth reservation attempt. How does its outcome explain the difference in Oversold between the two runs?",
  },
  "EXP-049": {
    concept: "What a shorter checkout line can hide",
    theory:
      "A queue lets Orbit accept a burst larger than one batch can serve. Tightening the gate can shorten the queue by turning buyers away before checkout. Increasing capacity can shorten the queue by starting more work immediately. To tell these effects apart, compare waiting buyers with rejected requests and completed sales.",
    practical:
      "Keep Servers at three. Run the gate at 90, 60 and 45 requests per second. Compare Peak queue, Rejected and Sold. What does the shortest line cost in lost sales?",
  },
  "EXP-050": {
    concept: "Measure the wait for sold-out buyers",
    theory:
      "Orbit’s p95 is the time by which at least 95% of admitted buyers have received a reply. With sixty buyers, the 57th completed response sets that time. Processing continues after the last unit sells because remaining buyers still need an inventory decision. Their wait can determine the reported p95.",
    practical:
      "Set database capacity to 60 and compare 15 with 20 writes per node per second. Find the batch containing reply 57 in each run. Why can p95 change while Sold out stays fixed?",
  },
} as const;
