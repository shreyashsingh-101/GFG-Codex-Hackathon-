# Orbit activity source audit

Reviewed 17 December 2026. This covers 12 prediction lessons, 50 experiments and 50 debugging challenges. The 112 original Orbit activities have 224 reading assignments across 114 distinct articles. Curriculum modules and interview briefs maintain their own attributions.

## Checkpoint review at `ccbc43b`

Loaded the historical catalogue at `dfe0574` from Git with Node 24.22.3. Its 112 activities pointed to 48 distinct URLs. Of 50 experiments, 36 shared a URL with a direct prerequisite, including EXP-045 pointing to Closures. Explicit reading pairs arrived in `a9b55cc`.

Compared each question, expected result and mechanism at `ccbc43b` with the ordered readings below. The audit found no unrelated inherited readings. Among 50 experiments, 27 share at least one URL with a direct prerequisite, 18 share the same primary reference, nine share both URLs and six share the same ordered pair. Counts overlap.

The repeated pairs teach the same mechanism in different settings. EXP-002 and EXP-026 cover progressive server reads, EXP-004 covers captured bindings, EXP-005 covers concurrent promises, EXP-014 covers queued updates, EXP-016 covers memoised props, EXP-034 and EXP-036 cover expiry, and EXP-040 compares rate limits. EXP-045 lists JS-002 as a prerequisite. Its [debounce][debounce] and [queue management][queueLoad] readings explain the input and service controls.

Opened all 114 distinct destinations directly through the web reader in batches of six. Each produced a matching title or article heading and page content, including both Stripe Markdown pages and the RFC text. Confirmed the [Redis article][token] includes the sliding window log. This reader can serve indexed copies. The fresh check does not measure live HTTP status, regional availability, assistive technology support or uptime. The earlier HTTP check is recorded separately below.

Orbit links to these publications by publisher and title. The exercises use original synthetic scenarios, examples and tests. The review found no external problem statements, solutions, diagrams or publisher icons reproduced in the activities. The interface renders its link icons locally from Lucide. No publisher licence is assumed for republishing an article or adapting a question. Check the terms for any future reuse and credit the original under **Adapted from**.

## Scope and checks

- Reviewed each activity's question, solution and teaching mechanism against its reading pair in [the registry](../../content/sources.ts). The first link covers the central concept. Further reading provides a complementary technique, API or implementation example. None of these 112 activities is labeled as an adaptation.
- At `a9b55cc`, a local Node 24.14.1 check fetched each distinct HTTPS destination with GET and inspected its final URL, status and document heading or title. All 114 selected destinations returned HTTP 200 without a redirect at the time of the check. This is point-in-time reachability evidence. External sites can change.
- Run `pnpm exec vitest run tests/sources.test.ts` to compare all 112 rows, ordered article keys, titles, publishers and destinations with the catalogue and registry. These offline tests also check distinct HTTPS URLs, selected topic matches, local icons and attribution labels. [Repair browser tests](../../tests/challenge-matrix.spec.ts) check displayed publishers, titles and destinations. A separate isolated Chromium rendering of all 112 source panels at 248 CSS pixels wide showed no horizontal overflow at the earlier checkpoint.
- Documentation supports mechanisms. Workload sizes, tie-breaking, service times, pass criteria and Orbit policies are authored examples. A technology named in a reading does not imply that Orbit runs that service. Independent educational review remains open.

## Important distinctions

The Redis Node.js article describes both the token bucket and the exact sliding log used for comparisons. Some frameworks instead divide a sliding window into segments. DEBUG-039 uses a discrete ordered percentile, as in PostgreSQL’s `percentile_disc`. DEBUG-041 models exact LRU while Redis samples candidates. DEBUG-044 models complete versioned snapshots, so it can discard older snapshots. DEBUG-049 uses null to remove a field and reports the cleared UI value as null.

## Activity review

