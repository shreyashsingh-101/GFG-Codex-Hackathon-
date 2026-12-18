import type { QuickCheck } from "./index";

export const webChecks: Record<string, QuickCheck> = {
  "js-values": {
    practice:
      "Write a JavaScript quantity reader for Orbit. Accept only whole decimal strings from 0 to 99, allowing leading zeros. “02” must yield the number 2 and “0” must remain valid. Reject empty text, “2.5” and “2boxes” without changing the cart.",
    prompt:
      "Orbit sets a delivery fee to 9. Inside a new block it reads fee, then declares let fee = 0 in that same block. What happens at the read?",
    options: [
      "It reads the outer fee of 9",
      "It throws a ReferenceError",
      "It reads undefined",
    ],
    correct: 1,
    explanation:
      "The inner binding hides the outer one throughout the block. Reading a let binding before its declaration runs hits the temporal dead zone, even if the outer value is valid.",
  },
  "js-functions": {
    practice:
      "Create two independent Orbit baskets in JavaScript. Each exposes an add callback that a button can call on its own. Adding 2 to A and 1 to B must leave totals of 2 and 1. Calling A’s saved callback again with 0 must leave both unchanged.",
    prompt:
      "Basket A has 4 items and basket B has 7. A’s ordinary, unbound add method increments this.count. Orbit calls A.add.call(B) once. What are the new counts?",
    options: [
      "A has 5 and B has 7",
      "A has 5 and B has 8",
      "A has 4 and B has 8",
    ],
    correct: 2,
    explanation:
      "The call supplies B as the receiver, so this.count belongs to B. The method lives on A, but an ordinary function gets its receiver from the call.",
  },
  "js-data": {
    practice:
      "Transform an Orbit order in JavaScript into a new list of totals by SKU, preserving first appearance. For [hat × 2, mug × 1, hat × 3] expect [hat × 5, mug × 1]. A frozen input must work and an empty order must produce an empty list.",
    prompt:
      "Orbit stores stock by SKU in a Map. Hat has 0 units, mug has 2 and pen has no entry. Which products pass a filter that calls stock.has(sku)?",
    options: ["Hat and mug", "Only mug", "Hat, mug and pen"],
    correct: 0,
    explanation:
      "A Map checks for the key even when its stored value is zero. A truthiness check on the quantity would hide the known empty stock along with the missing entry.",
  },
  "js-async": {
    practice:
      "Write a JavaScript quote collector for three Orbit carriers. All three should start before any finish. If B fails first, C quotes 9 and A quotes 7 last, return [7, unavailable, 9] in carrier order. An empty request must settle with an empty list.",
    prompt:
      "A carrier promise rejects. Its catch handler returns a fallback price of 8. The next then handler adds a fee of 2 and returns the sum. How does the resulting promise settle?",
    options: [
      "It rejects with the original error",
      "It fulfils with 10",
      "It fulfils with 8",
    ],
    correct: 1,
    explanation:
      "Returning a normal value from catch recovers the chain. The next fulfilment handler receives 8 and returns 10. Throwing from catch would keep the chain rejected.",
  },
  "js-browser": {
    practice:
      "In JavaScript, build an Orbit stock button with a simulated network delay. One click should show “Checking” immediately and then “3 available”. If the next request fails, the page must show a retry control and stop claiming that 3 is the current count.",
    prompt:
      "A shopper saves a basket quantity of 2 with localStorage.setItem. After a reload, Orbit reads it with getItem and uses quantity + 1. Assuming storage succeeded, what does the expression produce?",
    options: ["The number 3", "The string “3”", "The string “21”"],
    correct: 2,
    explanation:
      "Web Storage returns a stored value as text. Adding a number to a string joins their characters. Check for a missing entry before converting the text to a number.",
  },
  "js-runtime": {
    practice:
      "Export an Orbit receipt iterator from a JavaScript module. Two consumers reading [A, B] must each receive A first. Closing one consumer early must release its subscription once while the other can still receive B. Verify the release count without relying on garbage collection timing.",
    prompt:
      "An Orbit module exports one generator iterator that yields hat, mug and pen in order. A preview reads one item. The full list then asks that same iterator for its next item. What does it receive?",
    options: ["Mug", "Hat", "Pen"],
    correct: 0,
    explanation:
      "The preview advanced the shared iterator to its first yield. The next call resumes from there. A fresh iterator created by a second call to the generator function would start at hat.",
  },
  "js-performance": {
    practice:
      "In JavaScript, simulate Orbit search with a 100 ms pause before sending a query. Inputs h, ha and hat at 0, 40 and 90 ms should send only hat at 190 ms. Clearing the field at 150 ms in a second run must prevent dispatch.",
    prompt:
      "Orbit logs a scroll immediately if at least 100 ms have elapsed since the last logged event. It logs the first event and never schedules a trailing call. Events arrive at 0, 40, 100 and 160 ms. Which times get logged?",
    options: ["0 and 160 ms", "0 and 100 ms", "0, 100 and 200 ms"],
    correct: 1,
    explanation:
      "The event at 40 ms is skipped without moving the deadline. The one at 100 ms qualifies exactly. The last event is only 60 ms later and there is no delayed call.",
  },
  "js-utilities": {
    practice:
      "Test a JavaScript helper that limits an Orbit quote request to 200 ms. A reply of 75 cents at 199 ms should succeed. A reply at 201 ms must leave a single timeout outcome, even after the late response arrives. Verify no timer remains in either case.",
    prompt:
      "An async quote helper catches a failed request and tries to return a saved estimate of 12. Its finally block clears a timer, then throws a cleanup error. How does the helper’s promise settle?",
    options: [
      "It rejects with the cleanup error",
      "It fulfils with the estimate of 12",
      "It rejects with the original request error",
    ],
    correct: 0,
    explanation:
      "The finally block runs before the pending return completes. Its throw replaces that return, so the promise rejects with the cleanup error. If cleanup finishes normally, the caller receives the saved estimate.",
  },
  "react-components": {
    practice:
      "Build a React product card in JavaScript for Orbit. Two cards use the title Hat but have IDs H1 and H2. Activating H2’s add button must send H2 once to the parent. If H2 sells out, its button must stop adding while H1 remains usable.",
    prompt:
      "An Orbit product card has an onClick handler that opens its details. A nested favourite button has its own onClick handler and calls preventDefault only. When the shopper clicks the button, which handlers run?",
    options: [
      "Only the favourite handler",
      "Only the card handler",
      "The favourite handler, then the card handler",
    ],
    correct: 2,
    explanation:
      "The click bubbles from the button to the card. Preventing the browser’s default action leaves propagation intact. Stopping propagation in the button handler would keep the card handler from running.",
  },
  "react-state": {
    practice:
      "Build an Orbit basket list in React with JavaScript. Change row B’s draft quantity to 4 and reverse [A, B]. The first row must now show B with 4 and A must retain its original draft. Removing A should leave B’s edit intact.",
    prompt:
      "An Orbit basket shows 3 items. In one click React queues an updater that adds 2, a replacement quantity of 4 and an updater that doubles the pending quantity. What count appears after the commit?",
    options: ["8", "10", "14"],
    correct: 0,
    explanation:
      "The first updater produces 5. The replacement sets the pending quantity to 4, so the last updater doubles 4. Replacing a value can discard earlier work in the same queue.",
  },
  "react-forms": {
    practice:
      "Build two versions of an Orbit quantity field in React with JavaScript, one controlled and one uncontrolled. Submitting 3 should save 3 once in each. Clearing the field should produce an accessible error and keep the last saved quantity at 3.",
    prompt:
      "An uncontrolled gift-note field starts with defaultValue set to “Thanks”. The shopper types “Happy birthday” instead. The parent changes defaultValue to “Enjoy” without remounting or resetting the field. Which text is visible?",
    options: ["Thanks", "Happy birthday", "Enjoy"],
    correct: 1,
    explanation:
      "The initial default seeds the field. After the shopper edits it, the DOM owns the current text. Remounting the field would create a new input with the latest default.",
  },
  "react-hooks": {
    practice:
      "Write a custom React hook in JavaScript for Orbit’s mock stock feed. Switching from H1 to H2 must leave one active H2 subscription. A late H1 update must never replace the H2 count. After unmount, expect zero active subscriptions, including in development Strict Mode.",
    prompt:
      "Orbit displays a badge from state with value 2. A scanner callback sets a separate ref’s current value to 3 without scheduling a state update. Nothing else renders. What does the badge show?",
    options: [
      "3 as soon as the callback runs",
      "3 after the next browser paint",
      "2 until its state changes",
    ],
    correct: 2,
    explanation:
      "A ref can retain a new value without scheduling a render. The badge still reads state, so even an unrelated render would continue to show 2 until that state changes.",
  },
  "react-architecture": {
    practice:
      "Model an Orbit basket in React with JavaScript. A header and cart must agree after adding two 400-cent mugs and removing one. Both should show one item worth 400 cents. Removing an unknown SKU must leave both displays unchanged.",
    prompt:
      "Orbit’s currency context defaults to USD. The store provides INR and a gift preview nested inside it provides EUR. Which currencies do a price inside the preview and a sibling outside it read, respectively?",
    options: ["EUR and INR", "INR and INR", "EUR and USD"],
    correct: 0,
    explanation:
      "Each reader uses the closest provider above it for that context. The preview overrides the currency only for its descendants. The default applies when there is no matching provider.",
  },
  "react-concurrency": {
    practice:
      "Build an Orbit favourite toggle in React with JavaScript and a delayed mock save. Choosing A and then B should immediately show both as selected. If B succeeds before A fails, only B should remain selected and the failure message should identify A.",
    prompt:
      "Orbit updates its controlled search text immediately and marks a slow results update as a transition. Another keystroke arrives during that render. Which behaviour can React support?",
    options: [
      "React discards the keystroke while a transition is pending",
      "The new text must wait for the transition to finish",
      "The field can update while React restarts work on the list",
    ],
    correct: 2,
    explanation:
      "Urgent input can interrupt a transition. The old list may remain visible while React prepares the next one. The update controlling the field itself needs to stay synchronous.",
  },
  "react-performance": {
    practice:
      "Profile a JavaScript React list of 1,000 Orbit products. After one favourite toggle, the selected row should change exactly once and its neighbours should look unchanged. Compare committed row counts before and after optimisation and repeat with an empty list.",
    prompt:
      "Orbit displays a long list with 50 px rows in a 200 px viewport and mounts only rows with visible pixels. At a scroll offset of 25 px, how many rows are mounted?",
    options: ["4 rows", "5 rows", "6 rows"],
    correct: 1,
    explanation:
      "The viewport spans pixels 25 through 224. It includes the end of the first row, three complete rows and the start of the fifth. At an exact row boundary only four rows would be needed.",
  },
  "react-quality": {
    practice:
      "Build and test a reusable React retry control in JavaScript. When the Orbit reviews panel fails, a keyboard user must be able to retry and see reviews return without losing the cart. A second failure must keep retry available and announce the error.",
    prompt:
      "Two basket rows each contain a button whose only accessible name is “Remove”. A test uses Testing Library’s getByRole to find one button named “Remove” across the entire basket. What happens?",
    options: [
      "It selects the first button",
      "It selects the focused row’s button",
      "It reports multiple matches",
    ],
    correct: 2,
    explanation:
      "A single-element query fails when two buttons match. Giving each control a distinct accessible name such as “Remove mug” also helps someone navigating a list of controls without the surrounding row text.",
  },
  "react-design": {
    practice:
      "Sketch an Orbit product comparison panel and build its selection flow in React with JavaScript. Selecting H1 and H2 should show both prices. At a two-item limit, a third selection must leave the comparison intact and explain how to change it.",
    prompt:
      "Orbit’s finder stores only the selected SKU and derives the preview from current results. Selection survives a refresh if the SKU still exists. Both H1 and H2 are labelled “Hat”. H2 is selected at 18, then moves above H1 and its price changes to 16. What should the preview show?",
    options: ["H2 at 16", "H2 at 18", "H1 at its current price"],
    correct: 0,
    explanation:
      "The selected SKU identifies the product independently of its label and position. Looking up that SKU in the refreshed results gives the new price. A stored copy would need separate updates to avoid stale data.",
  },
  "next-routes": {
    practice:
      "Build an Orbit product route in Next.js 16 App Router with JavaScript. Opening /shop/mug should show Mug under the shop navigation. An unknown slug must show a missing-product view. Separately describe where data fetching happened in the older Pages Router version.",
    prompt:
      "A cart drawer in Orbit’s shared shop layout holds its open state locally. A shopper opens it on /shop/hat, then follows a Next.js Link to /shop/mug. The layout keeps the same key and nothing closes the drawer. What happens?",
    options: [
      "The drawer resets because the slug changed",
      "The drawer stays open",
      "The drawer resets when the new product finishes loading",
    ],
    correct: 1,
    explanation:
      "Client navigation between these pages preserves the shared layout and its state. A full document reload or a new key for the drawer would start a fresh instance.",
  },
  "next-render": {
    practice:
      "Build a Next.js Orbit price card in JavaScript. The server sends 500 cents and the browser has a saved display preference for dollars. The first client render must match the HTML, then show $5.00. With storage blocked it must stay readable without a hydration warning.",
    prompt:
      "The initial HTML contains Orbit’s favourite button. Its only behaviour is a React onClick handler. The shopper can see it before its client JavaScript has downloaded. What is ready at that point?",
    options: [
      "The button’s appearance, with its React handler still unavailable",
      "Both the appearance and the React handler",
      "Only a placeholder until all JavaScript arrives",
    ],
    correct: 0,
    explanation:
      "A Client Component can contribute HTML to the first response. Hydration connects that markup to React’s event handling once the relevant client code is available.",
  },
  "next-stream": {
    practice:
      "Draw two timelines for Orbit reads taking 120 ms for stock and 300 ms for reviews. Ignore network and rendering costs. Sequential reads finish at 420 ms and simultaneous reads at 300 ms. In the second case, show how stock remains available if reviews fail.",
    prompt:
      "Orbit’s page starts a stock request at 0 ms and awaits it before returning a Suspense boundary around reviews. Stock takes 300 ms. The reviews component then starts a 500 ms request and suspends. When can the reviews fallback first be available?",
    options: [
      "At 0 ms, when stock starts",
      "Only after the reviews arrive",
      "After stock resolves at 300 ms",
    ],
    correct: 2,
    explanation:
      "The parent has to return the boundary before that boundary can show a fallback. A wait above it delays the whole subtree. Real network delivery can delay what shoppers see further.",
  },
  "next-search": {
    practice:
      "Build Orbit catalogue filters in Next.js with JavaScript. Open page 4 with brands A and B selected. Adding a hat search should keep both brands and move to page 1. A fresh visit to the resulting URL must restore the filters, even with zero results.",
    prompt:
      "A shopper opens Orbit’s home page, then follows a link that adds /products?page=3 to browser history. Typing “hat” replaces that history entry with /products?q=hat&page=1. Where does pressing Back once take the shopper?",
    options: [
      "The unfiltered third page",
      "The home page",
      "The first page without a search",
    ],
    correct: 1,
    explanation:
      "Replacing a URL updates the current history entry. The previous entry is still the home page. Pushing a new entry for the search would have preserved page 3 as a separate stop.",
  },
  "next-writes": {
    practice:
      "Implement a JavaScript Route Handler for an Orbit gift note using a mock store. A note of 80 characters should save once and return 200. An 81-character note must return 400 and leave the previous note unchanged. Apply the same rule to the form submission.",
    prompt:
      "Orbit accepts whole quantities from 1 through 9. A form offers a numeric picker but its Server Action receives the text “2boxes”. The SKU exists. What should the action do?",
    options: [
      "Report invalid quantity and leave stock unchanged",
      "Reserve two units using the numeric prefix",
      "Report an unknown product",
    ],
    correct: 0,
    explanation:
      "The server needs to validate the entire submitted value against the quantity rule. A numeric prefix is insufficient, and a form control cannot guarantee the contents of a direct submission.",
  },
  "next-cache": {
    practice:
      "Compare two Orbit views after a mock price drops from 40 to 35. The catalogue may briefly show 40, but the buyer’s saved confirmation must show 35 immediately. Specify a Next.js 16 freshness policy for each, including what users see if the next read fails.",
    prompt:
      "A cached Orbit product still shows a price of 40 when the source changes to 35. Orbit calls revalidateTag with the matching tag and the “max” profile. A request arrives before the cache has refreshed. Which response fits this policy?",
    options: [
      "The request must wait for 35",
      "The request must fail until the cache is rebuilt",
      "The request can receive 40 while a refresh starts",
    ],
    correct: 2,
    explanation:
      "The max profile marks the entry stale. A subsequent visit can use the earlier value while fresh data loads in the background. A workflow that needs an immediate confirmed price needs a stronger freshness guarantee.",
  },
  "next-access": {
    practice:
      "Write JavaScript permission tests for an Orbit order action using synthetic sessions. An owner should save one edit. A signed-out visitor and a different buyer must each see a refusal with no order details. Verify the saved edit survives both attempts.",
    prompt:
      "Orbit’s Proxy allows signed-in buyer A through. A sends a valid note update for an order owned by buyer B. Only owners may edit notes. What should the Server Action do?",
    options: [
      "Accept because the session is valid",
      "Refuse the edit and leave B’s order unchanged",
      "Save the note but hide the order details",
    ],
    correct: 1,
    explanation:
      "Authentication establishes the caller’s identity. The action must also verify that this buyer may edit this order. A successful route check alone gives no permission over another buyer’s data.",
  },
  "next-discovery": {
    practice:
      "Prepare an Orbit product page in Next.js with JavaScript for English and French. The tab title and image description should match the requested language. For an untranslated product, apply the shop’s English fallback and verify the page still identifies its actual language.",
    prompt:
      "Orbit supplies the true image dimensions of 1200 by 800 to Next.js Image. CSS sets the width to 300 px and height to auto with no other size rules. How much vertical space can the browser reserve before the photo loads?",
    options: ["200 px", "800 px", "0 px"],
    correct: 0,
    explanation:
      "The dimensions establish a 3 to 2 aspect ratio. At 300 px wide that gives a height of 200 px, reducing movement of nearby controls. The dimensions describe the ratio even when CSS changes the display size.",
  },
  "next-production": {
    practice:
      "Plan a smoke test for Orbit’s static export under /shop/. A direct visit to /shop/products/ should load styles and filter prebuilt products. Repeat with the network unavailable after load. Filtering must still work and any unavailable live stock read must be clearly labelled.",
    prompt:
      "Orbit deploys only prebuilt files to a static host with no server or external API. Which product feature can still work there?",
    options: [
      "A Server Action that saves a new order",
      "A client filter over the shipped product list",
      "Regenerating the page on the server every minute",
    ],
    correct: 1,
    explanation:
      "A static export can include client JavaScript and product data for filtering in the browser. Live Server Actions and incremental regeneration both need runtime services beyond a file host.",
  },
};
