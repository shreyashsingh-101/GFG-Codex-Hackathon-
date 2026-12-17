import { casesFor } from "./case";
const patterns =
  "https://learn.microsoft.com/en-us/azure/architecture/patterns/";
const full = casesFor("Full-Stack", "Orbit Shop model");
export const fullStack = [
  full<string[]>(
    42,
    "Intermediate",
    "The double checkout",
    "SYS-003",
    "The browser retries after losing the checkout response. Each entry is buyer:operation. A buyer may deliberately place multiple orders. Operation IDs are unique only within a buyer.",
    "Count durable orders after replay.",
    [
      ["Double click", ["A:1", "A:1"], 1],
      ["Different buyers", ["A:1", "B:1"], 2],
      ["Return purchase", ["A:1", "A:2", "A:1"], 2],
    ],
    [
      ["Insert on every request", (a) => a.length],
      [
        "Deduplicate by buyer alone",
        (a) => new Set(a.map((x) => x.split(":")[0])).size,
      ],
      ["Atomically claim buyer and operation together", (a) => new Set(a).size],
    ],
    "Separate repeated delivery from a new purchase.",
    "A stable key must survive retries without merging independent orders.",
    "Use a durable uniqueness constraint on the scoped operation and return the original result for a retry. A disabled button alone cannot enforce this.",
    patterns + "retry",
  ),
  full<number[]>(
    43,
    "Starter",
    "The optimistic cart rolls back too far",
    "REACT-001",
    "The browser starts at quantity 2 and optimistically adds one for every click. Responses are listed in arrival order. One means committed and zero means rejected.",
    "Return the final displayed quantity after all responses.",
    [
      ["Late failure", [1, 0], 3],
      ["Both committed", [1, 1], 4],
      ["Both rejected", [0, 0], 2],
    ],
    [
      ["Keep all optimistic increments", (a) => 2 + a.length],
      [
        "Revert each rejected increment only",
        (a) => 2 + a.length - a.filter((v) => !v).length,
      ],
      [
        "Restore the starting snapshot on any failure",
        (a) => (a.includes(0) ? 2 : 2 + a.length),
      ],
    ],
    "Which mutation owns the failed increment?",
    "A stale snapshot can erase later successful edits.",
    "Track pending mutations independently. For additive operations undo just the rejected deltas and reconcile with server state.",
    "https://react.dev/reference/react/useOptimistic",
  ),
  full<number[]>(
    44,
    "Intermediate",
    "Live stock moves backwards",
    "JS-003",
    "A reconnect delivers older events after a fresh snapshot. Input lists [revision, units] pairs flattened in arrival order. The screen starts at revision 1 with 8 units.",
    "Display the stock from the greatest revision.",
    [
      ["Reordered", [3, 7, 2, 9], 7],
      ["Stale snapshot", [0, 15], 8],
      ["Restock", [2, 6, 3, 12], 12],
    ],
    [
      ["Use the last arrival", (a) => a.at(-1)],
      [
        "Retain only newer revisions",
        (a) => {
          let rev = 1,
            qty = 8;
          for (let i = 0; i < a.length; i += 2)
            if (a[i] > rev) {
              rev = a[i];
              qty = a[i + 1];
            }
          return qty;
        },
      ],
      [
        "Always keep the minimum stock",
        (a) => Math.min(8, ...a.filter((_, i) => i % 2)),
      ],
    ],
    "The smallest quantity need not be the newest.",
    "Compare version metadata before applying a payload.",
    "Use a monotonic per-product revision for snapshots and updates. Delivery time alone cannot order reconnects.",
    "https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html",
  ),
  full<number[]>(
    45,
    "Intermediate",
    "The last unit sells twice",
    "SYS-002",
    "Every buyer saw stock at page load. Requests reach the reservation service together. Input is [available units, concurrent buyers].",
    "Report [confirmed reservations, remaining stock] without overselling.",
    [
      ["Last unit", [1, 3], [1, 0]],
      ["Enough stock", [5, 3], [3, 2]],
      ["Sold out", [0, 1], [0, 0]],
    ],
    [
      [
        "Trust the initial availability check",
        ([s, n]) => (s ? [n, s - n] : [0, 0]),
      ],
      ["Clamp the displayed stock only", ([s, n]) => [n, Math.max(0, s - n)]],
      [
        "Reserve with an atomic conditional decrement",
        ([s, n]) => {
          let confirmed = 0;
          while (n-- > 0 && s > 0) {
            s--;
            confirmed++;
          }
          return [confirmed, s];
        },
      ],
    ],
    "Count confirmations as well as the displayed quantity.",
    "A check followed by an independent write leaves a race.",
    "A single conditional update can claim a unit only while stock is positive. Confirm a purchase only after a successful reservation.",
    patterns + "compensating-transaction",
  ),
  full<number[]>(
    46,
    "Intermediate",
    "Catalogue pagination repeats a product",
    "NEXT-002",
    "IDs descend by creation order. Page one ended at ID 8 after three items. While scrolling, newer entries may arrive or disappear. Input is the current sorted ID list.",
    "Return the next two IDs strictly older than the cursor.",
    [
      ["New arrival", [11, 10, 9, 8, 7, 6], [7, 6]],
      ["Cursor removed", [10, 9, 7, 6], [7, 6]],
      ["End of feed", [10, 9, 8, 7], [7]],
    ],
    [
      ["Use a fixed offset of three", (a) => a.slice(3, 5)],
      [
        "Filter by ID less than the cursor then limit",
        (a) => a.filter((id) => id < 8).slice(0, 2),
      ],
      ["Include the cursor row", (a) => a.filter((id) => id <= 8).slice(0, 2)],
    ],
    "Offsets shift as rows change.",
    "Use a strict boundary that works even if the cursor row is gone.",
    "Keyset pagination uses a stable unique ordering. A real nonunique timestamp also needs a tie-breaker.",
    "https://learn.microsoft.com/en-us/ef/core/querying/pagination",
  ),
  full<number[]>(
    47,
    "Intermediate",
    "The N plus one product grid",
    "NEXT-001",
    "The API loads all product cards in one query. A second table stores vendors. Input is the vendor ID for each card. One vendor query can batch at most three distinct IDs.",
    "Minimise total queries including the product query.",
    [
      ["Repeated vendor", [1, 1, 2], 2],
      ["Batch boundary", [1, 2, 3, 4], 3],
      ["No cards", [], 1],
    ],
    [
      ["Query once per product", (a) => 1 + a.length],
      ["Query once per distinct vendor", (a) => 1 + new Set(a).size],
      [
        "Deduplicate and batch in groups of three",
        (a) => 1 + Math.ceil(new Set(a).size / 3),
      ],
    ],
    "Two cards may share a vendor.",
    "Count distinct IDs and round up the number of batches.",
    "Gather vendor keys first, batch reads, then map results back to cards by key.",
    "https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying",
  ),
  full<number[]>(
    48,
    "Intermediate",
    "The wrong cart version wins",
    "REACT-001",
    "Two browser tabs edit a cart. Input gives the expected revision on each submitted write. The server starts at revision 1 and increments after each accepted write.",
    "Return HTTP status codes in arrival order. Reject stale If-Match writes with 412.",
    [
      ["Competing tabs", [1, 1], [200, 412]],
      ["Refetched", [1, 2], [200, 200]],
      ["Future version", [5, 1], [412, 200]],
    ],
    [
      ["Accept every submission", (a) => a.map(() => 200)],
      [
        "Compare and advance in one operation",
        (a) => {
          let rev = 1;
          return a.map((v) => {
            if (v !== rev) return 412;
            rev++;
            return 200;
          });
        },
      ],
      [
        "Compare against the initial page revision",
        (a) => a.map((v) => (v === 1 ? 200 : 412)),
      ],
    ],
    "Advance only on success.",
    "The comparison must use the current server revision.",
    "A strong validator with If-Match prevents lost updates when the server enforces it atomically. On failure refetch and reconcile.",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match",
  ),
  full<{ name?: string; phone?: string | null }>(
    49,
    "Starter",
    "Clearing a phone number fails",
    "REACT-001",
    "The profile form submits a partial update. Missing fields should keep their current values. A null phone explicitly clears it. Current name is Ari and phone is 555.",
    "Return [name, phone] after applying the patch. Use null for a cleared phone.",
    [
      ["Omitted phone", { name: "Bo" }, ["Bo", "555"]],
      ["Explicit removal", { phone: null }, ["Ari", null]],
      ["Changed phone", { phone: "123" }, ["Ari", "123"]],
    ],
    [
      [
        "Replace missing fields with null",
        (p) => [p.name ?? null, p.phone ?? null],
      ],
      [
        "Use nullish fallback everywhere",
        (p) => [p.name ?? "Ari", p.phone ?? "555"],
      ],
      [
        "Distinguish omitted keys from explicit null",
        (p) => [p.name ?? "Ari", Object.hasOwn(p, "phone") ? p.phone : "555"],
      ],
    ],
    "Compare an absent key with a present null.",
    "Presence and value carry different instructions.",
    "Use an explicit patch contract. Check field presence before deciding to preserve or remove a stored value.",
    "https://www.rfc-editor.org/rfc/rfc7396",
  ),
  full<string[]>(
    50,
    "Intermediate",
    "A cancelled order ships",
    "SYS-001",
    "Order events can repeat or arrive after cancellation. Start at created. Payment moves created to paid. Only paid orders ship. Cancel is allowed before shipping and both shipped and cancelled are terminal.",
    "Return the final state after replaying the received events.",
    [
      ["Late payment", ["cancelled", "paid", "shipped"], "cancelled"],
      ["Early shipment", ["shipped", "paid"], "paid"],
      ["Late cancellation", ["paid", "shipped", "cancelled"], "shipped"],
      ["Duplicate", ["paid", "paid", "shipped"], "shipped"],
    ],
    [
      ["Let the last event win", (a) => a.at(-1)],
      [
        "Check each transition against the persisted state",
        (a) =>
          a.reduce((state, event) => {
            if (state === "cancelled" || state === "shipped") return state;
            if (
              event === "cancelled" ||
              (event === "paid" && state === "created") ||
              (event === "shipped" && state === "paid")
            )
              return event;
            return state;
          }, "created"),
      ],
      [
        "Allow cancellation to override any shipment",
        (a) => (a.includes("cancelled") ? "cancelled" : a.at(-1)),
      ],
    ],
    "Test both orders of shipping and cancellation.",
    "Terminal states reject later transitions.",
    "Persist the state transition transactionally. Prevent duplicate events from re-running irreversible fulfilment work.",
    patterns + "publisher-subscriber",
  ),
];
