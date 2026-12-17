import { casesFor } from "./case";
const docs = "https://nextjs.org/docs/app/";
const next = casesFor("Next.js", "Next.js 16 model");
export const nextCases = [
  next<string[]>(
    25,
    "Starter",
    "Shipping the whole product page",
    "NEXT-001",
    "The product route includes static copy and interactive leaves. Each listed module costs one size unit. Only Cart and Gallery need browser state. Assume independent leaves.",
    "Count the minimum number of client modules.",
    [
      ["Typical product", ["Title", "Gallery", "Cart"], 2],
      ["Read only", ["Title", "Copy"], 0],
      ["Only gallery", ["Gallery"], 1],
    ],
    [
      ["Move the entire page to the client", (a) => a.length],
      [
        "Put boundaries around interactive leaves",
        (a) => a.filter((v) => v === "Cart" || v === "Gallery").length,
      ],
      [
        "Make only Cart a client component",
        (a) => a.filter((v) => v === "Cart").length,
      ],
    ],
    "Which components need event handlers?",
    "Marking a module as client includes its transitive imports.",
    "Keep the product parent on the server. Move the interactive leaves behind narrow boundaries. Real bundle sizes depend on shared imports.",
    "https://nextjs.org/docs/app/getting-started/server-and-client-components",
  ),
  next<number[]>(
    26,
    "Intermediate",
    "The product waterfall",
    "NEXT-003",
    "Product and review reads can start together. Recommendations need the product result only. Inputs are [product, reviews, recommendations] in ms.",
    "Minimise time until all three results are ready while respecting dependencies.",
    [
      ["Slow reviews", [50, 400, 100], 400],
      ["Slow recommendations", [200, 50, 300], 500],
      ["Equal branches", [20, 40, 20], 40],
    ],
    [
      ["Await every read in order", (a) => a.reduce((n, t) => n + t, 0)],
      [
        "Start recommendations when product resolves",
        ([p, r, s]) => Math.max(p + s, r),
      ],
      [
        "Wait for both before recommendations",
        ([p, r, s]) => Math.max(p, r) + s,
      ],
    ],
    "Draw the two independent paths.",
    "The last read has exactly one dependency.",
    "Start reviews alongside the product promise. Chain recommendations from product and await both branches.",
    docs + "getting-started/fetching-data",
  ),
  next<number[]>(
    27,
    "Starter",
    "A spinner hides the whole catalogue",
    "NEXT-003",
    "Price and social proof resolve independently. Delays are [price, reviews] in ms. Each widget may appear when ready.",
    "Report earliest visibility [price, reviews] without revealing unfinished content.",
    [
      ["Price first", [30, 500], [30, 500]],
      ["Reviews first", [100, 40], [100, 40]],
      ["Together", [50, 50], [50, 50]],
    ],
    [
      ["One shared Suspense boundary", (a) => a.map(() => Math.max(...a))],
      ["Wait for price above both widgets", ([p, r]) => [p, Math.max(p, r)]],
      ["Sibling Suspense boundaries", (a) => a],
    ],
    "Find the slowest promise in each boundary.",
    "Independent boundaries can reveal in either order.",
    "Start both reads without awaiting either in the parent. Sibling boundaries allow progressive HTML, subject to buffering.",
    docs + "getting-started/fetching-data",
  ),
  next<string>(
    28,
    "Starter",
    "Missing repeated filters",
    "NEXT-002",
    "A shared catalogue URL can repeat the brand parameter. Brand names may contain spaces or ampersands.",
    "Recover every decoded brand in URL order.",
    [
      ["Two filters", "brand=A&brand=B", ["A", "B"]],
      ["Encoded", "brand=A%26B&brand=Red+Hat", ["A&B", "Red Hat"]],
      ["No filter", "q=hat", []],
    ],
    [
      [
        "Keep the first brand only",
        (q) => new URLSearchParams(q).getAll("brand").slice(0, 1),
      ],
      [
        "Split on ampersands without decoding",
        (q) =>
          q
            .split("&")
            .filter((v) => v.startsWith("brand="))
            .map((v) => v.slice(6)),
      ],
      [
        'Use searchParams.getAll("brand")',
        (q) => new URLSearchParams(q).getAll("brand"),
      ],
    ],
    "Repeated keys carry separate selections.",
    "The client hook exposes a read-only URLSearchParams interface.",
    "getAll preserves repeats and handles decoding. In an App Router page the server searchParams prop instead resolves to an object.",
    docs + "api-reference/functions/use-search-params",
  ),
  next<number[]>(
    29,
    "Intermediate",
    "A static page that never refreshes",
    "NEXT-002",
    "An ISR page has a 60 s interval. Inputs are [age at request, refresh finished before next request]. Assume ages well outside the boundary, no errors and no concurrent rebuild.",
    "Return [version served immediately, version on next read]. Versions start at 1.",
    [
      ["Fresh", [10, 0], [1, 1]],
      ["Regenerating", [80, 0], [1, 1]],
      ["Refreshed", [80, 1], [1, 2]],
    ],
    [
      ["Always serve the original build", () => [1, 1]],
      [
        "Serve stale and update after regeneration",
        ([age, done]) => [1, age > 60 && done ? 2 : 1],
      ],
      [
        "Block expired reads until rebuilt",
        ([age]) => (age > 60 ? [2, 2] : [1, 1]),
      ],
    ],
    "The interval is not a periodic rebuild timer.",
    "The stale request can trigger background generation.",
    "With time-based ISR, the next eligible request triggers regeneration. A successful replacement affects later requests.",
    docs + "guides/incremental-static-regeneration",
  ),
  next<string[]>(
    30,
    "Intermediate",
    "An invalid client prop",
    "NEXT-001",
    "A server parent passes props into an interactive card. This exercise covers plain values, Date, an ordinary closure and a class instance. No Server Functions.",
    "List the prop kinds that must be adapted before crossing the boundary.",
    [
      ["Callback", ["string", "closure"], ["closure"]],
      ["Rich date", ["Date", "number"], []],
      ["Domain object", ["class", "closure"], ["class", "closure"]],
    ],
    [
      ["Assume every prop crosses", () => []],
      [
        "Reject Date and all non-primitives",
        (a) => a.filter((v) => !["string", "number"].includes(v)),
      ],
      [
        "Reject ordinary closures and custom classes",
        (a) => a.filter((v) => ["closure", "class"].includes(v)),
      ],
    ],
    "React serialization and JSON have different supported types.",
    "Dates are supported. An ordinary captured function is not a Server Function.",
    "Pass a plain record instead of a custom instance. Define local interaction callbacks on the client. React supports Date values.",
    "https://react.dev/reference/rsc/use-client",
  ),
  next<string>(
    31,
    "Starter",
    "Broken product path segments",
    "NEXT-001",
    "The shop links to products by a single dynamic slug. A literal question mark or hash must stay inside the path segment. Inputs are raw slugs.",
    "Produce a URL under /products/ with one encoded segment.",
    [
      ["Space", "blue hat", "/products/blue%20hat"],
      ["Fragment", "A#1", "/products/A%231"],
      ["Question", "why?", "/products/why%3F"],
    ],
    [
      ["Append raw slug", (s) => "/products/" + s],
      [
        "Encode the dynamic component",
        (s) => "/products/" + encodeURIComponent(s),
      ],
      [
        "Encode the whole URL with encodeURI",
        (s) => encodeURI("/products/" + s),
      ],
    ],
    "Look for the start of a query or fragment.",
    "Protect delimiters only in the variable part of the path.",
    "Encode each raw segment once. Encoding a complete URL leaves structural delimiters intact.",
    docs + "api-reference/file-conventions/dynamic-routes",
  ),
  next<string>(
    32,
    "Starter",
    "A missing SKU returns a success page",
    "NEXT-002",
    "A route handler distinguishes an absent product from an upstream outage. A discontinued item with a record is still readable.",
    "Return the appropriate HTTP status for each lookup outcome.",
    [
      ["Existing record", "discontinued", 200],
      ["Absent", "missing", 404],
      ["Unavailable", "unavailable", 503],
    ],
    [
      ["Return 200 with an error message", () => 200],
      [
        "Distinguish missing records and temporary outages",
        (s) => (s === "missing" ? 404 : s === "unavailable" ? 503 : 200),
      ],
      [
        "Map every failed lookup to 404",
        (s) => (s === "discontinued" ? 200 : 404),
      ],
    ],
    "Should a client remove the product link during an outage?",
    "A retryable server failure differs from a missing resource.",
    "Use explicit Response statuses in the handler. A page rendering notFound has separate streaming semantics.",
    docs + "getting-started/route-handlers",
  ),
  next<string[]>(
    33,
    "Intermediate",
    "Search results bleed across locales",
    "NEXT-002",
    "A server helper memoises product copy by a string key. Input is [SKU, locale] pairs in order, joined as SKU:locale in the fixture. Fields do not contain colons.",
    "Count distinct origin reads while preserving isolation across both fields.",
    [
      ["Translate", ["7:en", "7:fr"], 2],
      ["Two products", ["7:en", "8:en"], 2],
      ["Repeat", ["7:en", "7:en"], 1],
    ],
    [
      ["Key only by SKU", (a) => new Set(a.map((s) => s.split(":")[0])).size],
      ["Key by both SKU and locale", (a) => new Set(a).size],
      ["Skip memoisation", (a) => a.length],
    ],
    "Find the dimension that changes the rendered copy.",
    "A hit must be interchangeable with an origin read.",
    "Include every content-varying dimension in the key. Request memoisation and persistent caches have different lifetimes.",
    docs + "getting-started/caching",
  ),
];
