import { casesFor } from "./case";
const js = casesFor("JavaScript", "ECMAScript");
export const javascript = [
  js<number[]>(
    7,
    "Starter",
    "The $100 bargain",
    "JS-001",
    "A price comparison widget lists a $100 item before a $20 item. The feed supplies integer prices.",
    "Return prices from cheapest to most expensive, preserving ties.",
    [
      ["Mixed widths", [100, 20, 3], [3, 20, 100]],
      ["Duplicates", [8, 2, 2], [2, 2, 8]],
      ["Free sample", [14, 0, 9], [0, 9, 14]],
    ],
    [
      ["prices.sort()", (a) => a.sort()],
      ["prices.sort((a,b) => b-a)", (a) => a.sort((x, y) => y - x)],
      ["prices.sort((a,b) => a-b)", (a) => a.sort((x, y) => x - y)],
    ],
    "Compare the first digit of 100 and 20.",
    "A negative comparator result puts the left argument first.",
    "Default sort compares strings. Numeric subtraction orders by value and returns zero for a tie.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
  ),
  js<number | null>(
    8,
    "Starter",
    "The disappearing zero",
    "JS-002",
    "Free shipping is stored as zero. Missing quotes should use the fallback fee of 9.",
    "Return the quoted fee or the fallback when no quote exists.",
    [
      ["Free delivery", 0, 0],
      ["Unknown", null, 9],
      ["Remote zone", 15, 15],
    ],
    [
      ["fee || 9", (v) => v || 9],
      ["fee ?? 9", (v) => v ?? 9],
      ["Math.max(9, fee ?? 0)", (v) => Math.max(9, v ?? 0)],
    ],
    "List the falsy values in the feed.",
    "Only null or undefined should trigger a fallback.",
    "Nullish coalescing preserves a real zero. Logical OR treats zero as absent.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
  ),
  js<string[]>(
    9,
    "Starter",
    "Duplicate warehouse scans",
    "JS-002",
    "The scanner sends the same SKU several times. Pickers need the original route. SKU case matters.",
    "Keep each SKU once in first-seen order.",
    [
      ["Repeat scan", ["Z", "A", "Z"], ["Z", "A"]],
      ["Case matters", ["a", "A", "a"], ["a", "A"]],
      ["Empty bin", [], []],
    ],
    [
      ["Copy array", (a) => a.slice()],
      ["Iterate a Set in insertion order", (a) => [...new Set(a)]],
      ["Sort unique values", (a) => [...new Set(a)].sort()],
    ],
    "Sorting alters the pick route.",
    "A Set records the first insertion of a value.",
    "Iterating the Set eliminates repeat scans without reordering the surviving SKUs.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
  ),
  js<string>(
    10,
    "Starter",
    "Quantity with a suffix",
    "JS-001",
    "An importer accepts strings like 12boxes as valid quantities. Nonempty input must consist of decimal digits only.",
    "Return the number for digit strings and null otherwise.",
    [
      ["Units attached", "12boxes", null],
      ["Blank", "", null],
      ["Leading zeros", "007", 7],
      ["Exponent", "1e2", null],
    ],
    [
      ["parseInt(value, 10)", (v) => parseInt(v, 10)],
      ["Convert directly with Number", (v) => Number(v)],
      [
        "Check the whole string before Number",
        (v) => (/^\d+$/.test(v) ? Number(v) : null),
      ],
    ],
    "Parsing a prefix can leave a suffix.",
    "Check both ends of the string and require at least one digit.",
    "Validate the representation before converting. Number also accepts empty and exponent strings. Inputs here are small safe integers.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt",
  ),
  js<number[]>(
    11,
    "Starter",
    "All buttons open the last item",
    "JS-002",
    "A grid stores click handlers in a loop. Clicking the first card opens the final SKU.",
    "Invoke the stored handlers later and recover their individual numeric IDs.",
    [
      ["Three cards", [7, 9, 2], [7, 9, 2]],
      ["Single card", [41], [41]],
      ["Same price order", [4, 1], [4, 1]],
    ],
    [
      [
        "Capture one shared mutable ID",
        (a) => {
          let current = 0;
          return a
            .map((id) => {
              current = id;
              return () => current;
            })
            .map((fn) => fn());
        },
      ],
      ["Capture the array position", (a) => a.map((_, i) => i)],
      [
        "Capture each iteration binding",
        (a) => a.map((id) => () => id).map((fn) => fn()),
      ],
    ],
    "When is the variable actually read?",
    "A parameter binding is created for each map invocation.",
    "Closures retain bindings. Sharing a single reassigned binding makes every delayed read observe the last write.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
  ),
  js<number[]>(
    12,
    "Intermediate",
    "Parallel delivery estimates",
    "JS-003",
    "Independent carrier requests resolve in unpredictable order. The UI associates the returned array with carriers by position. Each input is a delay in ms.",
    "Return the original carrier indices in request order.",
    [
      ["Slow first", [90, 10, 40], [0, 1, 2]],
      ["Simultaneous", [5, 5], [0, 1]],
      ["One carrier", [7], [0]],
    ],
    [
      [
        "Append in settlement order",
        (a) => a.map((_, i) => i).sort((i, j) => a[i] - a[j]),
      ],
      ["Keep only the fastest", (a) => [a.indexOf(Math.min(...a))]],
      [
        "Collect by input position as Promise.all does",
        (a) => a.map((_, i) => i),
      ],
    ],
    "The first response need not belong to index zero.",
    "Promise.all associates each fulfilment with the original position.",
    "Promise.all returns values in input order for successful independent requests. This model uses indices as values.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
  ),
  js<(string | null)[]>(
    13,
    "Intermediate",
    "Partial recommendations",
    "JS-003",
    "One failed recommendation source blanks the whole rail. Null denotes a rejection and an empty string is a valid card label.",
    "Collect every fulfilled label in source order.",
    [
      ["One rejection", ["tea", null, "mug"], ["tea", "mug"]],
      ["Empty label", ["", null], [""]],
      ["No results", [null], []],
    ],
    [
      ["Drop the batch on any rejection", (a) => (a.includes(null) ? [] : a)],
      [
        "Use allSettled and select fulfilled entries",
        (a) => a.filter((v) => v !== null),
      ],
      ["Filter by truthiness", (a) => a.filter(Boolean)],
    ],
    "Failure is different from an empty label.",
    "Inspect each settlement status independently.",
    "Promise.allSettled lets the rail keep successful sources. The model marks rejected results with null.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
  ),
  js<number[]>(
    14,
    "Intermediate",
    "The cart total is off by a cent",
    "JS-001",
    "The checkout sums decimal line prices with two fractional digits. Some totals truncate to one cent less.",
    "Return total cents, including refunds.",
    [
      ["Binary fraction", [0.29], 29],
      ["Refund", [1.2, -0.1], 110],
      ["Mixed prices", [2.05, 3.15], 520],
      ["Empty", [], 0],
    ],
    [
      [
        "Truncate cents after adding",
        (a) => Math.trunc(a.reduce((n, x) => n + x, 0) * 100),
      ],
      [
        "Round each price to whole dollars",
        (a) => a.reduce((n, x) => n + Math.round(x) * 100, 0),
      ],
      [
        "Convert each line to rounded cents then sum",
        (a) => a.reduce((n, x) => n + Math.round(x * 100), 0),
      ],
    ],
    "Inspect 0.29 multiplied by 100.",
    "Use integer arithmetic after converting each small input.",
    "Binary floating point can fall just below an integer. In production prefer receiving integer minor units or a decimal representation directly.",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON",
  ),
  js<number[]>(
    15,
    "Starter",
    "Editing a saved quote",
    "JS-002",
    "A draft cart shares nested objects with a signed quote. Editing the quantity also changes the original. Inputs are original and replacement quantities.",
    "Return [original after edit, draft after edit].",
    [
      ["Add units", [2, 5], [2, 5]],
      ["Remove all", [1, 0], [1, 0]],
      ["Unchanged", [3, 3], [3, 3]],
    ],
    [
      [
        "Copy only the outer object",
        ([n, v]) => {
          const original = { line: { n } },
            draft = { ...original };
          draft.line.n = v;
          return [original.line.n, draft.line.n];
        },
      ],
      [
        "Copy the changed nested line",
        ([n, v]) => {
          const original = { line: { n } },
            draft = { ...original, line: { ...original.line, n: v } };
          return [original.line.n, draft.line.n];
        },
      ],
      ["Ignore falsy edits", ([n, v]) => [n, v || n]],
    ],
    "Compare object identity below the root.",
    "An outer spread still references the same nested object.",
    "Copy each level along the changed path. This keeps previous snapshots usable without duplicating unrelated branches.",
    "https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy",
  ),
  js<number[]>(
    16,
    "Intermediate",
    "A noisy autosave timer",
    "JS-001",
    "A trailing autosave waits 200 ms after edits. Input lists edit times in ms. A due timer fires before an edit at the same instant.",
    "Return save timestamps for all editing bursts.",
    [
      ["Dense typing", [0, 50, 150], [350]],
      ["Separate bursts", [0, 100, 400], [300, 600]],
      ["Tie", [0, 200], [200, 400]],
    ],
    [
      ["Schedule every edit", (a) => a.map((t) => t + 200)],
      [
        "Replace only a pending timer",
        (a) =>
          a
            .filter((t, i) => i === a.length - 1 || a[i + 1] - t >= 200)
            .map((t) => t + 200),
      ],
      [
        "Keep only the last save of the session",
        (a) => a.slice(-1).map((t) => t + 200),
      ],
    ],
    "An idle gap can finish a save before the next edit.",
    "Replace the prior timer only while its deadline is in the future.",
    "Trailing debouncing emits once per burst. This deterministic timeline specifies tie order explicitly.",
    "https://developer.mozilla.org/en-US/docs/Glossary/Debounce",
  ),
];
