export const nextGuides = {
  "EXP-024": {
    level: "Intermediate",
    order: 5,
    controls: {
      "Fetch from":
        "Server can send data in the page response. Client shows the shell after one 120 ms trip and takes another trip to fetch the data.",
      Reveal:
        "Together holds both sections until stock is ready. Progressively reveals each section as it finishes and lets the server send the shell early.",
    },
    check:
      "The shop frame must appear within 120 ms and the whole page within 720 ms. Check both Shell ms and Full ms to see whether shoppers get an early loading screen and a timely result.",
    concept: "What can the server send first?",
    theory:
      "A page shell is the part of the screen a shopper can see before the catalogue is ready. Orbit can send its header and search box with a loading placeholder inside a Suspense boundary. The server can stream the missing section later. The shopper sees progress even if the data reads take just as long.",
    practical:
      "Keep Fetch from on Server. Run once with Together and once with Progressively. Compare the shell and full page times. Which event moves earlier, and which work still takes the same time?",
  },
  "EXP-025": {
    level: "Intermediate",
    order: 4,
    controls: {
      Reads:
        "Sequential starts the 500 ms stock read after the 350 ms product read. Parallel starts both together, so the waits overlap.",
      "Fetch from":
        "Client adds a data request after the page arrives. Server includes the data in the page response, saving one 150 ms trip.",
    },
    check:
      "Both sections must be visible within 650 ms. Compare Full ms with that budget, including the network time as well as the reads.",
    concept: "Find the longest chain of work",
    theory:
      "The critical path is the longest chain of steps that must finish before the shopper can see the catalogue. Awaiting products before asking for stock puts both waits on that path. If Orbit already knows which items to check, the requests can overlap. The slower response then determines when both sets of data are ready.",
    practical:
      "Choose Client and run the reads in sequence. How many milliseconds of work could overlap? Switch only Reads to Parallel and check your prediction against the change in Full ms.",
  },
  "EXP-026": {
    level: "Advanced",
    order: 9,
    controls: {
      Reads:
        "Sequential makes stock wait for the 150 ms product read before starting. Parallel starts the 600 ms stock read alongside products.",
      Reveal:
        "Together makes the product list wait for stock even after its data is ready. Progressively lets each section appear when its own read finishes.",
    },
    check:
      "Shoppers must see products within 250 ms and stock within 700 ms in the same run. Use the Content visible events to check each deadline. A Data ready event alone does not mean the shopper can see the section.",
    concept: "Data readiness and screen visibility",
    theory:
      "A shopper could start browsing product names while Orbit checks availability. A shared loading boundary can hold back a finished product list until stock is ready too. Separate boundaries let the server reveal each section independently. A button that needs confirmed stock can stay disabled even after the product name appears.",
    practical:
      "Set Reads to Parallel and Reveal to Together. For Products, step from Data ready to Content visible. Switch to Progressively and repeat. How much waiting did the product list avoid?",
  },
  "EXP-027": {
    level: "Intermediate",
    order: 8,
    controls: {
      Reads:
        "Sequential starts the stock check after the 650 ms gallery read, labelled Products in the trace. Parallel starts both together.",
      Reveal:
        "Together keeps the badge hidden until the gallery is ready too. Progressively lets the badge appear as soon as stock is ready.",
    },
    check:
      "The stock badge must be visible within 210 ms of the page request. Compare Stock ms with that deadline even if the gallery takes longer to appear.",
    concept: "Decide when the stock request starts",
    theory:
      "A small stock badge can appear late if Orbit waits for the gallery before asking for inventory. That ordering makes sense if the gallery supplies the product ID. Here the page already knows the ID. Starting the stock request earlier gives its loading boundary a chance to reveal availability while photos are still arriving.",
    practical:
      "Choose Progressively and leave Reads on Sequential. Compare Stock with Products, which represents the gallery here. Repeat with Parallel. In which run can the shopper see availability before the gallery finishes?",
  },
  "EXP-028": {
    level: "Beginner",
    order: 3,
    controls: {
      Data: "Cold runs the product and stock reads in parallel. Warm replaces both with immediate cache hits while keeping the network delay.",
      "Fetch from":
        "Client needs a second 140 ms round trip for data after the shell arrives. Server can return the data on the first trip.",
    },
    check:
      "The complete page must arrive within 140 ms. Check Full ms because a visible shell can still be waiting for products and stock.",
    concept: "A cache hit still has to reach the shopper",
    theory:
      "A cache close to Orbit’s server can supply a saved catalogue without waiting for fresh database reads. Its location matters. If the browser asks for data after receiving the page shell, that request still travels to the server and back. A warm entry in this model says nothing about whether the browser already holds a copy.",
    practical:
      "With Data set to Warm, compare Client and Server. Inspect the cache hits and the completion time in each run. How many round trips can you account for when both read durations are zero?",
  },
  "EXP-029": {
    level: "Intermediate",
    order: 6,
    controls: {
      "Network trip (ms)":
        "Choose 250, 150 or 100 ms for one round trip. This changes when the shell arrives and adds the same delay to each trip needed for data.",
      "Fetch from":
        "Server and Client both show the shell after one trip. Client makes a second trip to fetch data, while Server delivers data on the original request.",
    },
    check:
      "The shell must appear within 150 ms and both sections within 550 ms. Check Shell ms and Full ms together to see how much time passes between the first screen and the complete page.",
    concept: "Count how often distance matters",
    theory:
      "A round trip includes the journey to Orbit and the response back to the shopper. Loading the page and then requesting its data from the browser puts two trips in sequence. Server fetching can include the results in the original response. The same reduction in network delay can therefore save different amounts of time on each path.",
    practical:
      "For Client, lower the network trip from 250 to 150 ms. Record the savings for the shell and full page. Repeat for Server. Which time changes twice as much as the network delay?",
  },
  "EXP-030": {
    level: "Beginner",
    order: 1,
    controls: {
      "Client boundary":
        "With Whole page, the browser downloads 20 KB of static copy as client code alongside the 12 KB cart. Choosing Interactive leaves removes that copy from the client bundle.",
      Gallery:
        "Eager includes the 36 KB gallery in the first download. On demand postpones those bytes until the shopper opens the gallery.",
    },
    check:
      "The first download must contain at most 15 KB of client code. Follow the running Initial KB total through all three modules. Deferred downloads fall outside this budget.",
    concept: "Which code needs to reach the browser?",
    theory:
      "A client boundary determines which imported modules Orbit ships to the browser for interactivity. Static product copy can come from the server, while the cart needs client code to respond to clicks. A gallery introduces a separate decision. Loading it on demand saves initial bytes but can make the first gallery interaction wait for a download.",
    practical:
      "Keep Gallery on Eager and change the client boundary from Whole page to Interactive leaves. Follow the three module entries. Which bytes disappear from the initial download, and which still ship?",
  },
  "EXP-031": {
    level: "Advanced",
    order: 10,
    controls: {
      "Fresh lifetime (s)":
        "A page stays fresh for 20, 35 or 60 seconds from its build or last completed rebuild. The first visit at or after expiry starts a rebuild.",
      "Rebuild time (s)":
        "Choose how many seconds the background rebuild takes. Visits before it finishes receive the old page, and a visit exactly at completion can use the rebuilt page.",
    },
    check:
      "At most one of the five visits may receive a stale page. Count the visit that triggers a rebuild and every other visit served an expired page, even if they share the same rebuild.",
    concept: "When a cached page becomes stale",
    theory:
      "Expiry makes a cached page eligible for regeneration. In this model, Orbit waits for a visit to trigger the work, and that shopper still receives the old page. The next freshness window starts when the rebuild finishes. A page can count as fresh under this policy even if a product changed after the page was built.",
    practical:
      "Keep the fresh lifetime at 20 seconds. Compare rebuilds of 30 and 10 seconds. Start with the visit at second 25. Which version will the shopper at second 40 receive in each run?",
  },
  "EXP-032": {
    level: "Beginner",
    order: 2,
    controls: {
      "First currency":
        "Local preference starts the browser in INR, while Server snapshot starts it in USD. The model compares this first label with the server HTML.",
      "Apply preference (ms)":
        "Choose when the browser applies INR after hydration. Changing this delay moves the Effect event without changing the first currency comparison.",
    },
    check:
      "The first browser render must match the server HTML with zero mismatches. The preference update must also run within 80 ms, even if the first render already showed INR.",
    concept: "Agree on a starting snapshot",
    theory:
      "Hydration lets React attach behaviour to HTML the server has already sent. React expects the first client render to match that HTML. A currency saved only in the browser can cause a different price label on that first render. A later preference update is a separate event, so changing its delay affects how long shoppers see the initial currency.",
    practical:
      "Keep First currency on Local preference and lower the delay from 200 to 40 ms. Compare the HTML and Client trace entries. Can a faster preference update change whether those two entries agree?",
  },
  "EXP-033": {
    level: "Intermediate",
    order: 7,
    controls: {
      Reads:
        "Sequential starts stock after the 300 ms product read. Parallel starts both together, so either section can finish first.",
      "Stock time (ms)":
        "Choose a provider that takes 500, 300 or 180 ms once the stock read starts. The 80 ms network trip and product read stay fixed.",
    },
    check:
      "The full page must be visible within 400 ms. Compare Products ms and Stock ms to find which section sets Full ms and whether it meets the deadline.",
    concept: "When a faster provider stops helping",
    theory:
      "A supplier can improve its response time without making Orbit’s whole page finish sooner. When stock and product reads overlap, the faster section can appear first, but the page still waits for the slower one. Once products become the longest wait, a faster stock provider helps shoppers see availability earlier without moving the final deadline.",
    practical:
      "Set Reads to Parallel. Compare stock times of 500, 300 and 180 ms. Track Stock ms and Full ms separately. At which point does speeding up stock help only the badge?",
  },
} as const;
