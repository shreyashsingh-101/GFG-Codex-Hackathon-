import { casesFor } from "./case";
const react = casesFor(
  "React",
  "React 19 model",
  "https://react.dev/learn/managing-state",
);
export const reactCases = [
  react<string[]>(
    17,
    "Starter",
    "The note that moved to another row",
    "REACT-001",
    "A buyer adds a gift note to SKU B. The list is filtered and reordered without unmounting B if it remains. The old order was A, B, C.",
    "Return the SKU displaying the note, or null if B was removed.",
    [
      ["Move B", ["B", "C", "A"], "B"],
      ["Filter B out", ["A", "C"], null],
      ["Keep order", ["A", "B", "C"], "B"],
    ],
    [
      ["Key rows by index", (a) => a[1] ?? null],
      ["Key by SKU", (a) => a.find((x) => x === "B") ?? null],
      ["Generate fresh keys on every render", () => null],
    ],
    "Track the row that owned the input before the reorder.",
    "Keys identify siblings across renders. New keys remount rows.",
    "A stable SKU associates state with the item. Position keys associate it with a slot.",
    "https://react.dev/learn/rendering-lists",
  ),
  react<number[]>(
    18,
    "Starter",
    "Lost adjustments in one click",
    "REACT-001",
    "One click applies a sequence of positive and negative loyalty adjustments. The balance starts at 10.",
    "Compute the final balance after all updates in the same handler.",
    [
      ["Two bonuses", [1, 2], 13],
      ["Undo", [5, -5], 10],
      ["Refund", [-3], 7],
    ],
    [
      [
        "Queue replacements from the render snapshot",
        (a) => a.reduce((_, d) => 10 + d, 10),
      ],
      ["Keep the first update", (a) => 10 + a[0]],
      ["Queue functional additions", (a) => a.reduce((n, d) => n + d, 10)],
    ],
    "Observe whether the second update sees the first.",
    "Each replacement uses the same snapshot. Each updater consumes pending state.",
    "Use setBalance(prev => prev + delta) for updates depending on earlier queued results.",
    "https://react.dev/learn/queueing-a-series-of-state-updates",
  ),
  react<number[]>(
    19,
    "Intermediate",
    "A price chart that never refreshes",
    "REACT-001",
    "A chart is memoised by its points array reference. Append the new samples without mutating the parent array [2].",
    "Return [original length, new length, changed identity]. Each input contains the new samples.",
    [
      ["One point", [4], [1, 2, true]],
      ["Batch", [6, 7], [1, 3, true]],
      ["Zero reading", [0], [1, 2, true]],
    ],
    [
      [
        "Push into current state",
        (v) => {
          const a = [2],
            b = a;
          b.push(...v);
          return [a.length, b.length, a !== b];
        },
      ],
      [
        "Copy after mutating",
        (v) => {
          const a = [2];
          a.push(...v);
          return [a.length, [...a].length, true];
        },
      ],
      [
        "Create a new array with spread",
        (v) => {
          const a = [2],
            b = [...a, ...v];
          return [a.length, b.length, a !== b];
        },
      ],
    ],
    "Check the old reference as well as the new length.",
    "Copying after mutation still corrupts the old snapshot.",
    "Build the next array from the untouched current state so shallow comparisons and history both work.",
    "https://react.dev/learn/updating-arrays-in-state",
  ),
  react<string[]>(
    20,
    "Intermediate",
    "Chat panel reconnects on every render",
    "REACT-002",
    "A support widget receives a fresh options object every render. The list records the room ID at each commit. Assume production mode.",
    "Count connections needed on mount and whenever the room changes.",
    [
      ["Unrelated renders", ["A", "A", "A"], 1],
      ["Return visit", ["A", "B", "A"], 3],
      ["Change once", ["A", "A", "B"], 2],
    ],
    [
      ["Depend on the options object", (a) => a.length],
      ["Subscribe on mount only", () => 1],
      ["Depend on roomId", (a) => a.filter((x, i) => x !== a[i - 1]).length],
    ],
    "Distinguish object identity from room identity.",
    "The same ID can appear again after a different room.",
    "Create options inside the effect, depend on the primitive room ID and clean up the previous subscription.",
    "https://react.dev/reference/react/useEffect",
  ),
  react<number[]>(
    21,
    "Intermediate",
    "The frozen order subtotal",
    "REACT-003",
    "A memoised selector uses quantity and unit price. It first ran at two units costing 10 each. Inputs are [next quantity, next price].",
    "Return the new subtotal even when just one dependency changes.",
    [
      ["Price update", [2, 12], 24],
      ["Quantity update", [3, 10], 30],
      ["No change", [2, 10], 20],
    ],
    [
      ["Memoise by quantity only", ([q, p]) => (q === 2 ? 20 : q * p)],
      [
        "Memoise by both inputs",
        ([q, p]) => (q === 2 && p === 10 ? 20 : q * p),
      ],
      ["Memoise by price only", ([q, p]) => (p === 10 ? 20 : q * p)],
    ],
    "Change only price, then only quantity.",
    "Every reactive read in the calculation affects its result.",
    "Include both inputs, or simply multiply during render when the computation is cheap.",
    "https://react.dev/reference/react/useMemo",
  ),
  react<string[]>(
    22,
    "Starter",
    "A draft leaks across customers",
    "REACT-001",
    "A support agent starts with a draft for customer A. Switching customers must clear it, but ordinary rerenders must keep it. Input lists customer IDs over time, starting with A.",
    "Report whether the original draft survives.",
    [
      ["Rerender", ["A", "A"], true],
      ["Switch", ["A", "B"], false],
      ["Switch back", ["A", "B", "A"], false],
    ],
    [
      ["Keep a fixed component key", () => true],
      ["Key the editor by customer ID", (a) => a.every((id) => id === a[0])],
      ["Use a new key on each render", (a) => a.length === 1],
    ],
    "An editor occupies the same position for two different customers.",
    "Going back does not restore unmounted local state.",
    "Using a customer-specific key remounts the editor only when identity changes.",
    "https://react.dev/learn/preserving-and-resetting-state",
  ),
  react<number>(
    23,
    "Starter",
    "The zero beside the basket",
    "REACT-001",
    "A cart badge uses count && badge. React renders numeric zero as text. A badge should appear only for positive quantities.",
    "Return the visible text for an empty or populated basket.",
    [
      ["Empty", 0, ""],
      ["One", 1, "1 item"],
      ["Many", 3, "3 items"],
    ],
    [
      ["Render count && badge", (n) => (n ? badge(n) : "0")],
      ["Always render a badge", (n) => badge(n)],
      ["Use count > 0 ? badge : null", (n) => (n > 0 ? badge(n) : "")],
    ],
    "The left operand is a number.",
    "Zero is renderable. A null branch contributes no text.",
    "Use a boolean test before rendering optional UI to avoid outputting a numeric sentinel.",
    "https://react.dev/learn/conditional-rendering",
  ),
  react<number[]>(
    24,
    "Intermediate",
    "Typing stalls on every parent update",
    "REACT-003",
    "A memoised child receives only a callback that reads the current product ID. IDs are listed once per parent render. Assume successful memo bailouts.",
    "Return [child renders, ID read by the last callback].",
    [
      ["Repeated product", [2, 2, 2], [1, 2]],
      ["Switch", [2, 3, 3], [2, 3]],
      ["Return", [7, 2, 7], [3, 7]],
    ],
    [
      ["Inline handler each time", (a) => [a.length, a.at(-1)]],
      [
        "Cache callback by product ID",
        (a) => [a.filter((x, i) => x !== a[i - 1]).length, a.at(-1)],
      ],
      ["Cache forever with an empty dependency list", (a) => [1, a[0]]],
    ],
    "Check both render frequency and captured values.",
    "A stable callback can still read stale state.",
    "useCallback with the product ID updates the capture when needed. Measure first because memoisation has overhead.",
    "https://react.dev/reference/react/useCallback",
  ),
];
function badge(n: number) {
  return n === 1 ? "1 item" : n + " items";
}
