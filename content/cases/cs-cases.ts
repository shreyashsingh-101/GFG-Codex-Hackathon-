import { lab } from "./define";

export const csCases = {
  "cs-os": lab(
    "Virtual memory",
    "Orbit scans a contiguous 6 KiB image in memory with 4 KiB pages. Count every virtual page containing at least one byte of the image.",
    "Start within the first page",
    [
      "Offset 2 KiB",
      "Two pages. The first holds 2 KiB and the second holds the remaining 4 KiB.",
    ],
    [
      "Offset 3 KiB",
      "Three pages. The first holds 1 KiB, the second 4 KiB and the third 1 KiB.",
    ],
    "Orbit’s estimator always reports two pages, even for a start 3 KiB into the page. Which change accounts for every alignment?",
    "Divide the sum of offset and length by page size, then round up",
    "Round up length divided by page size, then add one for every nonzero offset",
    "The offset uses part of the first page. A nonzero offset adds a page only when the unused prefix pushes the last byte past a page boundary.",
  ),
  "cs-networks": lab(
    "TCP/IP",
    "An Orbit scanner sends two fixed-size 4-byte tags in a TCP stream. The reader keeps incomplete tags between reads. Inspect its state after the first read.",
    "Bytes returned by the first read",
    ["3 bytes", "No complete tag. All 3 bytes wait for the fourth byte."],
    ["6 bytes", "One complete tag. The remaining 2 bytes start the next tag."],
    "A replacement reader treats each read as a whole tag. Some tags arrive cut short and others run together. Which repair handles both cases?",
    "Buffer incoming bytes and consume each complete group of four in order",
    "Request at most four bytes per read and emit each read immediately",
    "TCP preserves byte order but can split the data across reads. A four-byte limit still permits short reads, so the reader must retain unfinished groups.",
  ),
  "cs-dbms": lab(
    "Normalisation",
    "Orbit keeps one current pickup address per depot. Depot D serves six routes. Count the rows that must change when D moves.",
    "Storage for the current address",
    [
      "Copy into every route",
      "Six route rows must change because each contains its own copy.",
    ],
    [
      "Keep on the depot row",
      "One depot row changes. All six routes still refer to D by ID.",
    ],
    "After a move, two routes still display the old pickup address. Which repair prevents conflicting copies while preserving route membership?",
    "Store the current address once per depot and look it up by depot ID",
    "Add a database index on the routes table’s address column",
    "The address depends on the depot. An index can speed up lookups while leaving each route free to hold a different address.",
  ),
  "cs-sql": lab(
    "Joins",
    "Orbit lists depots A and B. A has one open ticket and one closed ticket. B has only a closed ticket. Left join depots to tickets by depot ID.",
    "Where the open-ticket condition applies",
    [
      "In the join condition",
      "Two rows. A matches its open ticket and B has null ticket fields.",
    ],
    [
      "In WHERE after the join",
      "One row. Only A’s open ticket passes the final filter.",
    ],
    "A report must include every depot and show only open tickets. B vanishes. Which SQL repair also handles depots with closed tickets only?",
    "Move the open-ticket test into ON and remove the final ticket filter",
    "Keep the final filter but also accept rows with a null ticket ID",
    "B matches a closed ticket before WHERE runs, so it never gets a null row in that version. Filtering during the join preserves B as unmatched.",
  ),
  "cs-oop": lab(
    "Inheritance",
    "Three Orbit product objects inherit a 14-day return window from one prototype. One product also has its own 30-day override. The other two have no override.",
    "Update to the prototype",
    [
      "Keep 14 days",
      "Two products allow 14 days. The product with its own setting allows 30.",
    ],
    [
      "Change to 21 days",
      "Two products now allow 21 days. The override still allows 30.",
    ],
    "Orbit retires the override. This product must follow all future changes to the default. What should happen to its configurable own property?",
    "Delete the property from this product so lookup reaches its prototype",
    "Copy the prototype’s current value into this product’s own property",
    "A copied value hides the prototype even if both values agree today. Deleting the override lets future reads find the inherited value.",
  ),
  "cs-web": lab(
    "Accessibility",
    "Orbit has two text inputs in order, Billing and Delivery. Both are enabled. Their visible labels use explicit for attributes. Activate the Delivery label.",
    "Input IDs and label targets",
    [
      "Both pairs use postcode",
      "Billing receives focus because it is the first input with the matching ID.",
    ],
    [
      "Each pair has its own ID",
      "Delivery receives focus because only the delivery input matches its label.",
    ],
    "When a shopper clicks Delivery, focus moves to Billing. Which change restores a distinct label association for each field?",
    "Give each input a unique ID and match its own label’s for value to that ID",
    "Give each input a different name while keeping both IDs the same",
    "Explicit labels resolve by ID. Different form submission names leave the duplicate label targets unchanged.",
  ),
  "cs-engineering": lab(
    "Performance analysis",
    "Orbit serves 90 cached searches at 20 ms each and 10 uncached searches at 220 ms each. Compare two ways to report latency.",
    "Averaging method",
    [
      "Weight each request equally",
      "40 ms. Total time is 1,800 plus 2,200 ms across 100 requests.",
    ],
    [
      "Weight each group equally",
      "120 ms. Averaging 20 and 220 gives the smaller group half the weight.",
    ],
    "A dashboard storing only group averages shows 120 ms as the mean across all searches. What should the metrics pipeline retain to compute that mean correctly?",
    "Each group’s total time and request count",
    "Each group’s minimum and maximum alongside its mean",
    "Summing durations and dividing by the total count weights every request equally. Extremes cannot tell the dashboard how much traffic each group served.",
  ),
};
