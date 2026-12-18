import { articles, readings, type Source } from "./sources";

export type Interview = {
  id: string;
  track: string;
  title: string;
  minutes: number;
  format: "JavaScript" | "SQL" | "System design";
  brief: string;
  requirements: string[];
  constraints: string[];
  example: string;
  rubric: string[];
  sources: Source[];
};

export const interviews: Interview[] = [
  {
    id: "INT-001",
    track: "javascript",
    title: "Concurrency limiter",
    minutes: 40,
    format: "JavaScript",
    brief:
      "Orbit checks delivery quotes from several carriers. Implement a JavaScript batch runner that accepts an ordered list of task functions and a concurrency limit, then returns one promise for the entire batch.",
    requirements: [
      "Start tasks in input order whenever capacity is available. A task starts when called and can return either a value or a promise.",
      "Return one success or failure per input in original order, preserving each value or error.",
      "Keep processing after a synchronous throw or rejection. An empty batch produces an empty list.",
    ],
    constraints: [
      "Support up to 100,000 tasks. Reject a non-integer limit or one outside 1 to 64 before calling any task.",
      "Use no scheduling library. A pending task occupies one slot until it settles.",
    ],
    example:
      "Assume exact timings and no scheduling overhead. With limit 2, A succeeds after 30 ms, B fails after 10 ms and C succeeds after 5 ms. C starts at 10 ms. The batch finishes at 30 ms with A success, B failure and C success in that order.",
    rubric: [
      "Can I show that the active count never exceeds the limit and that a free slot never waits for an unrelated task?",
      "Do my tests cover throwing tasks, immediate values, invalid limits and a limit larger than the batch?",
      "Can I explain the scheduling cost and memory use separately from the output?",
      "Is the contract clear enough for a caller to handle every failure without losing successful results?",
    ],
    sources: readings(
      {
        title: "Promise",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
      },
      articles.promises,
    ),
  },
  {
    id: "INT-002",
    track: "javascript",
    title: "Cancellable request manager",
    minutes: 45,
    format: "JavaScript",
    brief:
      "Two Orbit panels independently request stock estimates. Build a browser request manager that accepts a panel key and a function returning a promise. Callers must be able to cancel one panel or dispose of the manager.",
    requirements: [
      "Give each operation an AbortSignal. A new request for the same panel supersedes the current one.",
      "Report exactly one outcome per caller, distinguishing success, failure and cancellation. Cancellation takes effect immediately even when the operation ignores it.",
      "Dispose cancels all active work. Repeated cancellation is harmless and later requests on a disposed manager must fail.",
    ],
    constraints: [
      "Up to 100 panels may be active. Panels can request the same SKU without sharing a lifetime.",
      "An operation may throw before returning or settle after cancellation. The manager may retain only active requests.",
    ],
    example:
      "Stock requests A1 and B1 start together. A2 replaces A1, then B1 succeeds. A1 reports cancellation, B1 keeps its result, and a late failure from A1 cannot cancel or overwrite A2.",
    rubric: [
      "Can I show that late completions cannot affect newer requests for the same key?",
      "Do tests cover an ignored abort, a synchronous exception and disposal during a request?",
      "Does every caller settle once without unhandled failures or retained listeners?",
      "Can I explain cancellation costs and why aborting local work cannot guarantee a remote rollback?",
    ],
    sources: readings(
      {
        title: "AbortSignal",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal",
      },
      articles.abort,
    ),
  },
  {
    id: "INT-003",
    track: "javascript",
    title: "LRU cache",
    minutes: 40,
    format: "JavaScript",
    brief:
      "Orbit keeps a bounded cache of product lookups in memory. Implement a least recently used cache with read, write, delete and size operations. Callers must be able to tell a miss from a cached empty value.",
    requirements: [
      "A successful read or write makes that key the most recent. A miss leaves recency unchanged.",
      "Replacing an existing value keeps the same size. An insertion beyond capacity evicts the least recently used key.",
      "Accept any JavaScript key. Treat NaN as equal to itself, both signed zeros as equal and objects by identity.",
    ],
    constraints: [
      "Capacity is a fixed integer from 0 to 100,000. At zero, every read misses.",
      "Target constant average work per operation and storage proportional to capacity. Values may include undefined.",
    ],
    example:
      "With capacity 2, write A and B, read A, then write C. B now misses. Overwrite A and write D. C now misses and the size is 2.",
    rubric: [
      "Do the eviction traces reflect both reads and overwrites, including repeated writes to a single key?",
      "Have I tested zero capacity, deleted keys, undefined values and distinct objects with identical fields?",
      "Can I justify the operation costs, including eviction, against the behaviour of my chosen data structures?",
      "Can another engineer check the cache’s size and recency invariants after each operation?",
    ],
    sources: readings(
      {
        title: "Equality comparisons and sameness",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness",
      },
      articles.lru,
    ),
  },
  {
    id: "INT-004",
    track: "react",
    title: "Accessible autocomplete",
    minutes: 50,
    format: "JavaScript",
    brief:
      "Implement an editable React search box for Orbit’s parts catalogue. Simulate an asynchronous lookup that returns up to eight SKU and label pairs. Only an explicit selection adds a part to the order.",
    requirements: [
      "Show suggestions for at least two non-space characters. Distinguish loading, no matches and lookup failure, with a way to retry.",
      "Support keyboard and pointer selection. Arrow keys navigate suggestions, Enter chooses the active item and Escape dismisses the list without deleting text.",
      "Expose the field label, expanded state, active option and result updates to assistive technology. Preserve normal text editing and Tab navigation.",
    ],
    constraints: [
      "Requests can complete in any order. Closing the list or clearing the field must prevent an old response from reopening it.",
      "Different SKUs can share a label. Use React and browser APIs without a prebuilt autocomplete.",
    ],
    example:
      "A shopper types ha, then hat. The hat results arrive first and the shopper selects SKU H2 with the keyboard. A late ha response leaves H2 selected and the list closed.",
    rubric: [
      "Can I complete and dismiss a search with only the keyboard, including when there are no results?",
      "Have I checked the accessible name, active option, status announcements and visible focus?",
      "Do tests cover duplicate labels, failed lookups, clearing, late results and unmounting?",
      "Can I explain how request ownership and selection state stay separate as the component changes?",
    ],
    sources: readings(
      {
        title: "Combobox Pattern",
        publisher: "W3C",
        url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",
      },
      {
        title: "<input>",
        publisher: "React",
        url: "https://react.dev/reference/react-dom/components/input",
      },
    ),
  },
  {
    id: "INT-005",
    track: "react",
    title: "Virtualised product grid",
    minutes: 55,
    format: "JavaScript",
    brief:
      "Orbit’s warehouse console must browse 100,000 products on a low-memory tablet. Implement a React grid with a fixed-height viewport, responsive columns and keyboard navigation through the full collection.",
    requirements: [
      "Show visible rows in source order with at most two extra rows on each side. Preserve full scroll range and handle a partially filled last row.",
      "Use four columns for a grid viewport at least 800 px wide and two otherwise. Keep the focused SKU visible when the column count changes.",
      "Support arrow-key movement without wrapping across row edges. Expose each product’s position and the full row count to assistive technology.",
    ],
    constraints: [
      "Rows are 80 px high and the viewport is 400 px high. Products have unique stable IDs and are already in memory.",
      "No grid or virtualisation library. Scrolling must not require scanning the whole collection.",
    ],
    example:
      "At 900 px wide and 160 px scrolled, visible products are 9 through 28, counting from 1. With product 20 focused, resize to 600 px. Product 20 must stay focused and visible in its new row.",
    rubric: [
      "Did I test empty data, fractional row offsets, rapid scrolling and the incomplete final row?",
      "Can keyboard focus cross a rendering boundary without disappearing or landing on a different product?",
      "Can I verify the rendered row limit and explain work per scroll and resize?",
      "Can I test row calculations independently and check position announcements with assistive technology?",
    ],
    sources: readings(
      {
        title: "Grid and Table Properties",
        publisher: "W3C",
        url: "https://www.w3.org/WAI/ARIA/apg/practices/grid-and-table-properties/",
      },
      {
        title: "Grid (Interactive Tabular Data and Layout Containers) Pattern",
        publisher: "W3C",
        url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
      },
    ),
  },
  {
    id: "INT-006",
    track: "react",
    title: "Optimistic shopping cart",
    minutes: 50,
    format: "JavaScript",
    brief:
      "Orbit’s cart accepts quantity changes before the store confirms them. Implement a React cart that displays pending changes immediately and stays accurate when confirmations arrive out of order.",
    requirements: [
      "Treat each adjustment as a signed whole-unit change with a unique operation ID. Apply it once and show its pending status.",
      "A confirmation accepts the change exactly as requested. A rejection removes only that change and identifies the affected line to the shopper.",
      "Keep the item count and subtotal consistent across lines. Expose pending and failed updates to keyboard and screen-reader users.",
    ],
    constraints: [
      "The starting cart has fixed prices in integer cents. Inputs guarantee non-negative quantities for every subset of accepted changes.",
      "Replies may repeat or arrive out of order. Each operation has one definitive outcome.",
    ],
    example:
      "A mug starts at 2 units costing 450 cents each. Two separate additions of 1 and 3 show 6 units. The second addition’s confirmation arrives twice and the first addition fails. The final quantity is 5 and the subtotal is 2,250 cents.",
    rubric: [
      "Does each reply affect only its own change, even on a line with several pending edits?",
      "Do tests cover duplicate replies, reverse completion, rejected decreases and edits across multiple lines?",
      "Can a shopper discover pending and failed operations without relying on colour?",
      "Can I justify the cost of each update and explain how long I retain completed operation IDs?",
    ],
    sources: readings(articles.arrays, articles.queue),
  },
  {
    id: "INT-007",
    track: "nextjs",
    title: "URL-driven catalogue",
    minutes: 50,
    format: "JavaScript",
    brief:
      "Build Orbit’s catalogue with the Next.js 16 App Router. Direct visits, refreshes and browser history navigation should return the same products for a shared search, set of brands, sort order and page.",
    requirements: [
      "Use q for trimmed text, repeated brand values to match any selected brand, sort for price (lowest first) or newest and page for a positive decimal integer.",
      "Ignore unknown brands and duplicate brand values. With no recognised brands, show all brands. Default a missing or invalid sort to newest and a missing, invalid or out-of-range page to 1.",
      "Render the correct results on the first response. Changing a filter resets the page and Back restores the previous controls and products.",
    ],
    constraints: [
      "Simulate a deterministic product search with 20 items per page and two supported brands, Ash and Bay.",
      "Allow empty results and repeated scalar parameters. For scalars use the first value. Preserve punctuation in search text.",
    ],
    example:
      "A visit to /products?q=A%26B&brand=Ash&brand=Bay&brand=Ash&page=0 shows A&B, both brands, newest first and page 1. Removing Ash and pressing Back restores both brands.",
    rubric: [
      "Can I explain which state a shared link represents before and after hydration?",
      "Have I tested repeated parameters, encoded text, empty results and a page that disappears after filtering?",
      "Can a keyboard user navigate results and understand that a filter changed the list?",
      "Can I explain the request cost of navigation and how I keep server and client interpretation consistent?",
    ],
    sources: readings(
      {
        title: "page.js",
        publisher: "Next.js",
        url: "https://nextjs.org/docs/app/api-reference/file-conventions/page",
      },
      articles.getAll,
    ),
  },
  {
    id: "INT-008",
    track: "nextjs",
    title: "Protected order updates",
    minutes: 50,
    format: "JavaScript",
    brief:
      "Implement a Next.js 16 App Router order update for Orbit shoppers editing the delivery note on their own pending order. Treat a direct request as possible even when the edit form is hidden.",
    requirements: [
      "Use a simulated server session to determine who is acting. Reject unauthenticated requests and give the same response for a missing order and another shopper’s order.",
      "Accept only a note and expected order version in the update body. Accept an empty note to clear it and reject more than 240 Unicode code points.",
      "Only a pending order at the expected version may change. A successful edit increments the version once and refreshes the owner’s view.",
    ],
    constraints: [
      "Two edits or a dispatch may overlap. The order store supports atomic writes. No rejected request may alter the order.",
      "Use synthetic sessions and records. Keep private order content out of error messages and shared responses.",
    ],
    example:
      "Buyer A and buyer B both submit a change for A’s pending order at version 7. B sees the same outcome as for an unknown order. A’s accepted edit produces version 8 and a repeat at version 7 fails.",
    rubric: [
      "Can I show the access checks still hold if the UI is bypassed or the submitted fields change?",
      "Do tests cover competing edits, dispatch, an expired session and a note at the length boundary?",
      "Does every rejection preserve the stored fields and avoid exposing private data?",
      "Can I explain how validation, write conflicts and the owner’s refreshed view fit together?",
    ],
    sources: readings(
      {
        title: "Mutating Data",
        publisher: "Next.js",
        url: "https://nextjs.org/docs/app/getting-started/mutating-data",
      },
      {
        title: "How to implement authentication in Next.js",
        publisher: "Next.js",
        url: "https://nextjs.org/docs/app/guides/authentication",
      },
    ),
  },
  {
    id: "INT-009",
    track: "nextjs",
    title: "Cache invalidation strategy",
    minutes: 45,
    format: "System design",
    brief:
      "Design a Next.js 16 App Router caching policy for Orbit product pages, category listings and the private basket. A catalogue editor can change a price, rename an item or move it between categories.",
    requirements: [
      "Identify which responses may be shared and define a freshness guarantee for each view, including an open browser tab.",
      "Show how the editor sees an accepted change immediately and how new public requests see it within 30 seconds under healthy conditions.",
      "Describe recovery after a missed update, a stale read finishing late and a temporary origin outage. State what checkout does when the price is uncertain.",
    ],
    constraints: [
      "Orbit serves three locales across two regions. Public descriptions differ by locale. Basket prices can include personal discounts.",
      "A promotion can change 5,000 products in a minute. Estimate origin work and specify your cache layers, runtime assumptions and whether Cache Components are enabled.",
    ],
    example:
      "At noon SKU P moves from Hats to Sale and falls from 900 to 700 cents. By 12:00:30 a new visitor in either region must see the current category and price. Another buyer’s discount must never appear.",
    rubric: [
      "Did I trace the old category, new category, product detail and private basket through the same change?",
      "Can I test the 30-second target and catch late stale responses in both regions?",
      "Can I bound the work of a large promotion and explain the cost of tighter freshness?",
      "Do my failure and recovery policies keep checkout prices and private responses safe?",
    ],
    sources: readings(
      {
        title: "Revalidating",
        publisher: "Next.js",
        url: "https://nextjs.org/docs/app/getting-started/revalidating",
      },
      articles.cache,
    ),
  },
  {
    id: "INT-010",
    track: "full-stack",
    title: "Inventory API",
    minutes: 55,
    format: "JavaScript",
    brief:
      "Implement a JavaScript HTTP service for Orbit’s warehouse staff and a small client that adjusts available units of one SKU. A stocktake and a dispatch can change the same record at the same time.",
    requirements: [
      "Return the quantity and a version on read. Accept a signed integer adjustment against an expected version and return the new quantity and version on success.",
      "Distinguish missing SKU, malformed input, stale version, insufficient stock and exceeding the stock limit. A stale version takes priority over either stock error. Failed adjustments must leave the record unchanged.",
      "Show how the client presents a conflict and obtains fresh stock without silently repeating the adjustment.",
    ],
    constraints: [
      "Assume a synthetic persistent store with atomic conditional writes across service instances. Start at version 1 and increment it once per accepted adjustment.",
      "Quantities must stay between 0 and 1,000,000 inclusive. Adjustments must be nonzero and in that same magnitude range.",
    ],
    example:
      "Two operators each subtract 3 from a stock of 5 at version 1. Exactly one succeeds, leaving 2 at version 2. The other sees a conflict. A fresh subtraction of 3 then fails for insufficient stock.",
    rubric: [
      "Can I demonstrate that concurrent requests cannot both spend the same units?",
      "Do tests distinguish a stale version from an invalid quantity and cover both stock boundaries?",
      "Can the client recover without misleading staff or losing an intended adjustment?",
      "Can I explain the cost of contention on a popular SKU and how the API contract stays stable across store changes?",
    ],
    sources: readings(articles.ifMatch, articles.failedPrecondition),
  },
  {
    id: "INT-011",
    track: "full-stack",
    title: "Idempotent checkout",
    minutes: 60,
    format: "JavaScript",
    brief:
      "Implement a JavaScript checkout endpoint for Orbit. An order may be paid successfully even when the shopper never receives the response. A retry of that purchase must never create a second order or charge.",
    requirements: [
      "Scope each request key to the authenticated buyer. A retry with a valid key and identical cart contents must recover the original order and result.",
      "Reject key reuse for a different cart. Define what an overlapping caller sees while the first outcome is unknown.",
      "Account for a process crash between payment and order completion. Allow a retry to reach a definitive outcome after recovery.",
    ],
    constraints: [
      "Simulate a durable order store and a payment provider that can look up payment by merchant reference. Repeated charges with that reference have one effect.",
      "Keys expire 24 hours after first use. Reject expired keys without creating a new purchase. Several service instances can receive the same key. Carts are immutable SKU and quantity snapshots.",
    ],
    example:
      "Buyer A submits cart C with key K. Payment succeeds but the connection drops. Two retries arrive together a minute later. Both must converge on the same paid order. Buyer B can separately use K without seeing A’s order.",
    rubric: [
      "Can I trace every durable outcome before and after the simulated crash?",
      "Do tests distinguish a retry, a changed cart, a key collision between buyers and an expired key?",
      "Can I account for every provider call and prove there is one charge and one order?",
      "Have I explained retention cost and the trade-off between waiting and returning a pending response?",
    ],
    sources: readings(articles.idempotency, articles.constraints),
  },
  {
    id: "INT-012",
    track: "full-stack",
    title: "Real-time order tracking",
    minutes: 55,
    format: "JavaScript",
    brief:
      "Build a JavaScript order-status feed and browser view for Orbit. A shopper may lose connectivity while a parcel moves through several stages. On return, the page must converge to the latest authorised status.",
    requirements: [
      "Show an initial order snapshot and subsequent status changes. Check access for the selected order whenever a connection is established.",
      "Handle repeated, missing and out-of-order revisions. Make interrupted updates visible and recover after the retained history expires.",
      "Switch orders without carrying over the previous order’s state or announcements. Release resources when the view closes.",
    ],
    constraints: [
      "Revisions increase by one per order. Each event carries a complete status. The server retains only the last 20 events per order and can supply a current snapshot.",
      "Support 10,000 concurrent viewers with a two-second delivery target while connected. Use synthetic orders and explain how you would measure it.",
    ],
    example:
      "The page shows revision 7. During a disconnect the order advances to 31. Reconnection must show 31 even though history is incomplete. A delayed 29 cannot replace 31 or trigger another announcement.",
    rubric: [
      "Do tests cover a gap longer than retained history and a response from an order the user has left?",
      "Can I show that reconnection checks access and disposal closes the old subscription?",
      "Are status changes and a prolonged disconnect understandable without repeated screen-reader announcements?",
      "Can I estimate connection and recovery costs and defend the transport choice?",
    ],
    sources: readings(
      {
        title: "EventSource",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/EventSource",
      },
      {
        title: "WebSocket",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket",
      },
    ),
  },
  {
    id: "INT-013",
    track: "system-design",
    title: "Product search architecture",
    minutes: 55,
    format: "System design",
    brief:
      "Design the search service for Orbit’s multilingual catalogue. Explain how a shopper’s text, filters and market produce ranked results, and how sellers’ changes reach those results.",
    requirements: [
      "Define the search interface, ranking criteria, filter counts and pagination behaviour during updates. Specify how you measure relevance.",
      "Trace a change from the catalogue to a searchable product. Prevent unpublished products and prices from another market appearing.",
      "Estimate peak capacity and describe behaviour during a partial outage, a large import and a change to the search schema.",
    ],
    constraints: [
      "The catalogue has 20 million products in four markets and receives 2,000 changes per second at peak.",
      "Support 15,000 searches per second with a 200 ms p95 response target. Ordinary updates must appear within 60 seconds. Any search started after withdrawal acknowledgement must exclude the withdrawn product in that market.",
    ],
    example:
      "A red mug sells in two markets at different prices. One market withdraws it while the other changes the price. After withdrawal acknowledgement the first market must omit it, and the new price must appear in the second within 60 seconds.",
    rubric: [
      "Can I trace one query and one update, including the owner of each piece of data?",
      "Did I quantify peak load, storage, update lag and the cost of improving relevance?",
      "Can my design meet the withdrawal rule during a partial failure, and what availability does that cost?",
      "Do my tests detect wrong-market prices, disappearing results, slow queries and changes in relevance?",
    ],
    sources: readings(
      {
        title: "Query DSL overview",
        publisher: "Elastic",
        url: "https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl",
      },
      articles.slo,
    ),
  },
  {
    id: "INT-014",
    track: "system-design",
    title: "Flash-sale infrastructure",
    minutes: 60,
    format: "System design",
    brief:
      "Design Orbit’s limited-release checkout for a national launch. Distinguish a buyer entering the sale, receiving a temporary hold and paying for a confirmed unit. Explain what the buyer sees at each stage.",
    requirements: [
      "Set an admission policy and define fairness for retries. Each verified account may buy one unit. Never allocate more units than exist.",
      "Explain how payment, expiry, cancellation and lost acknowledgements interact, including a payment reported after expiry.",
      "Estimate peak work and queue delay. Define overload behaviour, recovery after a regional failure and signals that should pause the sale.",
    ],
    constraints: [
      "There are 12,000 units and 240,000 distinct arrivals in the first minute. The busiest second has 20,000 arrivals before retries.",
      "The payment service accepts 300 attempts per second. An unpaid hold lasts 90 seconds and a buyer may use several devices.",
    ],
    example:
      "With one unit left, a buyer’s hold expires before confirmation. A second buyer purchases it. A late success arrives for the first payment. Only one order may be fulfilled and the other buyer’s payment needs an explicit outcome.",
    rubric: [
      "Can I account for every unit during retries, expiry and recovery?",
      "Did I quantify the gap between peak demand and payment capacity with realistic retry assumptions?",
      "Can I explain the fairness and availability costs of the admission policy?",
      "Could a load test and a failure drill reveal duplicate charges, overselling or stranded holds?",
    ],
    sources: readings(articles.overload, articles.queueLoad),
  },
  {
    id: "INT-015",
    track: "system-design",
    title: "Distributed order processing",
    minutes: 60,
    format: "System design",
    brief:
      "Design the path from an accepted Orbit order to a parcel leaving the warehouse. Payment, stock and fulfilment have separate databases. Operators need to know whether a delayed order is safe to resume.",
    requirements: [
      "Define the order states and which service can authorise each change. An order requires confirmed payment and stock before shipment.",
      "Handle repeated, reordered and delayed messages, plus crashes before and after an external side effect. Prevent a second shipment.",
      "Define cancellation before dispatch, recovery after an unavailable carrier returns and the evidence needed to reconcile an ambiguous shipment.",
    ],
    constraints: [
      "Process 800 new orders per second at peak. Messages may be delivered more than once. There is no transaction spanning services.",
      "The carrier accepts at most one shipment per merchant reference and can confirm its status. Carrier downtime may last 15 minutes while checkout remains available.",
    ],
    example:
      "An order has confirmed payment and stock. The carrier accepts a parcel but its response is lost. The dispatch event arrives again, then the buyer asks to cancel. The final state must reflect the original dispatch and one parcel only.",
    rubric: [
      "Can I reconstruct each state transition from durable evidence and identify its owner?",
      "Can I prove the shipment and cancellation rules under duplicate delivery and lost replies?",
      "Have I estimated backlog size and drain time and explained the impact on new orders?",
      "Do my failure tests distinguish delayed work from an unknown external outcome and define when an operator must act?",
    ],
    sources: readings(
      {
        title: "Amazon SQS standard queues",
        publisher: "AWS",
        url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html",
      },
      articles.queueBurst,
    ),
  },
  {
    id: "INT-016",
    track: "dsa",
    title: "Rolling-window maximum",
    minutes: 35,
    format: "JavaScript",
    brief:
      "Orbit measures the signed change in checkout queue length every second. Write a JavaScript function that consumes a finite iterable of readings and returns the maximum change for each complete window of k consecutive readings.",
    requirements: [
      "Produce one number per complete window in arrival order, including overlapping windows.",
      "Treat repeated maxima as separate readings. A window containing only negative values must return its largest observed value.",
      "Return an empty list when there are fewer than k readings. Reject non-integer or non-positive k before consuming the input.",
    ],
    constraints: [
      "The input is available once and contains up to 1,000,000 safe integers. Also reject window sizes above 1,000,000.",
      "Target O(n) total time and O(k) extra space, excluding the returned values.",
    ],
    example:
      "For readings [4, 4, -2, -5, -3, 6] and k = 3, return [4, 4, -2, 6]. For the same readings and k = 7, return [].",
    rubric: [
      "Can I prove each reported maximum belongs to the current window, including when equal peaks expire?",
      "Have I tested k = 1, an exact fit, empty input, invalid k and decreasing negative readings?",
      "Can I justify total time and peak memory for increasing and decreasing streams?",
      "Does the implementation work on a single-use iterable and document its error behaviour?",
    ],
    sources: readings(
      {
        title: "Iteration protocols",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
      },
      {
        title: "Number.isSafeInteger()",
        publisher: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger",
      },
    ),
  },
  {
    id: "INT-017",
    track: "dsa",
    title: "Top-K products",
    minutes: 40,
    format: "JavaScript",
    brief:
      "Orbit receives a daily stream of sold product codes. Implement a JavaScript function that returns the k most frequent SKUs and the number of units sold for each.",
    requirements: [
      "Each occurrence counts as one unit. Return pairs of SKU and count in descending count order.",
      "Break equal counts by ascending lexicographical SKU order using ASCII values, including a tie at the cutoff.",
      "For k = 0 or an empty feed return an empty list. If k exceeds the number of distinct SKUs, return all distinct SKUs in ranked order.",
    ],
    constraints: [
      "The input contains up to 5,000,000 codes. Each code consists of 1 to 12 uppercase ASCII letters or digits. The non-negative integer k is at most 1,000.",
      "For n sales and u distinct codes, target O(n + u log(k + 1)) time and O(u + k) extra space. Explain any average-case assumptions.",
    ],
    example:
      "For sales [B2, A2, A1, B2, A2, A1, B2] and k = 2, return [[B2, 3], [A1, 2]]. A1 and A2 sold equally many units.",
    rubric: [
      "Do I return the exact counts and correct winner when a tie crosses the cutoff?",
      "Do tests cover k = 0, k larger than the catalogue, all equal counts and names such as A10 and A2?",
      "Can I defend the time and space costs when almost every sale has a distinct SKU?",
      "Is there one consistent ranking rule across selection and output, independent of arrival order?",
    ],
    sources: readings(
      {
        title: "Lexicographical order",
        publisher: "NIST",
        url: "https://xlinux.nist.gov/dads/HTML/lexicgrphcl.html",
      },
      articles.strings,
    ),
  },
  {
    id: "INT-018",
    track: "dsa",
    title: "Delivery dependency graph",
    minutes: 45,
    format: "JavaScript",
    brief:
      "Orbit plans a delivery as a set of tasks with prerequisites. Write a JavaScript function that returns a valid execution order for all tasks or reports that a cycle prevents completion.",
    requirements: [
      "An input pair [A, B] means A must finish before B starts. Include every task exactly once, even when it has no dependencies.",
      "Accept any valid order. Repeated pairs impose the same single constraint. Reject a pair containing an unknown task ID.",
      "If any component contains a cycle, return a closed sequence of task IDs showing a real cycle instead of a partial schedule.",
    ],
    constraints: [
      "Allow up to 100,000 distinct task IDs (strings of 1 to 32 characters) and 300,000 input pairs. Self-dependencies and disconnected components are possible.",
      "Target O(V + E) time and space for V tasks and E pairs, even on a chain of 100,000 tasks.",
    ],
    example:
      "For tasks [pick, label, pack, ship] with pairs [[pick, pack], [pack, ship]], [label, pick, pack, ship] is valid. Adding [ship, pick] permits the cycle report [pick, pack, ship, pick].",
    rubric: [
      "Can I verify each dependency against the output without requiring one particular valid ordering?",
      "Does every adjacent pair in a reported cycle exist in the input, including the closing pair?",
      "Have I tested isolated tasks, duplicate edges, unknown IDs, self-dependencies and a very deep chain?",
      "Can I explain why work and storage remain linear and how callers distinguish invalid data from a cycle?",
    ],
    sources: readings(
      {
        title: "Directed acyclic graph",
        publisher: "NIST",
        url: "https://xlinux.nist.gov/dads/HTML/directAcycGraph.html",
      },
      {
        title: "Directed graph",
        publisher: "NIST",
        url: "https://xlinux.nist.gov/dads/HTML/directedGraph.html",
      },
    ),
  },
  {
    id: "INT-019",
    track: "cs",
    title: "SQL sales analytics",
    minutes: 45,
    format: "SQL",
    brief:
      "Write a PostgreSQL query for Orbit’s daily store report. For each store and each UTC day in a requested range, return the store ID, date, number of paid orders, gross cents, refunded cents and net cents.",
    requirements: [
      "Count each paid order once on its payment date. Attribute each successful refund to its own refund date even if its order predates the range.",
      "Include days with no activity and stores with no payments. Show zero for absent amounts. A negative net is valid.",
      "Use an inclusive start date and exclusive end date. Order the report by date and then store ID. Explain how you would validate performance.",
    ],
    constraints: [
      "The tables are stores(id), orders(id, store_id, paid_at, gross_cents) and refunds(id, order_id, refunded_at, cents). Each id is unique in its table. Every refund refers to a paid order.",
      "Timestamps are timestamptz. A null timestamp means the event has not succeeded. Amounts are integer cents. A report spans up to 31 days over 50 million orders.",
    ],
    example:
      "Store A has one paid order for 1,000 cents on 1 May, refunded by 200 and 100 that day and 50 on 2 May. The rows for 1 and 2 May have [orders, gross, refunded, net] of [1, 1000, 300, 700] and [0, 0, 50, -50]. Store B has [0, 0, 0, 0] on both days.",
    rubric: [
      "Can I prove that several refunds cannot multiply the order count or gross amount?",
      "Have I tested midnight UTC, an exclusive end boundary, a pending refund and a payment before the report?",
      "Does the query preserve an inactive store and allow a negative daily net?",
      "Can I explain the expected row counts, query plan and cost of the indexes I propose?",
    ],
    sources: readings(articles.percentDisc, {
      title: "Date/Time Functions and Operators",
      publisher: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/functions-datetime.html",
    }),
  },
  {
    id: "INT-020",
    track: "cs",
    title: "Transaction isolation failures",
    minutes: 45,
    format: "SQL",
    brief:
      "Orbit keeps at least one pickup counter open at every active store. Write PostgreSQL scripts for two sessions that demonstrate how concurrent closures can violate this rule, then specify a transaction contract that keeps the rule intact.",
    requirements: [
      "Start with exactly two open counters A and B at store 7. Each operator may close only their own counter and must first observe another open counter at the same store.",
      "Show the statement order, values observed, commit outcomes and final rows under Read Committed and Repeatable Read. Compare with Serializable.",
      "Provide a safe version and specify what the application reports or retries when a competing closure wins.",
    ],
    constraints: [
      "Use counters(store_id, counter_id, is_open) with a unique pair of store and counter IDs. Each session starts from a fresh transaction in the same database.",
      "Reset the fixture between trials. Both initial checks must complete before either original update. Other stores must remain independently operable.",
    ],
    example:
      "Two operators simultaneously request closure of A and B at store 7. The safe flow may close A or B. It must never commit both closures, even if a failed request is retried.",
    rubric: [
      "Does my two-session transcript identify exactly what each transaction could see?",
      "Can I justify each isolation-level outcome using PostgreSQL semantics and distinguish possible outcomes from guaranteed ones?",
      "Does a retry after a competing commit recheck the rule and report the right result?",
      "Can I test unrelated stores concurrently and explain the cost of the stronger guarantee?",
    ],
    sources: readings(articles.isolation, {
      title: "Concurrency Control",
      publisher: "PostgreSQL",
      url: "https://www.postgresql.org/docs/current/mvcc.html",
    }),
  },
  {
    id: "INT-021",
    track: "cs",
    title: "Concurrent reservation deadlock",
    minutes: 45,
    format: "SQL",
    brief:
      "Two Orbit packers reserve the same pair of SKUs in different orders. Write a reproducible PostgreSQL session transcript for the deadlock, then design and test a reservation operation that completes safely under contention.",
    requirements: [
      "Use two transactions that each reserve one unit of A and one of B. Session X changes A first and session Y changes B first. Show the wait relationships and possible outcomes.",
      "Make reservation of the whole order atomic. A shortage must leave all quantities unchanged for that order, and retrying the same order must never deduct twice.",
      "Provide SQL for the revised operation. Describe how callers distinguish insufficient stock, a previous success and a transient failure.",
    ],
    constraints: [
      "Use stock(sku, units) with unique SKU and non-negative integer units. A reservation has a unique order ID and up to 50 distinct SKU lines. You may define additional tables.",
      "Begin with A = 2 and B = 2. Either session may be aborted. Keep unrelated SKU reservations independent.",
    ],
    example:
      "Orders X and Y each need one A and one B. After both succeed, including any necessary retry, A = 0 and B = 0. Replaying X must leave both counts at zero. With only one B initially, exactly one order can succeed.",
    rubric: [
      "Can I identify both sides of the wait and account for every write after an abort?",
      "Do tests cover either victim, a late shortage and a replay after the client lost a success response?",
      "Can I show that each accepted order deducts exactly once and failed orders leave no partial reservation?",
      "Can I justify the contention, retry cost and operational signals of the revised contract?",
    ],
    sources: readings(
      {
        title: "Explicit Locking",
        publisher: "PostgreSQL",
        url: "https://www.postgresql.org/docs/current/explicit-locking.html",
      },
      {
        title: "Transactions",
        publisher: "PostgreSQL",
        url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
      },
    ),
  },
];
