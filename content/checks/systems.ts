import type { QuickCheck } from "./index";

export const systemsChecks: Record<string, QuickCheck> = {
  "full-request": {
    prompt:
      "Orbit already shows the page frame. A stock request takes 40 ms each way. The server waits 30 ms for the database before replying. Painting the reply takes 10 ms. When does the stock appear after the request starts?",
    options: ["80 ms", "120 ms", "160 ms"],
    correct: 1,
    explanation:
      "Count both network legs. The request arrives at 40 ms, the database finishes at 70 ms and the reply reaches the browser at 110 ms. Painting takes the last 10 ms.",
  },
  "full-node": {
    prompt:
      "Three Express handlers run in order for an Orbit return. The first logs the request and calls next(). The second sends a validation error and returns without calling next(). The third writes the return. What happens?",
    options: [
      "One log entry and no return record",
      "One log entry and one return record",
      "No log entry and no return record",
    ],
    correct: 0,
    explanation:
      "The logger already ran. Sending the response ends this request, and the validator never passes control to the writer. Earlier logging stays in place.",
  },
  "full-contracts": {
    prompt:
      "An Orbit product stores a name, a price and a vendor with an ID and a name. A successful GraphQL query selects product { name vendor { name } }. Which fields appear under product in the response data?",
    options: [
      "Product name, price and vendor name",
      "Product name, vendor ID and vendor name",
      "Product name and the nested vendor name",
    ],
    correct: 2,
    explanation:
      "The selection describes the response at each level. The server might use an ID to look up the vendor, but that lookup does not add the ID to the response.",
  },
  "full-data": {
    prompt:
      "Orbit copies a vendor name into 60 product documents. The product grid reads only these copies. A rename changes the vendor record and updates 45 products before the job stops. With no cache, how many products still show the old name?",
    options: ["0 products", "15 products", "45 products"],
    correct: 1,
    explanation:
      "The grid reads each embedded name. Updating the vendor record leaves those copies untouched until the job reaches them. There are 60 − 45 unfinished updates.",
  },
  "full-transactions": {
    prompt:
      "Orbit order A totals $20 and has two line items. Order B totals $30 and has one. A report joins orders to their lines, then sums the order total on every joined row. What revenue does it report?",
    options: ["$50", "$100", "$70"],
    correct: 2,
    explanation:
      "The join repeats A’s $20 total on both lines. The report sums $20 + $20 + $30. Count each order once before summing, even when two different orders have the same total.",
  },
  "full-security": {
    prompt:
      "Orbit lets buyers read only their own receipts. A shared tablet still shows a receipt link from Ari’s session. Bo signs in with a valid buyer session and opens that link. What should the receipt service do?",
    options: [
      "Withhold the receipt because Ari owns it",
      "Return the receipt because Bo is signed in",
      "Return the receipt because the link came from Orbit",
    ],
    correct: 0,
    explanation:
      "The session identifies Bo. The service still has to check permission for this particular receipt. A link from the shop does not establish ownership.",
  },
  "full-events": {
    prompt:
      "The stock display shows 12 units at revision 8. After reconnecting, Orbit receives a change of minus two at revision 10. Each event contains only the change since the previous revision. Revision 9 is missing. Which action can restore a reliable count?",
    options: [
      "Fetch a complete snapshot at revision 10 or later",
      "Show 10 units and advance to revision 10",
      "Keep 12 units and advance to revision 10",
    ],
    correct: 0,
    explanation:
      "Revision 10 describes a change from revision 9. The missing event could have raised or lowered stock. A complete snapshot supplies a new baseline for later changes.",
  },
  "full-operations": {
    prompt:
      "The checkout integration test passes on container image A. A rebuild moves the tag latest to a different image B. Deployment pulls latest without another test. Which image was tested and which reaches buyers?",
    options: [
      "A was tested and A runs",
      "B was tested and B runs",
      "A was tested and B runs",
    ],
    correct: 2,
    explanation:
      "The tag points to B when deployment pulls it. Deploying the exact image digest recorded by the successful test keeps the release tied to the tested build.",
  },
  "full-features": {
    prompt:
      "Orbit shows a failed checkout after a timeout. Logs for that request show a committed order, followed by a disconnected client while sending the reply. No other writes occur. What should a fresh read from the primary database show?",
    options: [
      "No order because the reply failed",
      "One order even though the screen showed an error",
      "Two orders because the connection closed",
    ],
    correct: 1,
    explanation:
      "The commit completed before the reply failed. The browser lost confirmation of a successful write. Look up that order before deciding whether to retry.",
  },
  "system-requirements": {
    prompt:
      "During Orbit’s busiest 15 seconds, 900 shoppers each send two search requests. Assume even arrivals in that interval. What capacity covers that rate plus 25% of the rate as spare capacity?",
    options: ["75 requests/s", "120 requests/s", "150 requests/s"],
    correct: 2,
    explanation:
      "There are 1,800 requests in 15 seconds, or 120 per second. An extra quarter adds 30 per second. Shorter bursts could still exceed this estimate.",
  },
  "system-data": {
    prompt:
      "Orbit filters order history by buyer, then sorts by time descending and breaks ties by order ID descending. Which B-tree index puts one buyer’s orders together in that exact sequence?",
    options: [
      "Time descending, buyer, order ID descending",
      "Buyer, time descending, order ID descending",
      "Buyer, order ID descending, time descending",
    ],
    correct: 1,
    explanation:
      "The leading buyer key groups matching rows. Time orders that group, and the unique order ID settles ties. Moving ID ahead of time would prioritize ID even when times differ.",
  },
  "system-traffic": {
    prompt:
      "Orbit receives 120 image requests. The CDN serves 80. The gateway rejects eight of the remaining requests. The application cache serves three quarters of those admitted. Each miss reads the database once. How many reads reach it?",
    options: ["8 reads", "10 reads", "32 reads"],
    correct: 0,
    explanation:
      "Only 40 requests leave the CDN and 32 pass the gateway. One quarter of those 32 miss the application cache, so eight reach the database.",
  },
  "system-partitions": {
    prompt:
      "Orbit puts products on a hash ring numbered 0 to 99. Each product belongs to the first server at or after its position, wrapping to zero. Servers sit at 20 and 80. A server joins at 50. Which of the products at 10, 35 and 70 changes owner?",
    options: ["Only 10", "Both 35 and 70", "Only 35"],
    correct: 2,
    explanation:
      "The new server takes positions above 20 through 50 from the server at 80. Product 35 moves, while 10 still reaches 20 and 70 still reaches 80.",
  },
  "system-consistency": {
    prompt:
      "Orbit reserves one of five available units and commits that change. A separate payment service declines the charge. Reservations never expire. What must happen to restore all five available units?",
    options: [
      "Release that reservation once in the inventory service",
      "Roll back only the payment transaction",
      "Retry the reservation with the same identifier",
    ],
    correct: 0,
    explanation:
      "The reservation has already committed independently. A compensating release restores the unit. Recording that the reservation was released prevents a repeated message from adding a sixth unit.",
  },
  "system-messages": {
    prompt:
      "One Orbit order must ship in two parcels. Its queue delivers the first parcel request twice and the second once. The worker records a key atomically with each dispatch and skips repeated keys. Which key yields exactly two dispatches?",
    options: [
      "The shared order ID",
      "The stable parcel ID",
      "A fresh ID for each delivery attempt",
    ],
    correct: 1,
    explanation:
      "Both attempts for the first parcel share an ID. The second parcel has its own. An order key would suppress a required shipment, while an attempt key would let the duplicate through.",
  },
  "system-services": {
    prompt:
      "Orbit’s recommendation circuit opens immediately after three consecutive failures. Ten requests arrive one at a time. The first three calls fail. The rest arrive before any recovery probe is allowed. How many calls reach recommendations?",
    options: ["2 calls", "3 calls", "10 calls"],
    correct: 1,
    explanation:
      "The third failure opens the circuit. The next seven requests take the fallback without contacting recommendations. A later probe can test recovery.",
  },
  "system-reliability": {
    prompt:
      "Orbit allows at most 15 minutes of downtime and five minutes of lost orders. Recovery takes 12 minutes. The restored snapshot is from eight minutes before the outage, with orders every minute and no replay. Which target is met?",
    options: ["Both targets", "Only the data loss target", "Only the downtime target"],
    correct: 2,
    explanation:
      "Service returns within 15 minutes, but eight minutes of orders are missing. Faster restoration alone cannot recover the gap between the snapshot and the failure.",
  },
  "system-objects": {
    prompt:
      "Orbit checkout expects every carrier quote in integer cents. A new carrier returns decimal dollars. Which change lets checkout keep treating all carriers alike?",
    options: [
      "Convert dollars to cents inside the new carrier adapter",
      "Add a carrier-specific conversion branch to checkout",
      "Return dollars and let each receipt screen convert them",
    ],
    correct: 0,
    explanation:
      "The adapter translates the outside format at the boundary. A contract test can verify that a $4.50 quote reaches checkout as 450 cents, just as it would for any existing carrier.",
  },
  "system-architecture": {
    prompt:
      "Orbit has 180 ms to display suggestions. The network takes 40 ms round trip. Search takes 90 ms and starts alongside optional personalization. Ranking and painting then take 30 ms. How long from the start of both reads can Orbit wait for personalization before falling back?",
    options: ["110 ms", "20 ms", "150 ms"],
    correct: 0,
    explanation:
      "Reserve 40 ms for the network and 30 ms for the final work. The two reads share the remaining 110 ms. Search finishes after 90 ms, leaving 20 ms of extra waiting at that point.",
  },
};
