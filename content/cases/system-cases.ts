import { lab } from "./define";

export const systemCases = {
  "system-requirements": lab(
    "Requirements gathering",
    "Orbit promises a receipt within two seconds for 97% of valid purchases. Of 100 purchases, 96 finish on time, two finish late and two time out.",
    "Purchases in the denominator",
    [
      "Completed only",
      "96 of 98, about 98%. Omitting the timeouts makes the target appear met.",
    ],
    [
      "All valid purchases",
      "96 of 100, or 96%. Four buyers missed the deadline, so the target is missed.",
    ],
    "A network retry now counts as another purchase in the report. How should Orbit measure the same buyer promise?",
    "Group attempts by purchase ID and time from the first attempt to the first receipt",
    "Time each retry separately and keep the fastest response for each purchase",
    "The buyer waits from the first attempt. A fast retry can still deliver a late receipt. Keep purchases without a receipt in the denominator.",
  ),
  "system-data": lab(
    "Modelling",
    "An Orbit order has two lines for mug M. Line 4 has two mugs for Lee and line 5 has one for Jo. Each write replaces any record with the same key, in line order.",
    "Key within the order",
    [
      "Product ID",
      "One record remains. Jo’s single mug replaces Lee’s two because both writes use M.",
    ],
    [
      "Line ID",
      "Two records remain. Distinct keys 4 and 5 preserve all three mugs and both names.",
    ],
    "A return for Jo’s mug marks both lines returned because the update matches product M. Which change targets Jo’s line alone?",
    "Match the order ID and the returned line ID",
    "Match the order ID and the product ID together",
    "Both lines share the same order and product. The line ID distinguishes the two purchases within that order.",
  ),
  "system-traffic": lab(
    "CDNs",
    "One Orbit edge cache holds a blue banner at /sale.png for another hour. The origin now has a gold banner at both /sale.png and /sale-v2.png. The second path has never been cached.",
    "Banner path requested now",
    [
      "/sale.png",
      "Blue appears. The edge serves its fresh copy without contacting the origin.",
    ],
    [
      "/sale-v2.png",
      "Gold appears. The new path misses at the edge and fetches the updated file.",
    ],
    "French and English banner requests use the same path, and the edge keys only by path. How can Orbit stop one language appearing for both audiences?",
    "Give each language its own path and use it in the page",
    "Shorten the common path’s lifetime to one minute",
    "Separate paths give the variants distinct cache entries. Shortening the lifetime still lets the first request choose the language for everyone until expiry.",
  ),
  "system-partitions": lab(
    "Sharding",
    "Orbit receives four independent view events for product 18. Their event IDs are 11, 12, 13 and 14. The chosen numeric key modulo two selects shard 0 or 1.",
    "Shard key",
    [
      "Product ID",
      "Shard 0 gets four writes and shard 1 gets none. Every event uses the even key 18.",
    ],
    [
      "Event ID",
      "Each shard gets two writes. Even IDs go to shard 0 and odd IDs to shard 1.",
    ],
    "After switching to event IDs for all writes, the product report still reads only shard 0 and undercounts views. How should it compute the total without another index?",
    "Count product 18 on both shards and add the counts",
    "Read the shard selected by the newest event ID for product 18",
    "The product’s events span both owners. A single event identifies one shard, while each event contributes exactly once to the combined count.",
  ),
  "system-consistency": lab(
    "Consistency guarantees",
    "Orbit confirms a saved address at revision 8. A nearby replica serves revision 7 until it applies revision 8 after 40 ms. A read starts immediately and there are no more writes.",
    "Read policy on that replica",
    [
      "Return immediately",
      "The buyer sees revision 7. The nearby copy still has the old address.",
    ],
    [
      "Wait for at least revision 8",
      "The buyer sees revision 8 after 40 ms. Replay satisfies the required minimum.",
    ],
    "The next page sometimes shows the old address because a second API server loses the buyer’s minimum revision. What preserves read-your-writes across servers?",
    "Carry the confirmed revision with the session and enforce it on each read",
    "Pause every read for 40 ms even when replay delays vary",
    "A revision check follows the actual write. A fixed delay can expire while a slower replica is still behind.",
  ),
  "system-messages": lab(
    "Delivery guarantees",
    "An Orbit worker adds five loyalty points to a zero balance. It crashes after committing but before acknowledging the event. The queue redelivers once and the replacement worker finishes.",
    "Committed data on each delivery",
    [
      "Points only",
      "The final balance is ten. Both deliveries add five because no record identifies the earlier award.",
    ],
    [
      "Points and a unique event ID together",
      "The final balance is five. The second delivery sees the committed ID and skips the award.",
    ],
    "A worker now acknowledges before saving the points. A crash in between loses the award. Which repair handles both loss and repeat delivery?",
    "Commit the award and unique event ID atomically, then acknowledge",
    "Acknowledge first and record the event ID in a later batch",
    "After an early acknowledgement the broker may discard the only copy. Committing first leaves a durable award and lets a retry recognise the same event.",
  ),
  "system-services": lab(
    "Service discovery",
    "At second 0 an Orbit client caches endpoint A from a registry. At second 5 the registry replaces A with B and A goes offline. At second 8 the client refreshes only if its cached entry has expired.",
    "Endpoint cache lifetime",
    [
      "Ten seconds",
      "The call fails at A. Its cached address remains eligible until second 10.",
    ],
    [
      "Six seconds",
      "The call reaches B. The entry expired at second 6, so the client asks the registry again.",
    ],
    "The registry is current, but a retry loop repeatedly uses the retired address. Which repair can find the replacement for this read without an unbounded loop?",
    "Discard the failed address, refresh discovery and retry the read once",
    "Retry the same address three times before the cache expires",
    "A fresh lookup can return B. More attempts against the same retired address cannot reach the replacement.",
  ),
  "system-reliability": lab(
    "Observability",
    "An Orbit trace starts with a 90 ms stock lookup and also needs a 60 ms tax lookup. They are independent. Final assembly takes 10 ms after both finish. Ignore other delays.",
    "Tax span start",
    [
      "After stock finishes",
      "The request takes 160 ms. Both lookups run in sequence before the 10 ms assembly.",
    ],
    [
      "Alongside stock",
      "The request takes 100 ms. Tax finishes inside the 90 ms stock span, then assembly runs.",
    ],
    "The dashboard reports 160 ms for the overlapping trace because it sums child durations. What should it show for elapsed request time?",
    "Use the end timestamp minus the start timestamp of the enclosing request",
    "Use the duration of the longest individual child span",
    "The enclosing span counts overlapping time once and includes assembly. The longest lookup alone omits the last 10 ms.",
  ),
  "system-objects": lab(
    "Design patterns",
    "Two Orbit pickup slots are available. Slot A starts at 09:00 and costs 400 cents. Slot B starts at 11:00 and costs 100 cents. Each strategy selects one slot.",
    "Selection strategy",
    [
      "Earliest start",
      "Slot A wins. It starts two hours earlier but costs 300 cents more.",
    ],
    [
      "Lowest fee",
      "Slot B wins. Its 100-cent fee is lower even though the time is later.",
    ],
    "The checkout caller always sorts by start time after the buyer chooses the lowest fee. Which repair keeps checkout independent of each ranking rule?",
    "Delegate the final choice to the selected strategy using both eligible slots",
    "Pick the earliest slot first and pass only that slot to the selected strategy",
    "Once checkout removes B, the price strategy cannot choose it. Each strategy needs the complete eligible set to apply its own comparison.",
  ),
  "system-architecture": lab(
    "Frontend architecture",
    "An Orbit buyer selects size M and shares the catalogue link. A new browser has no saved preferences. The catalogue reads a size from the link when present and otherwise shows every size.",
    "Where the selection is stored",
    [
      "Current tab only",
      "The shared page shows all sizes. The new browser receives no selection in the link.",
    ],
    [
      "URL parameter size=M",
      "The shared page shows size M. The new browser restores the filter from the link.",
    ],
    "Back changes the URL from size L to M, but the grid still shows L because it reads the URL only on first load. Which repair keeps both views aligned?",
    "Derive the filter from the current URL on navigation and refresh the grid",
    "Restore the most recently selected size from local storage on navigation",
    "Browser history carries the selection for each visit. A single saved preference can still be L when the active entry says M.",
  ),
};
