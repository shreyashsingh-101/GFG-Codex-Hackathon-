# Seven-track syllabus and coverage audit

## Current study coverage

All 61 study modules now have short lessons, a practice assignment, a comparison, a fault to diagnose and an assessment. The [topic inventory](TOPICS.md) lists each lesson and its primary reading. The 28 rows without graded catalogue work retain their planned label. See the [release review](CURRICULUM_RELEASE.md) for evidence and limitations.

## Original inventory

Reviewed 17 December 2026 UTC against the clean checkpoint `ccbc43b`. This inventory follows the [curriculum definitions](../../content/curriculum.ts). See the [research comparison](INTERVIEW_RESEARCH.md), [catalogue](CATALOGUE.md), [legacy source audit](SOURCES.md) and [interview review](INTERVIEWS.md). Open a module locally with `/#Curriculum/{track}/{module}`, for example `/#Curriculum/nextjs/next-cache`.

## What the counts mean

The checkpoint already mapped 112 assessed activities and 21 separate interview briefs across 68 modules. Its 61 non-senior modules have 268 topic entries, including repeated concepts taught in different contexts. The other seven modules each list three brief titles. All modules have overviews and readings. Thirty-three non-senior modules link to at least one original lesson, experiment or repair. The other 28 still need a dedicated activity from that catalogue. The dash in the activity column records this specific gap. Module checks are formative and excluded from both the 112 passes and the 21 independent reviews.

| Track          | Modules | Topic entries before senior practice | Lessons | Experiments | Repairs | Modules without a catalogue activity before senior practice | Interviews |
| -------------- | ------- | ------------------------------------ | ------- | ----------- | ------- | ----------------------------------------------------------- | ---------- |
| JavaScript     | 9       | 41                                   | 3       | 10          | 10      | 1                                                           | 3          |
| React          | 10      | 36                                   | 3       | 10          | 10      | 2                                                           | 3          |
| Next.js        | 10      | 35                                   | 3       | 10          | 10      | 2                                                           | 3          |
| Full-Stack     | 10      | 37                                   | 0       | 10          | 10      | 3                                                           | 3          |
| System Design  | 11      | 35                                   | 3       | 10          | 10      | 4                                                           | 3          |
| Coding & DSA   | 10      | 38                                   | 0       | 0           | 0       | 9                                                           | 3          |
| CS Foundations | 8       | 46                                   | 0       | 0           | 0       | 7                                                           | 3          |
| **Total**      | **68**  | **268**                              | **12**  | **50**      | **50**  | **28**                                                      | **21**     |

A module assignment alone cannot establish full topic coverage. For example, at the checkpoint `js-performance` exercised debounce timing and repeated lookups. Polyfills still needed a separate explanation, practical decision, assessment and relevant evidence. The three SQL briefs assess database reasoning. Operating systems, networking and OOP require separate evidence. Keep topic-level checks and future practice distinct from verified catalogue progress.

## Progression

Each link in **Review first** points to an earlier module within the same track. Every branch now leads to senior practice. The checkpoint left six branches outside that path. Search now feeds the Next.js interview module, and discovery feeds production testing. Node.js now precedes service contracts, and operations feeds end-to-end debugging. Algorithm strategies feed optimisation, and object design feeds engineering practice.

The separate activity graph, saved control order and 50-step experiment path remain unchanged. A legacy activity's suggested review can appear later in the subject-based syllabus. These optional links help revisit an existing lab and never gate a module. Nine same-track cases have that order.

| Activity             | Existing review link | Syllabus placement                                                |
| -------------------- | -------------------- | ----------------------------------------------------------------- |
| DEBUG-007, DEBUG-010 | JS-001               | Value comparisons and conversion precede asynchronous scheduling. |
| DEBUG-008            | JS-002               | Preserving a zero value comes before closure state.               |
| DEBUG-014            | JS-001               | Summing prices appears with data transformations.                 |
| DEBUG-023            | REACT-001            | Conditional JSX precedes batched state updates.                   |
| DEBUG-021            | REACT-003            | Derived totals appear with state ownership before profiling.      |
| DEBUG-031            | NEXT-001             | Encoding path segments comes before rendering boundaries.         |
| DEBUG-039            | SYS-002              | A latency budget informs later load balancing.                    |
| DEBUG-036            | SYS-002              | Database capacity informs later traffic distribution.             |

