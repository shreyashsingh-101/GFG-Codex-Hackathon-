export const javascriptGuides = {
  "EXP-004": {
    concept: "How a closure remembers a basket",
    theory:
      "A closure lets a function keep using the variables in the scope where it was created. Each call to Orbit’s counter factory creates a fresh quantity variable. When a shopper adds an item, the returned function updates that same variable, even though the factory has finished running. Two buttons would share a quantity if both called the same returned function.",
    practical:
      "Set Adds to A to 3 and Adds to B to 1. Step through the increments. Change only Adds to B to 4. Which value stays fixed throughout the extra steps, and why?",
  },
  "EXP-005": {
    concept: "Which request sets the checkout time?",
    theory:
      "When Orbit waits for tax before requesting shipping, the two waits add up. Starting both requests together lets their waiting times overlap. Promise.all waits for both successful results, so the slower request determines when checkout can proceed. Once shipping finishes before tax, making shipping even faster saves no time on this part of the checkout.",
    practical:
      "Choose Together and compare shipping times of 220 and 160 ms. Predict the last settlement time before each run. Repeat with In series. Why does switching providers help in only one schedule?",
  },
  "EXP-006": {
    concept: "A rejected promise can leave work running",
    theory:
      "Promise.all rejects as soon as one input rejects. The other operations can keep running because they started when the code called their functions. Orbit can therefore display a payment error while a receipt request is still in flight. A receipt depends on successful payment, so its start time matters as much as the time it takes to finish.",
    practical:
      "Set payment failure to 200 ms. Compare Start immediately with After payment. Use the trace to identify the last operation in each run. Which schedule lets the caller finish before the work ends?",
  },
  "EXP-007": {
    concept: "When the browser can handle another click",
    theory:
      "A long calculation on the main thread can delay a shopper’s next click. The browser drains queued microtasks before taking another task, including microtasks added while draining the queue. Scheduling the next group of prices as a new task gives the browser an opportunity to process input. The arithmetic still costs the same amount of work.",
    practical:
      "Keep four rows per group and try both scheduling options. Watch Busy ms after the first group. Which option lets that counter restart, and what happens to the number of turns?",
  },
  "EXP-008": {
    concept: "The last busy worker determines the finish",
    theory:
      "A worker here represents one available lookup slot. It can start another carrier request as soon as its current request finishes. Orbit needs every quote for the comparison, so an idle slot cannot help once the last long lookup is underway. Dispatch order can change how evenly the waiting time is spread across the slots.",
    practical:
      "Use two workers and run Shortest first. Note which worker takes the 140 ms lookup and when it starts. Try Longest first. How long is the other worker idle at the end of each run?",
  },
  "EXP-009": {
    concept: "Debouncing waits for a pause",
    theory:
      "Trailing debounce delays the search request while Orbit keeps updating the text field. Each new letter can cancel a pending timer and schedule one for the longer prefix. Once a timer has sent its request, later keystrokes cannot take that request back. A longer delay can reduce traffic at the cost of making shoppers wait longer after typing stops.",
    practical:
      "Set Delay to 150 ms. Try a key gap of 100 ms, then 150 ms. Find the first Network event in each trace. Which prefix gets sent when the timer and keystroke coincide?",
  },
  "EXP-010": {
    concept: "How retry intervals shape recovery",
    theory:
      "A retry helps when a temporary failure clears before the next attempt. Fixed delays keep the gap constant. Exponential backoff increases the gap after each failure, giving a busy courier service more time to recover. For Orbit, the trade-off is that a longer wait can leave a shopper idle even after the service starts responding again.",
    practical:
      "Keep the first delay at 50 ms. Write down the attempt times for Fixed and Double each time, then check them in the trace. Which schedule uses up its attempts before recovery?",
  },
  "EXP-011": {
    concept: "How a lookup key defines a duplicate",
    theory:
      "An in-flight lookup can serve several callers if they all need the same result. Orbit compares a key for each incoming SKU with the keys of pending requests. JavaScript compares strings exactly, so different capitalisation produces different keys. Converting to lowercase is safe here because the catalogue treats those spellings as the same product.",
    practical:
      "Choose Reuse first lookup. Compare As supplied with Lowercase while stepping through the scan list. At which scan do the request counts first diverge, and which earlier lookup can supply that result?",
  },
  "EXP-012": {
    concept: "A timeout and an abort solve different problems",
    theory:
      "A timeout tells Orbit when to stop waiting and show a fallback. A request can continue after that decision, even if the interface ignores its response. An abort signal asks a cooperative operation to stop. The model assumes immediate cancellation. In a real shop, a server might already have started work by the time the browser aborts.",
    practical:
      "Hold the timeout at 120 ms. Compare Ignore response and Abort request. Step past the fallback and inspect the last timestamp. Why can both runs show the same wait but different amounts of wasted work?",
  },
  "EXP-013": {
    concept: "Where a cent can disappear",
    theory:
      "JavaScript represents numbers using binary floating point. Some decimal prices land just below their intended value when multiplied by 100. Truncation drops the fractional part, so even a tiny error can cost a whole cent. Orbit can avoid repeated conversion errors by keeping amounts in integer cents and recording refunds as negative entries.",
    practical:
      "Choose Include negatives and step through Truncate, then Round. Compare each line’s delta before looking at the total. Which lines account for the difference, and does the refund change it?",
  },
} as const;
