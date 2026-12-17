export const nextGuides = {
  "EXP-024": {
    concept: "What can the server send first?",
    theory:
      "A page shell is the part of the screen a shopper can see before the catalogue is ready. Orbit can send its header and search box with a loading placeholder inside a Suspense boundary. The server can stream the missing section later. The shopper sees progress even if the data reads take just as long.",
    practical:
      "Keep Fetch from on Server. Run once with Together and once with Progressively. Compare the shell and full page times. Which event moves earlier, and which work still takes the same time?",
  },
  "EXP-025": {
    concept: "Find the longest chain of work",
    theory:
      "The critical path is the longest chain of steps that must finish before the shopper can see the catalogue. Awaiting products before asking for stock puts both waits on that path. If Orbit already knows which items to check, the requests can overlap. The slower response then determines when both sets of data are ready.",
    practical:
      "Choose Client and run the reads in sequence. How many milliseconds of work could overlap? Switch only Reads to Parallel and check your prediction against the change in Full ms.",
  },
  "EXP-026": {
    concept: "Data readiness and screen visibility",
    theory:
      "A shopper could start browsing product names while Orbit checks availability. A shared loading boundary can hold back a finished product list until stock is ready too. Separate boundaries let the server reveal each section independently. A button that needs confirmed stock can stay disabled even after the product name appears.",
    practical:
      "Set Reads to Parallel and Reveal to Together. For Products, step from Data ready to Content visible. Switch to Progressively and repeat. How much waiting did the product list avoid?",
  },
  "EXP-027": {
    concept: "Decide when the stock request starts",
    theory:
      "A small stock badge can appear late if Orbit waits for the gallery before asking for inventory. That ordering makes sense if the gallery supplies the product ID. Here the page already knows the ID. Starting the stock request earlier gives its loading boundary a chance to reveal availability while photos are still arriving.",
    practical:
      "Choose Progressively and leave Reads on Sequential. Compare Stock with Products, which represents the gallery here. Repeat with Parallel. In which run can the shopper see availability before the gallery finishes?",
  },
  "EXP-028": {
    concept: "A cache hit still has to reach the shopper",
    theory:
      "A cache close to Orbit’s server can supply a saved catalogue without waiting for fresh database reads. Its location matters. If the browser asks for data after receiving the page shell, that request still travels to the server and back. A warm entry in this model says nothing about whether the browser already holds a copy.",
    practical:
      "With Data set to Warm, compare Client and Server. Inspect the cache hits and the completion time in each run. How many round trips can you account for when both read durations are zero?",
  },
  "EXP-029": {
    concept: "Count how often distance matters",
    theory:
      "A round trip includes the journey to Orbit and the response back to the shopper. Loading the page and then requesting its data from the browser puts two trips in sequence. Server fetching can include the results in the original response. The same reduction in network delay can therefore save different amounts of time on each path.",
    practical:
      "For Client, lower the network trip from 250 to 150 ms. Record the savings for the shell and full page. Repeat for Server. Which time changes twice as much as the network delay?",
  },
  "EXP-030": {
    concept: "Which code needs to reach the browser?",
    theory:
      "A client boundary determines which imported modules Orbit ships to the browser for interactivity. Static product copy can come from the server, while the cart needs client code to respond to clicks. A gallery introduces a separate decision. Loading it on demand saves initial bytes but can make the first gallery interaction wait for a download.",
    practical:
      "Keep Gallery on Eager and change the client boundary from Whole page to Interactive leaves. Follow the three module entries. Which bytes disappear from the initial download, and which still ship?",
  },
  "EXP-031": {
    concept: "When a cached page becomes stale",
    theory:
      "Expiry makes a cached page eligible for regeneration. In this model, Orbit waits for a visit to trigger the work, and that shopper still receives the old page. The next freshness window starts when the rebuild finishes. A page can count as fresh under this policy even if a product changed after the page was built.",
    practical:
      "Keep the fresh lifetime at 20 seconds. Compare rebuilds of 30 and 10 seconds. Start with the visit at second 25. Which version will the shopper at second 40 receive in each run?",
  },
  "EXP-032": {
    concept: "Agree on a starting snapshot",
    theory:
      "Hydration lets React attach behaviour to HTML the server has already sent. React expects the first client render to match that HTML. A currency saved only in the browser can cause a different price label on that first render. A later preference update is a separate event, so changing its delay affects how long shoppers see the initial currency.",
    practical:
      "Keep First currency on Local preference and lower the delay from 200 to 40 ms. Compare the HTML and Client trace entries. Can a faster preference update change whether those two entries agree?",
  },
  "EXP-033": {
    concept: "When a faster provider stops helping",
    theory:
      "A supplier can improve its response time without making Orbit’s whole page finish sooner. When stock and product reads overlap, the faster section can appear first, but the page still waits for the slower one. Once products become the longest wait, a faster stock provider helps shoppers see availability earlier without moving the final deadline.",
    practical:
      "Set Reads to Parallel. Compare stock times of 500, 300 and 180 ms. Track Stock ms and Full ms separately. At which point does speeding up stock help only the badge?",
  },
} as const;