## Reading review

The web reader returned titled documents for all 106 distinct module URLs in the checkpoint. The reviewed syllabus below has 154 reading assignments across 130 distinct destinations. All 130 opened in the web reader. The review checked publisher and subject, including the relevant chapter of the operating systems PDF. This is point-in-time evidence from a reader that can use cached documents. It does not verify live HTTP status, regional access, assistive technology compatibility or republication rights. Orbit links to publishers for further reading and supplies its own explanations and scenarios. No question bank, article text, implementation or publisher artwork was imported.

The installed Next.js 16.5.2 guides under `node_modules/next/dist/docs/app` supplied the version check for [async request APIs](https://nextjs.org/docs/app/guides/upgrading/version-16), [migration](https://nextjs.org/docs/app/guides/migrating/app-router-migration), [fetch defaults](https://nextjs.org/docs/app/guides/caching-without-cache-components) and [tag revalidation](https://nextjs.org/docs/app/getting-started/revalidating). Use current version guidance for caching when an older migration example assumes a different default. Coding exercises use JavaScript. Data-structure references in other languages explain concepts.

[Inventory tests](../../tests/curriculum.test.ts) compare every module ID, level, duration, topic, prerequisite, activity ID and reading destination below with the app. Update both after reviewing a change.

## JavaScript (`javascript`)

| Module           | Level        | Min | Topics                                                                     | Review first             | Activities                                                      | Further reading                                                                        |
| ---------------- | ------------ | --- | -------------------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `js-values`      | Beginner     | 25  | Variables, Types, Coercion, Equality, Scope, Hoisting, Temporal dead zones | —                        | DEBUG-007, DEBUG-008, DEBUG-010                                 | [Grammar and types][r1] · [Equality comparisons and sameness][r2] · [let][r3]          |
| `js-functions`   | Beginner     | 25  | Functions, Closures, Execution contexts, this, Binding, Prototypes         | js-values                | JS-002, EXP-004, DEBUG-011                                      | [Closures][r4] · [Inheritance and the prototype chain][r5] · [this][r6]                |
| `js-data`        | Beginner     | 30  | Objects, Arrays, Collections, Immutability, Data transformation            | js-functions             | DEBUG-009, DEBUG-015, DEBUG-014, EXP-013                        | [Indexed collections][r7] · [Working with objects][r8] · [Keyed collections][r9]       |
| `js-async`       | Intermediate | 60  | Promises, Event loops, Asynchronous programming, Concurrency               | js-functions             | JS-001, JS-003, DEBUG-012, DEBUG-013, EXP-005, EXP-006, EXP-008 | [JavaScript execution model][r10] · [Using promises][r11]                              |
| `js-browser`     | Intermediate | 20  | DOM, Events, Browser storage, Networking, Browser rendering                | js-async                 | EXP-007, EXP-012                                                | [Populating the page: how browsers work][r12] · [Web Storage API][r13]                 |
| `js-runtime`     | Intermediate | 20  | Modules, Iterators, Generators, Memory management, Garbage collection      | js-data, js-functions    | —                                                               | [JavaScript modules][r14] · [Iterators and generators][r15] · [Memory management][r16] |
| `js-performance` | Advanced     | 20  | Debouncing, Throttling, Polyfills, Caching, Performance optimisation       | js-browser, js-data      | EXP-009, DEBUG-016, EXP-011                                     | [Debounce][r17] · [HTTP caching][r18] · [Polyfill][r19]                                |
| `js-utilities`   | Advanced     | 15  | Utility implementation, Error handling, Testing, Browser architecture      | js-performance           | EXP-010                                                         | [Control flow and error handling][r20] · [Promise.race()][r21]                         |
| `js-interviews`  | Senior       | 125 | Concurrency limiter, Cancellable request manager, LRU cache                | js-utilities, js-runtime | INT-001, INT-002, INT-003                                       | [Using promises][r11] · [AbortController][r22]                                         |

## React (`react`)

| Module               | Level        | Min | Topics                                                                      | Review first                     | Activities                                                   | Further reading                                                                   |
| -------------------- | ------------ | --- | --------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `react-components`   | Beginner     | 10  | JSX, Components, Props, Events, Composition                                 | —                                | DEBUG-023                                                    | [Describing the UI][r23] · [Conditional Rendering][r24]                           |
| `react-state`        | Beginner     | 45  | State, Batching, Reconciliation, Keys, Rendering                            | react-components                 | REACT-001, EXP-014, DEBUG-018, EXP-019, EXP-018, DEBUG-017   | [Queueing a Series of State Updates][r25] · [Preserving and Resetting State][r26] |
| `react-forms`        | Beginner     | 20  | Forms, Validation, Controlled components, Uncontrolled components           | react-state                      | EXP-020, DEBUG-022                                           | [&lt;input&gt;][r27] · [Sharing State Between Components][r28]                    |
| `react-hooks`        | Intermediate | 50  | Hooks, Effects, Cleanup, Refs, Custom hooks                                 | react-state                      | REACT-002, EXP-015, DEBUG-001, DEBUG-002, EXP-022, DEBUG-020 | [Escape Hatches][r29] · [Reusing Logic with Custom Hooks][r30]                    |
| `react-architecture` | Intermediate | 20  | Context, Reducers, External stores, State architecture                      | react-hooks                      | EXP-021, DEBUG-021                                           | [Scaling Up with Reducer and Context][r31] · [useSyncExternalStore][r32]          |
| `react-concurrency`  | Intermediate | 15  | Suspense, Transitions, Optimistic updates, Concurrent rendering             | react-architecture               | EXP-023                                                      | [useTransition][r33] · [useOptimistic][r34] · [&lt;Suspense&gt;][r35]             |
| `react-performance`  | Advanced     | 40  | Performance profiling, Memoisation, Virtualisation                          | react-hooks                      | REACT-003, EXP-016, DEBUG-019, EXP-017, DEBUG-024            | [&lt;Profiler&gt;][r36] · [Virtualize large lists with react-window][r37]         |
| `react-quality`      | Advanced     | 20  | Accessibility, Component testing, Error recovery, Reusable component design | react-forms, react-hooks         | —                                                            | [React Testing Library][r38] · [Patterns][r39]                                    |
| `react-design`       | Advanced     | 30  | Machine coding, Frontend system design                                      | react-quality, react-performance | —                                                            | [Thinking in React][r40] · [The RADIO Framework][r41]                             |
| `react-interviews`   | Senior       | 155 | Accessible autocomplete, Virtualised product grid, Optimistic shopping cart | react-design, react-concurrency  | INT-004, INT-005, INT-006                                    | [Combobox Pattern][r42] · [useOptimistic][r34]                                    |

## Next.js (`nextjs`)

| Module            | Level        | Min | Topics                                                                     | Review first                              | Activities                                                                  | Further reading                                                                                                                                           |
| ----------------- | ------------ | --- | -------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `next-routes`     | Beginner     | 15  | App Router, Layouts, Navigation, Dynamic routes, Pages Router migration    | —                                         | DEBUG-031                                                                   | [Layouts and Pages][r43] · [How to migrate from Pages to the App Router][r44]                                                                             |
| `next-render`     | Beginner     | 55  | Server Components, Client Components, Rendering, Hydration                 | next-routes                               | NEXT-001, NEXT-002, DEBUG-025, DEBUG-030, EXP-030, EXP-032, DEBUG-004       | [Server and Client Components][r45] · [Text content does not match server-rendered HTML][r46]                                                             |
| `next-stream`     | Intermediate | 65  | Data fetching, Streaming, Suspense, Parallel requests                      | next-render                               | NEXT-003, EXP-025, EXP-024, EXP-027, EXP-026, EXP-033, DEBUG-026, DEBUG-027 | [Fetching Data][r47] · [loading.js][r48]                                                                                                                  |
| `next-search`     | Intermediate | 15  | URL state, Search, Filtering, Pagination                                   | next-routes                               | DEBUG-028                                                                   | [Adding Search and Pagination][r49] · [page.js][r50] · [useSearchParams][r51]                                                                             |
| `next-writes`     | Intermediate | 15  | Server Actions, Route Handlers, Mutation validation                        | next-render                               | DEBUG-032                                                                   | [How to create forms with Server Actions][r52] · [Route Handlers][r53]                                                                                    |
| `next-cache`      | Intermediate | 30  | Caching, Revalidation, Invalidation strategies                             | next-stream, next-writes                  | EXP-028, DEBUG-029, EXP-031, DEBUG-033                                      | [Caching and Revalidating (Previous Model)][r54] · [Revalidating][r55]                                                                                    |
| `next-access`     | Advanced     | 20  | Authentication, Authorisation, Protected data                              | next-writes                               | —                                                                           | [How to implement authentication in Next.js][r56] · [How to upgrade to version 16][r57]                                                                   |
| `next-discovery`  | Advanced     | 20  | Metadata, SEO, Images, Internationalisation, Accessibility                 | next-routes, next-render                  | —                                                                           | [Metadata and OG images][r58] · [Image Optimization][r59] · [Internationalization][r60]                                                                   |
| `next-production` | Advanced     | 20  | Error handling, Testing, Deployment, Production performance                | next-cache, next-discovery                | EXP-029                                                                     | [How to optimize your Next.js application for production][r61] · [How to create a static export of your Next.js application][r62] · [Error Handling][r63] |
| `next-interviews` | Senior       | 145 | URL-driven catalogue, Protected order updates, Cache invalidation strategy | next-search, next-production, next-access | INT-007, INT-008, INT-009                                                   | [How to implement authentication in Next.js][r56] · [Caching and Revalidating (Previous Model)][r54]                                                      |

## Full-Stack (`full-stack`)

| Module              | Level        | Min | Topics                                                                     | Review first                 | Activities                                      | Further reading                                                                                 |
| ------------------- | ------------ | --- | -------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `full-request`      | Beginner     | 30  | Browser-to-database request lifecycle, Network latency, Response rendering | —                            | EXP-046, EXP-002                                | [Client-server overview][r64] · [Round Trip Time (RTT)][r65]                                    |
| `full-node`         | Beginner     | 20  | Node.js internals, Express, Middleware, Asynchronous I/O                   | full-request                 | —                                               | [The Node.js Event Loop][r66] · [Using middleware][r67]                                         |
| `full-contracts`    | Beginner     | 25  | REST, GraphQL, HTTP contracts, Validation, Error handling                  | full-node                    | DEBUG-049, DEBUG-048                            | [Web API Design Best Practices][r68] · [Queries][r69]                                           |
| `full-data`         | Intermediate | 20  | Relational databases, Document databases, Data modelling, Indexing         | full-contracts               | DEBUG-047, DEBUG-046                            | [Data Modeling in MongoDB][r70] · [Indexes][r71]                                                |
| `full-transactions` | Intermediate | 35  | SQL joins, Aggregation, Transactions, Concurrency                          | full-data                    | DEBUG-045, EXP-048, DEBUG-042, DEBUG-050        | [Transactions][r72] · [Joins Between Tables][r73] · [Aggregate Functions][r74]                  |
| `full-security`     | Intermediate | 20  | Authentication, Sessions, Permissions, Application security                | full-contracts               | —                                               | [How to implement authentication in Next.js][r56] · [Cross-Origin Resource Sharing (CORS)][r75] |
| `full-events`       | Advanced     | 45  | Caching, Background jobs, Queues, WebSockets, Real-time updates            | full-transactions            | EXP-044, EXP-045, DEBUG-044, EXP-049, EXP-050   | [Queue-Based Load Leveling pattern][r76] · [WebSocket API (WebSockets)][r77]                    |
| `full-operations`   | Advanced     | 20  | Testing, Logging, Monitoring, CI/CD, Containers, Deployment                | full-contracts, full-data    | —                                               | [Testing the backend][r78] · [Understanding GitHub Actions][r79]                                |
| `full-features`     | Advanced     | 60  | End-to-end feature development, Production debugging                       | full-events, full-operations | DEBUG-003, DEBUG-043, EXP-047, EXP-001, EXP-003 | [Effective Troubleshooting][r80] · [Monitoring Distributed Systems][r81]                        |
| `full-interviews`   | Senior       | 170 | Inventory API, Idempotent checkout, Real-time order tracking               | full-features, full-security | INT-010, INT-011, INT-012                       | [Web API Design Best Practices][r68] · [Publisher-Subscriber pattern][r82]                      |

## System Design (`system-design`)

| Module                | Level        | Min | Topics                                                                               | Review first                           | Activities                                                                                                                                    | Further reading                                                                |
| --------------------- | ------------ | --- | ------------------------------------------------------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `system-requirements` | Beginner     | 15  | Requirements gathering, Capacity estimation, Performance budgets                     | —                                      | DEBUG-039                                                                                                                                     | [Service Level Objectives][r83] · [Introduction][r84]                          |
| `system-data`         | Beginner     | 15  | API design, Database selection, Modelling, Indexing                                  | system-requirements                    | DEBUG-036                                                                                                                                     | [Web API Design Best Practices][r68] · [Indexes][r71]                          |
| `system-traffic`      | Intermediate | 120 | Load balancing, Caching, CDNs, Rate limiting                                         | system-data                            | SYS-001, EXP-034, EXP-036, EXP-035, DEBUG-005, DEBUG-034, DEBUG-041, SYS-002, EXP-037, EXP-039, SYS-003, DEBUG-035, EXP-040, EXP-041, EXP-042 | [Cache-Aside pattern][r85] · [Handling Overload][r86]                          |
| `system-partitions`   | Intermediate | 25  | Replication, Partitioning, Sharding, Consistent hashing                              | system-data                            | —                                                                                                                                             | [Sharding pattern][r87] · [Dynamo][r88]                                        |
| `system-consistency`  | Intermediate | 25  | CAP, Consistency guarantees, Distributed transactions                                | system-partitions                      | —                                                                                                                                             | [Saga design pattern][r89] · [System Design Primer][r90]                       |
| `system-messages`     | Intermediate | 15  | Messaging, Event-driven architecture, Idempotency, Delivery guarantees               | system-traffic                         | DEBUG-038                                                                                                                                     | [Publisher-Subscriber pattern][r82] · [Queue-Based Load Leveling pattern][r76] |
| `system-services`     | Advanced     | 20  | Microservices, Monoliths, Service discovery, Failure isolation                       | system-messages                        | DEBUG-037, DEBUG-006                                                                                                                          | [Microservices architecture style][r91] · [Circuit Breaker pattern][r92]       |
| `system-reliability`  | Advanced     | 30  | Reliability, Observability, Disaster recovery, Cost optimisation                     | system-services                        | EXP-038, DEBUG-040, EXP-043                                                                                                                   | [Monitoring Distributed Systems][r81] · [Addressing Cascading Failures][r93]   |
| `system-objects`      | Advanced     | 25  | Low-level design, SOLID principles, Design patterns                                  | system-data                            | —                                                                                                                                             | [Architectural principles][r94] · [Design Patterns][r95]                       |
| `system-architecture` | Advanced     | 35  | Frontend architecture, High-level design interviews                                  | system-reliability, system-consistency | —                                                                                                                                             | [System Design Primer][r90] · [The RADIO Framework][r41]                       |
| `system-interviews`   | Senior       | 175 | Product search architecture, Flash-sale infrastructure, Distributed order processing | system-architecture, system-objects    | INT-013, INT-014, INT-015                                                                                                                     | [Handling Overload][r86] · [Saga design pattern][r89]                          |

## Coding & DSA (`dsa`)

| Module             | Level        | Min | Topics                                                                                    | Review first                 | Activities                | Further reading                                                                         |
| ------------------ | ------------ | --- | ----------------------------------------------------------------------------------------- | ---------------------------- | ------------------------- | --------------------------------------------------------------------------------------- |
| `dsa-complexity`   | Beginner     | 20  | Time complexity, Space complexity, Mathematical fundamentals, Recursion                   | —                            | —                         | [Time Complexity][r96] · [Introduction to Algorithms][r97]                              |
| `dsa-collections`  | Beginner     | 20  | Arrays, Strings, Matrices, Hashing, Frequency counting                                    | dsa-complexity               | —                         | [Hash Tables][r98] · [Array-Based Lists][r99]                                           |
| `dsa-search`       | Beginner     | 25  | Sorting, Binary search, Intervals, Searching techniques                                   | dsa-collections              | —                         | [Binary Search][r100] · [Array.prototype.sort()][r101]                                  |
| `dsa-windows`      | Intermediate | 25  | Two pointers, Sliding windows, Prefix sums, Difference arrays                             | dsa-search                   | —                         | [Two Pointers][r102] · [Introduction to Prefix Sums][r103]                              |
| `dsa-linear`       | Intermediate | 20  | Linked lists, Stacks, Queues, Deques                                                      | dsa-collections              | —                         | [Linked Lists][r104] · [Array-Based Lists][r99]                                         |
| `dsa-trees`        | Intermediate | 30  | Trees, Binary search trees, Heaps, Tries                                                  | dsa-linear, dsa-search       | —                         | [Binary Trees][r105] · [Heaps][r106]                                                    |
| `dsa-graphs`       | Intermediate | 35  | Graph traversal, Shortest paths, Topological sorting, Union-find                          | dsa-linear                   | —                         | [Breadth First Search][r107] · [Topological Sorting][r108] · [Disjoint Set Union][r109] |
| `dsa-strategies`   | Advanced     | 35  | Greedy algorithms, Backtracking, Dynamic programming, Bit manipulation                    | dsa-complexity, dsa-trees    | —                         | [Introduction to Dynamic Programming][r110] · [Bit manipulation][r111]                  |
| `dsa-optimisation` | Advanced     | 30  | Advanced data structures, Algorithm selection, Optimisation, Fenwick trees, Segment trees | dsa-windows, dsa-strategies  | —                         | [Fenwick Tree][r112] · [Segment Tree][r113]                                             |
| `dsa-interviews`   | Senior       | 120 | Rolling-window maximum, Top-K products, Delivery dependency graph                         | dsa-graphs, dsa-optimisation | INT-016, INT-017, INT-018 | [Time Complexity][r96] · [Introduction to Algorithms][r97]                              |

## CS Foundations (`cs`)

| Module           | Level        | Min | Topics                                                                               | Review first            | Activities                | Further reading                                                                                                                                               |
| ---------------- | ------------ | --- | ------------------------------------------------------------------------------------ | ----------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cs-os`          | Beginner     | 35  | Processes, Threads, Scheduling, Memory, Virtual memory, Synchronisation, Deadlocks   | —                       | —                         | [Operating Systems: Three Easy Pieces][r114] · [Concurrency: An Introduction (PDF)][r115]                                                                     |
| `cs-networks`    | Beginner     | 30  | TCP/IP, UDP, DNS, HTTP, HTTPS, TLS, WebSockets, Proxies                              | cs-os                   | —                         | [Overview of HTTP][r116] · [WebSocket API (WebSockets)][r77] · [TCP][r117] · [UDP (User Datagram Protocol)][r118]                                             |
| `cs-dbms`        | Intermediate | 35  | DBMS, Keys, Normalisation, Indexes, ACID, Isolation, Locking, Query optimisation     | cs-os                   | —                         | [Concurrency Control][r119] · [Using EXPLAIN][r120] · [Constraints][r121]                                                                                     |
| `cs-sql`         | Intermediate | 35  | SQL queries, Joins, Subqueries, CTEs, Window functions, Transactions                 | cs-dbms                 | —                         | [Joins Between Tables][r73] · [WITH Queries (Common Table Expressions)][r122] · [Window Functions][r123] · [Subquery Expressions][r124] · [Transactions][r72] |
| `cs-oop`         | Intermediate | 25  | OOP, Encapsulation, Polymorphism, Inheritance, Composition, SOLID, Design patterns   | cs-os                   | —                         | [Object-Oriented Programming Concepts][r125] · [Design Patterns][r95]                                                                                         |
| `cs-web`         | Intermediate | 25  | Semantic HTML, CSS, Responsive layouts, Accessibility, Browser internals             | cs-networks             | —                         | [Core learning modules][r126] · [Populating the page: how browsers work][r12]                                                                                 |
| `cs-engineering` | Advanced     | 30  | Git, Testing strategies, Security, Software lifecycle, Performance analysis          | cs-web, cs-sql, cs-oop  | —                         | [Pro Git][r127] · [Testing for Reliability][r128]                                                                                                             |
| `cs-interviews`  | Senior       | 135 | SQL sales analytics, Transaction isolation failures, Concurrent reservation deadlock | cs-engineering, cs-dbms | INT-019, INT-020, INT-021 | [Transaction Isolation][r129] · [Explicit Locking][r130] · [Window Functions][r123]                                                                           |

[r1]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types
[r2]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness
[r3]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let
[r4]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures
[r5]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain
[r6]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
[r7]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections
[r8]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
[r9]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections
[r10]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
[r11]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
[r12]: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work
[r13]: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
[r14]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
[r15]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators
[r16]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management
[r17]: https://developer.mozilla.org/en-US/docs/Glossary/Debounce
[r18]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
[r19]: https://developer.mozilla.org/en-US/docs/Glossary/Polyfill
[r20]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling
[r21]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race
[r22]: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
[r23]: https://react.dev/learn/describing-the-ui
[r24]: https://react.dev/learn/conditional-rendering
[r25]: https://react.dev/learn/queueing-a-series-of-state-updates
[r26]: https://react.dev/learn/preserving-and-resetting-state
[r27]: https://react.dev/reference/react-dom/components/input
[r28]: https://react.dev/learn/sharing-state-between-components
[r29]: https://react.dev/learn/escape-hatches
[r30]: https://react.dev/learn/reusing-logic-with-custom-hooks
[r31]: https://react.dev/learn/scaling-up-with-reducer-and-context
[r32]: https://react.dev/reference/react/useSyncExternalStore
[r33]: https://react.dev/reference/react/useTransition
[r34]: https://react.dev/reference/react/useOptimistic
[r35]: https://react.dev/reference/react/Suspense
[r36]: https://react.dev/reference/react/Profiler
[r37]: https://web.dev/articles/virtualize-long-lists-react-window
[r38]: https://testing-library.com/docs/react-testing-library/intro/
[r39]: https://www.w3.org/WAI/ARIA/apg/patterns/
[r40]: https://react.dev/learn/thinking-in-react
[r41]: https://www.greatfrontend.com/front-end-system-design-playbook/framework
[r42]: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
[r43]: https://nextjs.org/docs/app/getting-started/layouts-and-pages
[r44]: https://nextjs.org/docs/app/guides/migrating/app-router-migration
[r45]: https://nextjs.org/docs/app/getting-started/server-and-client-components
[r46]: https://nextjs.org/docs/messages/react-hydration-error
[r47]: https://nextjs.org/docs/app/getting-started/fetching-data
[r48]: https://nextjs.org/docs/app/api-reference/file-conventions/loading
[r49]: https://nextjs.org/learn/dashboard-app/adding-search-and-pagination
[r50]: https://nextjs.org/docs/app/api-reference/file-conventions/page
[r51]: https://nextjs.org/docs/app/api-reference/functions/use-search-params
[r52]: https://nextjs.org/docs/app/guides/forms
[r53]: https://nextjs.org/docs/app/getting-started/route-handlers
[r54]: https://nextjs.org/docs/app/guides/caching-without-cache-components
[r55]: https://nextjs.org/docs/app/getting-started/revalidating
[r56]: https://nextjs.org/docs/app/guides/authentication
[r57]: https://nextjs.org/docs/app/guides/upgrading/version-16
[r58]: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
[r59]: https://nextjs.org/docs/app/getting-started/images
[r60]: https://nextjs.org/docs/app/guides/internationalization
[r61]: https://nextjs.org/docs/app/guides/production-checklist
[r62]: https://nextjs.org/docs/app/guides/static-exports
[r63]: https://nextjs.org/docs/app/getting-started/error-handling
[r64]: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview
[r65]: https://developer.mozilla.org/en-US/docs/Glossary/Round_Trip_Time
[r66]: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
[r67]: https://expressjs.com/en/guide/using-middleware/
[r68]: https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
[r69]: https://graphql.org/learn/queries/
[r70]: https://www.mongodb.com/docs/manual/data-modeling/
[r71]: https://www.postgresql.org/docs/current/indexes.html
[r72]: https://www.postgresql.org/docs/current/tutorial-transactions.html
[r73]: https://www.postgresql.org/docs/current/tutorial-join.html
[r74]: https://www.postgresql.org/docs/current/tutorial-agg.html
[r75]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
[r76]: https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
[r77]: https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API
[r78]: https://fullstackopen.com/en/part4/testing_the_backend/
[r79]: https://docs.github.com/en/actions/get-started/understand-github-actions
[r80]: https://sre.google/sre-book/effective-troubleshooting/
[r81]: https://sre.google/sre-book/monitoring-distributed-systems/
[r82]: https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber
[r83]: https://sre.google/sre-book/service-level-objectives/
[r84]: https://sre.google/sre-book/introduction/
[r85]: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
[r86]: https://sre.google/sre-book/handling-overload/
[r87]: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
[r88]: https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html
[r89]: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
[r90]: https://github.com/donnemartin/system-design-primer
[r91]: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices
[r92]: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
[r93]: https://sre.google/sre-book/addressing-cascading-failures/
[r94]: https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles
[r95]: https://refactoring.guru/design-patterns
[r96]: https://usaco.guide/bronze/time-comp
[r97]: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
[r98]: https://opendatastructures.org/ods-java/5_Hash_Tables.html
[r99]: https://opendatastructures.org/ods-java/2_Array_Based_Lists.html
[r100]: https://cp-algorithms.com/num_methods/binary_search.html
[r101]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
[r102]: https://usaco.guide/silver/two-pointers
[r103]: https://usaco.guide/silver/prefix-sums
[r104]: https://opendatastructures.org/ods-java/3_Linked_Lists.html
[r105]: https://opendatastructures.org/ods-java/6_Binary_Trees.html
[r106]: https://opendatastructures.org/ods-java/10_Heaps.html
[r107]: https://cp-algorithms.com/graph/breadth-first-search.html
[r108]: https://cp-algorithms.com/graph/topological-sort.html
[r109]: https://cp-algorithms.com/data_structures/disjoint_set_union.html
[r110]: https://cp-algorithms.com/dynamic_programming/intro-to-dp.html
[r111]: https://cp-algorithms.com/algebra/bit-manipulation.html
[r112]: https://cp-algorithms.com/data_structures/fenwick.html
[r113]: https://cp-algorithms.com/data_structures/segment_tree.html
[r114]: https://pages.cs.wisc.edu/~remzi/OSTEP/
[r115]: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf
[r116]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
[r117]: https://developer.mozilla.org/en-US/docs/Glossary/TCP
[r118]: https://developer.mozilla.org/en-US/docs/Glossary/UDP
[r119]: https://www.postgresql.org/docs/current/mvcc.html
[r120]: https://www.postgresql.org/docs/current/using-explain.html
[r121]: https://www.postgresql.org/docs/current/ddl-constraints.html
[r122]: https://www.postgresql.org/docs/current/queries-with.html
[r123]: https://www.postgresql.org/docs/current/tutorial-window.html
[r124]: https://www.postgresql.org/docs/current/functions-subquery.html
[r125]: https://docs.oracle.com/javase/tutorial/java/concepts/
[r126]: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core
[r127]: https://git-scm.com/book/en/v2
[r128]: https://sre.google/sre-book/testing-reliability/
[r129]: https://www.postgresql.org/docs/current/transaction-iso.html
[r130]: https://www.postgresql.org/docs/current/explicit-locking.html
