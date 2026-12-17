export const reactGuides = {
  "EXP-014": {
    concept: "What each queued update reads",
    theory:
      "A React event handler sees the state snapshot from the render that created it. Calling the setter queues a change while that snapshot stays fixed. Orbit can queue either a replacement quantity calculated from the snapshot or a function that receives the pending quantity. React processes the queue in order, so the distinction matters when several gifts arrive in one click.",
    practical:
      "Set Updates to 4 and step through Snapshot replacement, then Functional updater. Compare Snapshot and Pending on the second queue entry. Which value can reflect the first increment before React commits?",
  },
  "EXP-015": {
    concept: "A stock ticker needs a lifetime",
    theory:
      "An interval callback keeps the product ID from the render that created it. An effect’s dependencies determine when React needs to replace that subscription. The cleanup function can clear the old interval before the replacement starts and clear the final interval when the ticker leaves the page. Following the right product and releasing timers are separate responsibilities.",
    practical:
      "Choose Clear timer. Compare Mount only with Product ID and inspect Captures on the last Subscribe step. Can both runs leave zero active timers while tracking different products before unmount?",
  },
  "EXP-016": {
    concept: "Equal chart data can have a new identity",
    theory:
      "By default, React checks each prop of a memoised component with Object.is. Two freshly created objects can contain the same chart values and still compare unequal. Keeping the same series object when its data is unchanged can let the chart skip a render. The model counts chart operations and leaves out the cost of comparing props.",
    practical:
      "Set operations per render to 1,200. Compare New object with Stable object and inspect the Plain and Memo counts after the first parent update. Which calculation does a stable reference let the chart skip?",
  },
  "EXP-017": {
    concept: "Where a favourite click starts rendering",
    theory:
      "A state update schedules work for the component that owns the state. If the grid owns every favourite, a click can send fresh props to all rows. A new callback reference can make even an unchanged row render again. If the button owns its own flag, its update can stay inside the button. The model counts row renders separately from button updates.",
    practical:
      "Set Callback to Recreated. Compare Grid with Button and note the row count after one click. Repeat with Stable. Under which state owner does callback identity change the amount of row work?",
  },
  "EXP-018": {
    concept: "Keys decide which row keeps a note",
    theory:
      "React uses keys to match siblings across renders. A product row can display a different label from its new props while retaining a draft in its local state. If the key represents a list position, the draft stays at that position when Orbit reorders the list. A key tied to the product lets React recognise it after the move.",
    practical:
      "Move one row using Position. Predict which product appears first and whose draft it carries. Check the first reconciliation step, then switch to SKU. What changes even though the product order stays the same?",
  },
  "EXP-019": {
    concept: "Batching changes how often the basket updates",
    theory:
      "A commit is when React applies an update to the interface. React can batch multiple state updates from one click into a single commit. Separate clicks each see a fresh quantity in this model. Grouping more increments into each click reduces the number of commits, but the queue still has to preserve every item the shopper added.",
    practical:
      "Choose Snapshot replacement and compare one update per click with three. Record Count and Commits. Keep three updates and switch to Functional updater. Which metric changes when only the queue entries change?",
  },
  "EXP-020": {
    concept: "Match the form lifetime to the buyer",
    theory:
      "React preserves local state when the same component keeps its place and key in the tree. Changing the key starts a new form with fresh state. In Orbit, moving from cart to delivery changes the view, while switching buyers changes who owns the note. Resetting at the wrong transition can lose an edit or expose it to another buyer.",
    practical:
      "Leave Extra reset at None. Compare Constant with New on every view. Inspect the draft when A opens delivery and when B takes over. Which transition should start with an empty note?",
  },
  "EXP-021": {
    concept: "Why a subtotal can fall one render behind",
    theory:
      "Orbit can calculate a subtotal directly from the current basket lines. Storing a second copy in state creates a period when new prices and an old total can coexist. An effect that corrects the total after a commit schedules another update. This model counts those stale commits, even though the browser might never paint them as visible frames.",
    practical:
      "Fix Edits per group at 3. Step through After commit and count the corrections, then try During render. How many commits does each group need once you exclude the initial mount?",
  },
  "EXP-022": {
    concept: "Which changes deserve a new connection?",
    theory:
      "React compares each effect dependency with its previous value using Object.is. A freshly allocated options object compares unequal on every render, even while the shopper stays in the same product chat. Using the room name as the dependency lets repeated visits reuse a connection. Cleanup determines what happens to the old connection when the room changes or the chat closes.",
    practical:
      "Choose Disconnect and compare the two dependency options. Watch the second hat render and the first bag render. Why can both runs end with zero connections while opening different numbers along the way?",
  },
  "EXP-023": {
    concept: "Undo a pending change without losing a confirmed one",
    theory:
      "An optimistic interface shows a change before the server confirms it. While the request is pending, Orbit may receive another successful update. A saved basket snapshot then predates both changes. Tracking each pending line separately lets the interface remove a rejected change while keeping later confirmations. Here the model uses simple additions, so each line has a clear effect on the total.",
    practical:
      "Choose a pending price of $25. Compare Restore snapshot with Keep everything and read the total just before rejection. Which part of that total has the server confirmed since the snapshot?",
  },
} as const;