| ID        | Mechanism reviewed                                   | Reference                                                                         | Further reading                                                                                          |
| --------- | ---------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| JS-001    | Microtasks drain between tasks                       | [MDN Web Docs · Using microtasks in JavaScript with queueMicrotask()][microtasks] | [MDN Web Docs · JavaScript execution model][eventLoop]                                                   |
| JS-002    | Each counter closes over its own binding             | [MDN Web Docs · Closures][closures]                                               | [MDN Web Docs · let][declaring]                                                                          |
| JS-003    | Concurrent reads settle independently                | [MDN Web Docs · Using promises][promises]                                         | [MDN Web Docs · Promise.all()][all]                                                                      |
| REACT-001 | State snapshots and queued updater functions         | [React · Queueing a Series of State Updates][queue]                               | [React · State as a Snapshot][snapshot]                                                                  |
| REACT-002 | Cleanup before new setup and after unmount           | [React · useEffect][effect]                                                       | [React · Synchronizing with Effects][sync]                                                               |
| REACT-003 | Stable prop identity and skipped child work          | [React · memo][memo]                                                              | [React · useMemo][memoValue]                                                                             |
| NEXT-001  | Serializable props at the client boundary            | [Next.js · Server and Client Components][components]                              | [React · 'use client'][boundary]                                                                         |
| NEXT-002  | Round trips, prerendering and stale regeneration     | [web.dev · Rendering on the web][rendering]                                       | [Next.js · How to implement Incremental Static Regeneration (ISR)][isr]                                  |
| NEXT-003  | Independent Suspense boundaries and parallel reads   | [Next.js · Fetching Data][streaming]                                              | [React · &lt;Suspense&gt;][suspense]                                                                     |
| SYS-001   | Read misses, entry expiry and invalidation           | [Microsoft Learn · Cache-Aside pattern][aside]                                    | [Microsoft Learn · Caching guidance][cacheGuide]                                                         |
| SYS-002   | Distribution across servers with bounded capacity    | [NGINX · Using nginx as HTTP load balancer][nginx]                                | [Google SRE · Load Balancing in the Datacenter][loadBalancing]                                           |
| SYS-003   | Fixed windows, rolling logs and token refill         | [Redis · Token bucket rate limiter with Redis and Node.js][token]                 | [Microsoft Learn · Rate limiting middleware in ASP.NET Core][rate]                                       |
| EXP-001   | Trailing debounce and a shared pending lookup        | [MDN Web Docs · Debounce][debounce]                                               | [Go · singleflight][singleFlight]                                                                        |
| EXP-002   | Progressive rendering of concurrent requests         | [Next.js · Fetching Data][streaming]                                              | [React · &lt;Suspense&gt;][suspense]                                                                     |
| EXP-003   | Stock write conflicts and burst admission            | [PostgreSQL · Transaction Isolation][isolation]                                   | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                                         |
| EXP-004   | Independent variables created by the same function   | [MDN Web Docs · Closures][closures]                                               | [MDN Web Docs · let][declaring]                                                                          |
| EXP-005   | Overlapping independent promises                     | [MDN Web Docs · Promise.all()][all]                                               | [MDN Web Docs · Using promises][promises]                                                                |
| EXP-006   | Early rejection and dependent work                   | [MDN Web Docs · Promise.all()][all]                                               | [MDN Web Docs · await][await]                                                                            |
| EXP-007   | Breaking up long tasks to yield the main thread      | [web.dev · Optimize long tasks][longTasks]                                        | [MDN Web Docs · JavaScript execution model][eventLoop]                                                   |
| EXP-008   | Scheduling independent jobs with bounded concurrency | [Sindre Sorhus · p-limit][limit]                                                  | [Oracle · ThreadPoolExecutor][workers]                                                                   |
| EXP-009   | Replacing pending timers as input changes            | [MDN Web Docs · Debounce][debounce]                                               | [MDN Web Docs · Window: setTimeout() method][timer]                                                      |
| EXP-010   | Retry delays and bounded attempts                    | [Amazon Web Services · Timeouts, retries, and backoff with jitter][backoff]       | [Microsoft Learn · Retry pattern][retry]                                                                 |
| EXP-011   | Case normalization before deduplication              | [MDN Web Docs · Set][sets]                                                        | [MDN Web Docs · String.prototype.toLowerCase()][lowercase]                                               |
| EXP-012   | Stopping underlying work when a race ends            | [MDN Web Docs · AbortController: abort() method][abort]                           | [MDN Web Docs · Promise.race()][race]                                                                    |
| EXP-013   | Integer minor units and floating-point rounding      | [Stripe · Supported currencies][currency]                                         | [MDN Web Docs · Number.EPSILON][floatingPoint]                                                           |
| EXP-014   | Accumulating functional updates                      | [React · Queueing a Series of State Updates][queue]                               | [React · State as a Snapshot][snapshot]                                                                  |
| EXP-015   | Disposing of timers when an effect changes           | [React · useEffect][effect]                                                       | [MDN Web Docs · Window: clearInterval() method][clearInterval]                                           |
| EXP-016   | Stable objects and memoized render cost              | [React · memo][memo]                                                              | [React · useMemo][memoValue]                                                                             |
| EXP-017   | Local state and stable handler props                 | [React · memo][memo]                                                              | [React · useCallback][callback]                                                                          |
| EXP-018   | Stable row identity after sorting                    | [React · Rendering Lists][keys]                                                   | [React · Preserving and Resetting State][identity]                                                       |
| EXP-019   | Grouping increments within a single click            | [React · Queueing a Series of State Updates][queue]                               | [React · useState][state]                                                                                |
| EXP-020   | Keys tied to buyers rather than views                | [React · Preserving and Resetting State][identity]                                | [React · Managing State][reset]                                                                          |
| EXP-021   | Deriving a subtotal from current state               | [React · You Might Not Need an Effect][derive]                                    | [React · Queueing a Series of State Updates][queue]                                                      |
| EXP-022   | Primitive dependencies and subscription cleanup      | [React · Removing Effect Dependencies][deps]                                      | [React · useEffect][effect]                                                                              |
| EXP-023   | Keeping unrelated optimistic changes                 | [React · useOptimistic][optimistic]                                               | [TanStack Query · Optimistic Updates][optimisticGuide]                                                   |
| EXP-024   | Early fallback and progressive delivery              | [Next.js · Fetching Data][streaming]                                              | [Next.js · loading.js][loading]                                                                          |
| EXP-025   | Overlapping independent server reads                 | [Next.js · Fetching Data][streaming]                                              | [MDN Web Docs · Promise.all()][all]                                                                      |
| EXP-026   | Revealing products before inventory                  | [React · &lt;Suspense&gt;][suspense]                                              | [Next.js · Fetching Data][streaming]                                                                     |
| EXP-027   | Isolating a fast stock widget from slow content      | [React · &lt;Suspense&gt;][suspense]                                              | [Next.js · loading.js][loading]                                                                          |
| EXP-028   | Separating cache hits from fetch latency             | [Next.js · Caching][cache]                                                        | [MDN Web Docs · HTTP caching][httpCache]                                                                 |
| EXP-029   | Round trips and server location                      | [MDN Web Docs · Round Trip Time (RTT)][timing]                                    | [Vercel · Global network and regions][regions]                                                           |
| EXP-030   | Client boundaries and deferred imports               | [Next.js · Server and Client Components][components]                              | [Next.js · How to lazy load Client Components and libraries][lazy]                                       |
| EXP-031   | Stale responses during regeneration                  | [Next.js · How to implement Incremental Static Regeneration (ISR)][isr]           | [MDN Web Docs · HTTP caching][httpCache]                                                                 |
| EXP-032   | Matching the first client and server render          | [React · hydrateRoot][hydrate]                                                    | [Next.js · Text content does not match server-rendered HTML][hydration]                                  |
| EXP-033   | Parallel provider calls under a deadline             | [Next.js · Fetching Data][streaming]                                              | [MDN Web Docs · Promise.all()][all]                                                                      |
| EXP-034   | Reuse before expiry                                  | [Microsoft Learn · Cache-Aside pattern][aside]                                    | [Microsoft Learn · Caching guidance][cacheGuide]                                                         |
| EXP-035   | Invalidation after price changes                     | [Microsoft Learn · Cache-Aside pattern][aside]                                    | [Amazon Web Services · Caching challenges and strategies][cacheRead]                                     |
| EXP-036   | Expiry and read spacing                              | [Microsoft Learn · Caching guidance][cacheGuide]                                  | [Microsoft Learn · Cache-Aside pattern][aside]                                                           |
| EXP-037   | Bounded waiting slots per server                     | [Google SRE · Load Balancing in the Datacenter][loadBalancing]                    | [Oracle · ThreadPoolExecutor][workers]                                                                   |
| EXP-038   | Capacity after losing a node                         | [NGINX · Using nginx as HTTP load balancer][nginx]                                | [Amazon Web Services · Static stability using Availability Zones][zones]                                 |
| EXP-039   | Immediate service versus queueing                    | [Oracle · ThreadPoolExecutor][workers]                                            | [Google SRE · Handling Overload][overload]                                                               |
| EXP-040   | Rolling admission across a clock boundary            | [Redis · Token bucket rate limiter with Redis and Node.js][token]                 | [Microsoft Learn · Rate limiting middleware in ASP.NET Core][rate]                                       |
| EXP-041   | Bucket capacity and refill over elapsed time         | [Redis · Token bucket rate limiter with Redis and Node.js][token]                 | [Amazon Web Services · Throttle requests to your REST APIs for better throughput in API Gateway][tokens] |
| EXP-042   | Expiry of old admissions from a rolling log          | [Redis · Token bucket rate limiter with Redis and Node.js][token]                 | [Microsoft Learn · Throttling pattern][throttling]                                                       |
| EXP-043   | Database throughput and reducing read pressure       | [Microsoft Learn · Busy Database antipattern][database]                           | [Microsoft Learn · Cache-Aside pattern][aside]                                                           |
| EXP-044   | Combining identical in-flight prefix reads           | [Go · singleflight][singleFlight]                                                 | [MDN Web Docs · Debounce][debounce]                                                                      |
| EXP-045   | Input frequency and service backlog                  | [MDN Web Docs · Debounce][debounce]                                               | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                                         |
| EXP-046   | Network latency and streaming independent reads      | [Next.js · Fetching Data][streaming]                                              | [MDN Web Docs · Round Trip Time (RTT)][timing]                                                           |
| EXP-047   | Write throughput across tiers                        | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                  | [Microsoft Learn · Busy Database antipattern][database]                                                  |
| EXP-048   | Conditionally decrementing remaining inventory       | [PostgreSQL · Transaction Isolation][isolation]                                   | [PostgreSQL · UPDATE][update]                                                                            |
| EXP-049   | Throttling ahead of a bounded queue                  | [Microsoft Learn · Throttling pattern][throttling]                                | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                                         |
| EXP-050   | Batch service and discrete tail latency              | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                  | [PostgreSQL · Aggregate Functions][percentDisc]                                                          |
| DEBUG-001 | Stale state in timer callbacks                       | [React · State as a Snapshot][snapshot]                                           | [React · useState][state]                                                                                |
| DEBUG-002 | Removing a self-triggering effect                    | [React · useEffect][effect]                                                       | [React · You Might Not Need an Effect][derive]                                                           |
| DEBUG-003 | Cancelling or ignoring stale responses               | [React · useEffect][effect]                                                       | [MDN Web Docs · AbortController: abort() method][abort]                                                  |
| DEBUG-004 | Matching HTML before client localization             | [Next.js · Text content does not match server-rendered HTML][hydration]           | [React · hydrateRoot][hydrate]                                                                           |
| DEBUG-005 | Invalidating just the updated key                    | [Microsoft Learn · Cache-Aside pattern][aside]                                    | [Microsoft Learn · Caching guidance][cacheGuide]                                                         |
| DEBUG-006 | Controlling overload and database misses             | [Google SRE · Handling Overload][overload]                                        | [Microsoft Learn · Cache-Aside pattern][aside]                                                           |
| DEBUG-007 | Numeric comparator versus string ordering            | [MDN Web Docs · Array.prototype.sort()][sort]                                     | [MDN Web Docs · Less than (&lt;)][strings]                                                               |
| DEBUG-008 | Preserving zero with nullish coalescing              | [MDN Web Docs · Nullish coalescing operator (??)][nullish]                        | [MDN Web Docs · Logical OR (\|\|)][or]                                                                   |
| DEBUG-009 | Removing repeated scans in insertion order           | [MDN Web Docs · Set][sets]                                                        | [MDN Web Docs · Array.from()][arrayFrom]                                                                 |
| DEBUG-010 | Partial integer parsing and invalid representations  | [MDN Web Docs · parseInt()][parseInt]                                             | [MDN Web Docs · Number][number]                                                                          |
| DEBUG-011 | Loop-scoped bindings in delayed callbacks            | [MDN Web Docs · Closures][closures]                                               | [MDN Web Docs · let][declaring]                                                                          |
| DEBUG-012 | Parallel results in input order                      | [MDN Web Docs · Promise.all()][all]                                               | [MDN Web Docs · Using promises][promises]                                                                |
| DEBUG-013 | Inspecting fulfilled and rejected results            | [MDN Web Docs · Promise.allSettled()][allSettled]                                 | [MDN Web Docs · Promise.all()][all]                                                                      |
| DEBUG-014 | Floating-point error in minor-unit arithmetic        | [MDN Web Docs · Number.EPSILON][floatingPoint]                                    | [Stripe · Supported currencies][currency]                                                                |
| DEBUG-015 | Nested references after a shallow copy               | [MDN Web Docs · Shallow copy][shallow]                                            | [MDN Web Docs · Spread syntax (...)][spread]                                                             |
| DEBUG-016 | Cancelling a pending trailing timer                  | [MDN Web Docs · Debounce][debounce]                                               | [MDN Web Docs · Window: clearTimeout() method][clearTimeout]                                             |
| DEBUG-017 | State follows a keyed item through a reorder         | [React · Rendering Lists][keys]                                                   | [React · Preserving and Resetting State][identity]                                                       |
| DEBUG-018 | Accumulating multiple deltas from one click          | [React · Queueing a Series of State Updates][queue]                               | [React · State as a Snapshot][snapshot]                                                                  |
| DEBUG-019 | Replacing arrays to preserve unchanged snapshots     | [React · Updating Arrays in State][arrays]                                        | [React · memo][memo]                                                                                     |
| DEBUG-020 | Avoiding unnecessary object dependencies             | [React · Removing Effect Dependencies][deps]                                      | [React · useEffect][effect]                                                                              |
| DEBUG-021 | Memo dependencies and derived calculations           | [React · useMemo][memoValue]                                                      | [React · You Might Not Need an Effect][derive]                                                           |
| DEBUG-022 | Resetting an editor when its owner changes           | [React · Preserving and Resetting State][identity]                                | [React · Managing State][reset]                                                                          |
| DEBUG-023 | Zero as a renderable logical operand                 | [React · Conditional Rendering][conditional]                                      | [MDN Web Docs · Logical AND (&&)][and]                                                                   |
| DEBUG-024 | Callbacks, captures and memoized children            | [React · useCallback][callback]                                                   | [React · memo][memo]                                                                                     |
| DEBUG-025 | Narrow client module boundaries                      | [Next.js · Server and Client Components][components]                              | [Next.js · use client][client]                                                                           |
| DEBUG-026 | Parallel scheduling with a dependent branch          | [Next.js · Fetching Data][streaming]                                              | [MDN Web Docs · Promise.all()][all]                                                                      |
| DEBUG-027 | Sibling boundaries for independent loading           | [React · &lt;Suspense&gt;][suspense]                                              | [Next.js · Fetching Data][streaming]                                                                     |
| DEBUG-028 | Repeated query keys and URL decoding                 | [MDN Web Docs · URLSearchParams: getAll() method][getAll]                         | [Next.js · useSearchParams][searchParams]                                                                |
| DEBUG-029 | Regeneration after a freshness window                | [Next.js · How to implement Incremental Static Regeneration (ISR)][isr]           | [Next.js · revalidatePath][revalidate]                                                                   |
| DEBUG-030 | Values supported across a client boundary            | [React · 'use client'][boundary]                                                  | [Next.js · Server and Client Components][components]                                                     |
| DEBUG-031 | Escaping individual route segments                   | [MDN Web Docs · encodeURIComponent()][segment]                                    | [Next.js · Dynamic Route Segments][path]                                                                 |
| DEBUG-032 | Explicit HTTP response status in a handler           | [Next.js · Route Handlers][route]                                                 | [MDN Web Docs · Response: Response() constructor][response]                                              |
| DEBUG-033 | Partitioning cache keys by locale                    | [Next.js · use cache][cacheKey]                                                   | [MDN Web Docs · HTTP caching][httpCache]                                                                 |
| DEBUG-034 | Coalescing concurrent fills after expiry             | [Microsoft Learn · HybridCache library in ASP.NET Core][hybrid]                   | [Go · singleflight][singleFlight]                                                                        |
| DEBUG-035 | Exact rolling logs across adjacent windows           | [Redis · Token bucket rate limiter with Redis and Node.js][token]                 | [Microsoft Learn · Rate limiting middleware in ASP.NET Core][rate]                                       |
| DEBUG-036 | Shared connection limits and pool sizing             | [PostgreSQL · Connections and Authentication][limits]                             | [Microsoft Learn · SQL Server connection pooling (ADO.NET)][pool]                                        |
| DEBUG-037 | Server-requested retry delay and client backoff      | [MDN Web Docs · Retry-After header][retryAfter]                                   | [Amazon Web Services · Timeouts, retries, and backoff with jitter][backoff]                              |
| DEBUG-038 | Overflow and undrained backlog                       | [Microsoft Learn · Queue-Based Load Leveling pattern][queueLoad]                  | [Amazon Web Services · Avoiding insurmountable queue backlogs][queueBurst]                               |
| DEBUG-039 | Discrete percentile ranks without interpolation      | [PostgreSQL · Aggregate Functions][percentDisc]                                   | [Google SRE · Service Level Objectives][slo]                                                             |
| DEBUG-040 | Remaining capacity during a zone outage              | [Amazon Web Services · Static stability using Availability Zones][zones]          | [Amazon Web Services · REL11-BP05 Use static stability to prevent bimodal behavior][capacity]            |
| DEBUG-041 | Access-order recency and eviction                    | [Redis · Key eviction][lru]                                                       | [Oracle · LinkedHashMap][accessOrder]                                                                    |
| DEBUG-042 | Deduplicating checkout by scoped operation key       | [Stripe · Idempotent requests][idempotency]                                       | [PostgreSQL · Constraints][constraints]                                                                  |
| DEBUG-043 | Independent optimistic mutations during rollback     | [React · useOptimistic][optimistic]                                               | [TkDodo · Concurrent Optimistic Updates in React Query][concurrent]                                      |
| DEBUG-044 | Discarding old versions of complete snapshots        | [Amazon Web Services · AWS IoT Device Shadow service][version]                    | [Amazon Web Services · Device Shadow service documents][shadows]                                         |
| DEBUG-045 | Conditional updates under competing transactions     | [PostgreSQL · Transaction Isolation][isolation]                                   | [PostgreSQL · UPDATE][update]                                                                            |
| DEBUG-046 | Stable cursor ordering during inserts                | [Microsoft Learn · Pagination][pagination]                                        | [PostgreSQL · LIMIT and OFFSET][offset]                                                                  |
| DEBUG-047 | Batching related record lookups                      | [Microsoft Learn · Efficient Querying][nplus]                                     | [GraphQL · DataLoader][dataLoader]                                                                       |
| DEBUG-048 | Conditional requests and stale validators            | [MDN Web Docs · If-Match header][ifMatch]                                         | [MDN Web Docs · 412 Precondition Failed][failedPrecondition]                                             |
| DEBUG-049 | Explicit field removal in a partial update           | [RFC Editor · RFC 7396 — JSON Merge Patch][mergePatch]                            | [MDN Web Docs · PATCH request method][jsonPatch]                                                         |
| DEBUG-050 | Replayed order events and idempotent consumers       | [Amazon Web Services · Transactional outbox pattern][idempotent]                  | [Amazon Web Services · Amazon SQS at-least-once delivery][redelivery]                                    |

