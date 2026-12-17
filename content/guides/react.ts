export const reactGuides = {
  "EXP-014": {
    level: "Beginner",
    order: 1,
    controls: {
      Updates:
        "Set how many times the gift button queues an increment in one click. Each call adds a Queue step before React commits the quantity.",
      "Queue entries":
        "Snapshot replacement writes the starting quantity plus one each time. Functional updater adds one to the pending quantity from the previous step.",
    },
    check:
      "The basket must contain exactly five gifts after the click. Check the final count at Commit, since several queued entries can write the same quantity.",
    concept: "What each queued update reads",
    theory:
      "A React event handler sees the state snapshot from the render that created it. Calling the setter queues a change while that snapshot stays fixed. Orbit can queue either a replacement quantity calculated from the snapshot or a function that receives the pending quantity. React processes the queue in order, so the distinction matters when several gifts arrive in one click.",
    practical:
      "Set Updates to 4 and step through Snapshot replacement, then Functional updater. Compare Snapshot and Pending on the second queue entry. Which value can reflect the first increment before React commits?",
  },
  "EXP-015": {
    level: "Beginner",
    order: 3,
    controls: {
      Watch:
        "Mount only subscribes to the first product. Product ID starts another subscription whenever the product changes, so the captured ID changes too.",
      Disposal:
        "Clear timer stops the interval before the effect runs again and on unmount. Leave timer running keeps every interval active.",
    },
    check:
      "No timer may remain active after unmount. This check measures cleanup alone, so also inspect the last captured ID to see which product the ticker followed.",
    concept: "A stock ticker needs a lifetime",
    theory:
      "An interval callback keeps the product ID from the render that created it. An effect’s dependencies determine when React needs to replace that subscription. The cleanup function can clear the old interval before the replacement starts and clear the final interval when the ticker leaves the page. Following the right product and releasing timers are separate responsibilities.",
    practical:
      "Choose Clear timer. Compare Mount only with Product ID and inspect Captures on the last Subscribe step. Can both runs leave zero active timers while tracking different products before unmount?",
  },
  "EXP-016": {
    level: "Intermediate",
    order: 7,
    controls: {
      "Series prop":
        "New object creates a fresh reference on every parent render. Stable object passes the same reference while the chart values stay unchanged.",
      "Operations per render":
        "Set how many calculations each chart performs every time it renders. Multiply each chart’s render count by this cost to compare total work.",
    },
    check:
      "Keep the memoised chart at or below 800 operations in total. The plain chart must use at least 4,900 operations across seven renders to represent the required level of detail.",
    concept: "Equal chart data can have a new identity",
    theory:
      "By default, React checks each prop of a memoised component with Object.is. Two freshly created objects can contain the same chart values and still compare unequal. Keeping the same series object when its data is unchanged can let the chart skip a render. The model counts chart operations and leaves out the cost of comparing props.",
    practical:
      "Set operations per render to 1,200. Compare New object with Stable object and inspect the Plain and Memo counts after the first parent update. Which calculation does a stable reference let the chart skip?",
  },
  "EXP-017": {
    level: "Advanced",
    order: 9,
    controls: {
      "State owner":
        "Grid updates the parent and passes each row its favourite flag. Button keeps the change inside the clicked button, below the row.",
      Callback:
        "Recreated passes a fresh function to every row when the grid renders. Stable reuses the function so an unchanged row can skip rendering.",
    },
    check:
      "Stay within 12 row renders across the initial display and four clicks. The eight starting rows count toward the limit, while updates inside a button alone do not.",
    concept: "Where a favourite click starts rendering",
    theory:
      "A state update schedules work for the component that owns the state. If the grid owns every favourite, a click can send fresh props to all rows. A new callback reference can make even an unchanged row render again. If the button owns its own flag, its update can stay inside the button. The model counts row renders separately from button updates.",
    practical:
      "Set Callback to Recreated. Compare Grid with Button and note the row count after one click. Repeat with Stable. Under which state owner does callback identity change the amount of row work?",
  },
  "EXP-018": {
    level: "Beginner",
    order: 2,
    controls: {
      "Row key":
        "Position matches each row to its previous list slot. SKU matches it to the product code, which stays the same when products move.",
      "Move rows":
        "Choose how many products to take from the front and place at the end, in order. Compare the new first product with its draft.",
    },
    check:
      "All four products must keep their own notes after the move. A misplaced draft means a row displays a note that originally belonged to another product.",
    concept: "Keys decide which row keeps a note",
    theory:
      "React uses keys to match siblings across renders. A product row can display a different label from its new props while retaining a draft in its local state. If the key represents a list position, the draft stays at that position when Orbit reorders the list. A key tied to the product lets React recognise it after the move.",
    practical:
      "Move one row using Position. Predict which product appears first and whose draft it carries. Check the first reconciliation step, then switch to SKU. What changes even though the product order stays the same?",
  },
  "EXP-019": {
    level: "Intermediate",
    order: 4,
    controls: {
      "Updates per click":
        "Divide six increments into groups of this size. Each group gets a separate click, a fresh starting quantity and one commit.",
      "Queue entries":
        "Snapshot replacement adds one to the same starting quantity throughout a click. Functional updater builds on each pending result.",
    },
    check:
      "Finish with all six items in at most two commits. Count the commits from clicks only and check the final quantity for any increments lost within a group.",
    concept: "Batching changes how often the basket updates",
    theory:
      "A commit is when React applies an update to the interface. React can batch multiple state updates from one click into a single commit. Separate clicks each see a fresh quantity in this model. Grouping more increments into each click reduces the number of commits, but the queue still has to preserve every item the shopper added.",
    practical:
      "Choose Snapshot replacement and compare one update per click with three. Record Count and Commits. Keep three updates and switch to Functional updater. Which metric changes when only the queue entries change?",
  },
  "EXP-020": {
    level: "Intermediate",
    order: 5,
    controls: {
      "Form key":
        "Constant keeps the same form throughout, while Buyer ID starts a new form when the buyer changes. New on every view starts fresh at every step.",
      "Extra reset":
        "None leaves the draft’s lifetime to the form key. Every transition clears the note even when the form keeps its key.",
    },
    check:
      "Buyer A must still see the note on delivery, and buyer B must start with a blank form. A missing note for A counts as a lost edit and a visible note for B counts as a leak.",
    concept: "Match the form lifetime to the buyer",
    theory:
      "React preserves local state when the same component keeps its place and key in the tree. Changing the key starts a new form with fresh state. In Orbit, moving from cart to delivery changes the view, while switching buyers changes who owns the note. Resetting at the wrong transition can lose an edit or expose it to another buyer.",
    practical:
      "Leave Extra reset at None. Compare Constant with New on every view. Inspect the draft when A opens delivery and when B takes over. Which transition should start with an empty note?",
  },
  "EXP-021": {
    level: "Intermediate",
    order: 6,
    controls: {
      "Derive total":
        "With After commit, the first commit keeps the old subtotal and a second one corrects it. During render calculates the subtotal from the new prices before committing.",
      "Edits per group":
        "Choose how many of the six price edits arrive together. Larger groups mean fewer occasions to update the subtotal.",
    },
    check:
      "Use at most four commits including the initial mount, with zero stale frames. A commit with an outdated subtotal counts as stale even if a correction follows immediately.",
    concept: "Why a subtotal can fall one render behind",
    theory:
      "Orbit can calculate a subtotal directly from the current basket lines. Storing a second copy in state creates a period when new prices and an old total can coexist. An effect that corrects the total after a commit schedules another update. This model counts those stale commits, even though the browser might never paint them as visible frames.",
    practical:
      "Fix Edits per group at 3. Step through After commit and count the corrections, then try During render. How many commits does each group need once you exclude the initial mount?",
  },
  "EXP-022": {
    level: "Advanced",
    order: 8,
    controls: {
      Dependency:
        "New options object gives the effect a different value every render. Room name stays equal across repeated renders of the same chat.",
      "Exit policy":
        "Keep open leaves each connection running. Disconnect closes the current connection before the next setup and when the chat unmounts.",
    },
    check:
      "Open exactly two connections in total, one for each room, and leave zero open at unmount. Compare the number of setups with the final number still open.",
    concept: "Which changes deserve a new connection?",
    theory:
      "React compares each effect dependency with its previous value using Object.is. A freshly allocated options object compares unequal on every render, even while the shopper stays in the same product chat. Using the room name as the dependency lets repeated visits reuse a connection. Cleanup determines what happens to the old connection when the room changes or the chat closes.",
    practical:
      "Choose Disconnect and compare the two dependency options. Watch the second hat render and the first bag render. Why can both runs end with zero connections while opening different numbers along the way?",
  },
  "EXP-023": {
    level: "Advanced",
    order: 10,
    controls: {
      Rollback:
        "Restore snapshot returns to the original basket, while Subtract pending line removes the rejected price from the current total. Keep everything leaves the displayed total unchanged.",
      "Pending price ($)":
        "Set the dollar amount added before confirmation. This changes the temporary balance while the separate confirmed purchase stays at $20.",
    },
    check:
      "The final total must be $120 after rejection. It should include the original $100 and the confirmed $20 purchase, regardless of the pending item’s price.",
    concept: "Undo a pending change without losing a confirmed one",
    theory:
      "An optimistic interface shows a change before the server confirms it. While the request is pending, Orbit may receive another successful update. A saved basket snapshot then predates both changes. Tracking each pending line separately lets the interface remove a rejected change while keeping later confirmations. Here the model uses simple additions, so each line has a clear effect on the total.",
    practical:
      "Choose a pending price of $25. Compare Restore snapshot with Keep everything and read the total just before rejection. Which part of that total has the server confirmed since the snapshot?",
  },
} as const;
