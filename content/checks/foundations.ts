import type { QuickCheck } from "./index";

export const foundationsChecks: Record<string, QuickCheck> = {
  "dsa-complexity": {
    prompt:
      "Orbit totals 16 receipts recursively. Each call splits its list in half, totals one half at a time and adds the results. A single receipt returns immediately. Counting the first call, how many calls are on the stack at the busiest moment?",
    options: ["4 calls", "5 calls", "31 calls"],
    correct: 1,
    explanation:
      "The deepest chain holds lists of 16, 8, 4, 2 and 1 receipt. The single receipt still takes a call. The first half returns before the second half starts, so their stacks never accumulate together.",
  },
  "dsa-collections": {
    prompt:
      "Orbit scans two shelves. The first contains hat, mug, hat. The second contains mug, bag, hat, pen. A single frequency table covers both shelves. How many product codes occur exactly once?",
    options: ["4 codes", "3 codes", "2 codes"],
    correct: 2,
    explanation:
      "Bag and pen each occur once. Mug occurs once on each shelf, so its combined count is two. Resetting the counts between shelves would lose that distinction.",
  },
  "dsa-search": {
    prompt:
      "Orbit lists prices in ascending order as 8, 12, 20, 20, 35. A filter includes prices of 20 or more. Starting at index zero, which index should a binary search return as the start of the results?",
    options: ["Index 2", "Index 3", "Index 4"],
    correct: 0,
    explanation:
      "Index 2 is the first position whose price meets the minimum. Finding any matching 20 can skip another item at the same price. A strict minimum above 20 would instead start at index 4.",
  },
  "dsa-windows": {
    prompt:
      "Orbit adds four delivery slots per day from day 2 through day 5, inclusive. A difference array stores changes whose running sum gives each day’s extra slots. Which two entries should change?",
    options: [
      "Add 4 on day 2 and subtract 4 on day 5",
      "Add 4 on day 2 and subtract 4 on day 6",
      "Add 4 on day 1 and subtract 4 on day 5",
    ],
    correct: 1,
    explanation:
      "The running sum must still include four extra slots on day 5. Subtracting on day 6 stops the offer just after its last day. Even a one-day offer needs its closing change on the following day.",
  },
  "dsa-linear": {
    prompt:
      "A packing deque holds orders A then B from front to back. Orbit adds rush order C at the front and regular order D at the back. A worker removes the front order. Which orders remain from front to back?",
    options: ["A, B, D", "C, B, D", "C, A, B"],
    correct: 0,
    explanation:
      "The deque becomes C, A, B, D. Removing the front serves C, leaving A, B, D. Removing from the back would serve the newest regular order first.",
  },
  "dsa-trees": {
    prompt:
      "Orbit keeps the three highest product scores in a min-heap. It currently holds 40, 65 and 80. A new product scores 70. After retaining the best three, which score is at the root?",
    options: ["80", "70", "65"],
    correct: 2,
    explanation:
      "The new score replaces 40. The smallest retained score, 65, moves to the root. A later score below 65 cannot enter the top three, even if it exceeds the discarded 40.",
  },
  "dsa-graphs": {
    prompt:
      "Orbit can send a parcel directly from A to C in 40 minutes or via B in two legs of 10 minutes each. A breadth-first search treats each leg as one edge. Which route does it find first?",
    options: ["A to B to C", "A to C", "Both routes tie"],
    correct: 1,
    explanation:
      "C is one edge from A, so the direct route wins by hop count. The two-leg trip takes less time. Fewest hops also means least travel time when every leg takes the same positive duration.",
  },
  "dsa-strategies": {
    prompt:
      "A delivery crate holds 10 kg. Orbit can pack one 6 kg parcel worth 12 points and two separate 5 kg parcels worth 9 points each. Parcels cannot be split or reused. What is the highest possible score?",
    options: ["12 points", "21 points", "18 points"],
    correct: 2,
    explanation:
      "The two 5 kg parcels fit exactly and earn 18 points. Taking the 6 kg parcel first leaves only 4 kg, so neither smaller parcel fits. The apparent 21-point combination exceeds capacity by 1 kg.",
  },
  "dsa-optimisation": {
    prompt:
      "Orbit corrects individual daily sales totals throughout the day and needs the sum between any two dates. For n days, which design supports both a single correction and a range sum in O(log n) worst-case time?",
    options: [
      "A Fenwick tree with point updates and prefix sums",
      "A plain array of daily totals scanned for each range",
      "A prefix sum array rebuilt from the corrected day onward",
    ],
    correct: 0,
    explanation:
      "A Fenwick tree touches at most a logarithmic number of stored sums per correction or prefix query. Subtracting two prefixes gives a range. A plain prefix array is quick to query but an edit to day one changes every later total.",
  },
  "cs-os": {
    prompt:
      "Orbit has one unit left. Two threads each read the stock before either writes. Each sees one, confirms a sale and writes its own reading minus one. No lock protects the sequence. What is the final result?",
    options: [
      "One confirmed sale and zero stock",
      "Two confirmed sales and stock of minus one",
      "Two confirmed sales and zero stock",
    ],
    correct: 2,
    explanation:
      "Both threads calculate zero from the same initial reading. The second write hides the extra sale. Locking just the write leaves the earlier check exposed, so the availability check and reservation must be coordinated together.",
  },
  "cs-networks": {
    prompt:
      "Orbit loads a product and then its reviews from the same server over HTTP/1.1. The first response finishes and the browser reuses the open TCP connection. What does the second request avoid?",
    options: [
      "Opening another TCP connection",
      "Sending an HTTP request for the reviews",
      "Receiving the review data from the server",
    ],
    correct: 0,
    explanation:
      "A persistent connection can carry another request and response without a new TCP handshake. The browser still requests the reviews. If the server closes the connection first, the browser needs another connection.",
  },
  "cs-dbms": {
    prompt:
      "An Orbit product costs 20. One PostgreSQL transaction changes it to 25 but has yet to commit. A second transaction at Read Committed runs a plain SELECT, then runs it again after the first transaction commits. Which prices does it read?",
    options: ["20 then 20", "20 then 25", "25 then 25"],
    correct: 1,
    explanation:
      "At Read Committed each plain SELECT gets a snapshot when the statement starts. The uncommitted price is hidden on the first read and visible on the next. If the writer rolled back, both reads would return 20.",
  },
  "cs-sql": {
    prompt:
      "Orbit records one row per day. Monday, Tuesday and Wednesday have sales of 10, 30 and 20. A SQL window sums sales in date order from the start through the current row. What values appear beside those three days?",
    options: ["60, 60, 60", "10, 30, 20", "10, 40, 60"],
    correct: 2,
    explanation:
      "The window grows by one row each day and keeps every day visible. Tuesday includes Monday and Tuesday, giving 40. A window covering the whole table on every row would repeat 60 instead.",
  },
  "cs-oop": {
    prompt:
      "An Orbit cart stores an original subtotal of 100. Each quote calls the current discount policy on that subtotal. The cart first uses a policy that subtracts 10, then replaces it with one that takes 20% off. What are the two quotes?",
    options: ["90 then 80", "90 then 72", "90 then 90"],
    correct: 0,
    explanation:
      "The cart delegates each quote to one policy and keeps the original subtotal. The replacement policy receives 100. A second quote of 72 would mean the discounts had been applied in sequence.",
  },
  "cs-web": {
    prompt:
      "Orbit’s HTML contains three enabled buttons in the order Edit, Save, Cancel. On a narrow screen CSS reverses their visual order using flex-direction alone. With ordinary keyboard navigation, which order does Tab follow through the buttons?",
    options: ["Cancel, Save, Edit", "Edit, Save, Cancel", "Save, Edit, Cancel"],
    correct: 1,
    explanation:
      "Flex reversal changes the visual arrangement while Tab still follows the source order. The mismatch can make focus appear to jump backwards. Check the keyboard path at each layout width.",
  },
  "cs-engineering": {
    prompt:
      "Orbit has eight consecutive commits in a straight line. A reliable checkout test passes at commit 1 and fails at commit 8. Once introduced, the failure persists. During a Git bisect the test passes at commit 4. Which commits could have introduced the failure?",
    options: [
      "Commits 1 through 3",
      "Commits 4 through 7",
      "Commits 5 through 8",
    ],
    correct: 2,
    explanation:
      "Commit 4 is the newest known good revision, so the first bad one must follow it. Commit 8 remains a candidate because the bug might start there. An intermittent test would make this elimination unreliable.",
  },
};