[microtasks]: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide
[eventLoop]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
[closures]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures
[await]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
[promises]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
[all]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all
[allSettled]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled
[declaring]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let
[abort]: https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort
[debounce]: https://developer.mozilla.org/en-US/docs/Glossary/Debounce
[timer]: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
[clearTimeout]: https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout
[sets]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
[lowercase]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase
[floatingPoint]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON
[sort]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
[strings]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than
[nullish]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
[or]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR
[parseInt]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
[number]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
[shallow]: https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy
[spread]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
[and]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND
[getAll]: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll
[segment]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent
[httpCache]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
[ifMatch]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match
[failedPrecondition]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/412
[retryAfter]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After
[jsonPatch]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH
[timing]: https://developer.mozilla.org/en-US/docs/Glossary/Round_Trip_Time
[race]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race
[snapshot]: https://react.dev/learn/state-as-a-snapshot
[queue]: https://react.dev/learn/queueing-a-series-of-state-updates
[state]: https://react.dev/reference/react/useState
[effect]: https://react.dev/reference/react/useEffect
[sync]: https://react.dev/learn/synchronizing-with-effects
[derive]: https://react.dev/learn/you-might-not-need-an-effect
[deps]: https://react.dev/learn/removing-effect-dependencies
[memo]: https://react.dev/reference/react/memo
[memoValue]: https://react.dev/reference/react/useMemo
[callback]: https://react.dev/reference/react/useCallback
[identity]: https://react.dev/learn/preserving-and-resetting-state
[keys]: https://react.dev/learn/rendering-lists
[reset]: https://react.dev/learn/managing-state
[arrays]: https://react.dev/learn/updating-arrays-in-state
[conditional]: https://react.dev/learn/conditional-rendering
[optimistic]: https://react.dev/reference/react/useOptimistic
[boundary]: https://react.dev/reference/rsc/use-client
[suspense]: https://react.dev/reference/react/Suspense
[hydrate]: https://react.dev/reference/react-dom/client/hydrateRoot
[components]: https://nextjs.org/docs/app/getting-started/server-and-client-components
[streaming]: https://nextjs.org/docs/app/getting-started/fetching-data
[isr]: https://nextjs.org/docs/app/guides/incremental-static-regeneration
[loading]: https://nextjs.org/docs/app/api-reference/file-conventions/loading
[lazy]: https://nextjs.org/docs/app/guides/lazy-loading
[hydration]: https://nextjs.org/docs/messages/react-hydration-error
[searchParams]: https://nextjs.org/docs/app/api-reference/functions/use-search-params
[path]: https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
[route]: https://nextjs.org/docs/app/getting-started/route-handlers
[cache]: https://nextjs.org/docs/app/getting-started/caching
[cacheKey]: https://nextjs.org/docs/app/api-reference/directives/use-cache
[revalidate]: https://nextjs.org/docs/app/api-reference/functions/revalidatePath
[client]: https://nextjs.org/docs/app/api-reference/directives/use-client
[longTasks]: https://web.dev/articles/optimize-long-tasks?hl=en
[rendering]: https://web.dev/articles/rendering-on-the-web?hl=en
[aside]: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
[queueLoad]: https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
[retry]: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry
[throttling]: https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling
[rate]: https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit?view=aspnetcore-10.0
[hybrid]: https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid?view=aspnetcore-10.0
[nplus]: https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying
[pagination]: https://learn.microsoft.com/en-us/ef/core/querying/pagination
[cacheGuide]: https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching
[pool]: https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-connection-pooling
[backoff]: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
[queueBurst]: https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs
[cacheRead]: https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies
[zones]: https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones
[shadows]: https://docs.aws.amazon.com/iot/latest/developerguide/device-shadow-document.html
[idempotent]: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
[tokens]: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html
[capacity]: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html
[redelivery]: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
[version]: https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html
[isolation]: https://www.postgresql.org/docs/current/transaction-iso.html
[update]: https://www.postgresql.org/docs/current/sql-update.html
[limits]: https://www.postgresql.org/docs/current/runtime-config-connection.html
[offset]: https://www.postgresql.org/docs/current/queries-limit.html
[constraints]: https://www.postgresql.org/docs/current/ddl-constraints.html
[percentDisc]: https://www.postgresql.org/docs/current/functions-aggregate.html
[overload]: https://sre.google/sre-book/handling-overload/
[loadBalancing]: https://sre.google/sre-book/load-balancing-datacenter/
[slo]: https://sre.google/sre-book/service-level-objectives/
[lru]: https://redis.io/docs/latest/develop/reference/eviction/
[mergePatch]: https://www.rfc-editor.org/rfc/rfc7396.html
[nginx]: https://nginx.org/en/docs/http/load_balancing.html
[currency]: https://docs.stripe.com/currencies
[idempotency]: https://docs.stripe.com/api/idempotent_requests
[singleFlight]: https://pkg.go.dev/golang.org/x/sync/singleflight
[dataLoader]: https://github.com/graphql/dataloader
[limit]: https://github.com/sindresorhus/p-limit
[clearInterval]: https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval
[arrayFrom]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from
[response]: https://developer.mozilla.org/en-US/docs/Web/API/Response/Response
[database]: https://learn.microsoft.com/en-us/azure/architecture/antipatterns/busy-database/
[token]: https://redis.io/docs/latest/develop/use-cases/rate-limiter/nodejs/
[workers]: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html
[accessOrder]: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html
[concurrent]: https://tkdodo.eu/blog/concurrent-optimistic-updates-in-react-query
[optimisticGuide]: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
[regions]: https://vercel.com/docs/regions
