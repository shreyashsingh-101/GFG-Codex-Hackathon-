export type Article = {
  title: string;
  publisher: string;
  url: string;
};

export type Source = Article & {
  role: "reference" | "further" | "adapted";
};

export function readings(reference: Article, further: Article): Source[] {
  return [
    { ...reference, role: "reference" },
    { ...further, role: "further" },
  ];
}

// Share publication metadata without inheriting a prerequisite's reading list.
export const articles = {
  microtasks: {
    title: "Using microtasks in JavaScript with queueMicrotask()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide",
  },
  eventLoop: {
    title: "JavaScript execution model",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model",
  },
  closures: {
    title: "Closures",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
  },
  await: {
    title: "await",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
  },
  promises: {
    title: "Using promises",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
  },
  all: {
    title: "Promise.all()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
  },
  allSettled: {
    title: "Promise.allSettled()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
  },
  declaring: {
    title: "let",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
  },
  abort: {
    title: "AbortController: abort() method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort",
  },
  debounce: {
    title: "Debounce",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Debounce",
  },
  timer: {
    title: "Window: setTimeout() method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout",
  },
  clearTimeout: {
    title: "Window: clearTimeout() method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout",
  },
  sets: {
    title: "Set",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
  },
  lowercase: {
    title: "String.prototype.toLowerCase()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase",
  },
  floatingPoint: {
    title: "Number.EPSILON",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON",
  },
  sort: {
    title: "Array.prototype.sort()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
  },
  strings: {
    title: "Less than (<)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than",
  },
  nullish: {
    title: "Nullish coalescing operator (??)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
  },
  or: {
    title: "Logical OR (||)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR",
  },
  parseInt: {
    title: "parseInt()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt",
  },
  number: {
    title: "Number",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number",
  },
  shallow: {
    title: "Shallow copy",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy",
  },
  spread: {
    title: "Spread syntax (...)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
  },
  and: {
    title: "Logical AND (&&)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND",
  },
  getAll: {
    title: "URLSearchParams: getAll() method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll",
  },
  segment: {
    title: "encodeURIComponent()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent",
  },
  httpCache: {
    title: "HTTP caching",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  },
  ifMatch: {
    title: "If-Match header",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match",
  },
  failedPrecondition: {
    title: "412 Precondition Failed",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/412",
  },
  retryAfter: {
    title: "Retry-After header",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After",
  },
  jsonPatch: {
    title: "PATCH request method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH",
  },
  timing: {
    title: "Round Trip Time (RTT)",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Round_Trip_Time",
  },
  race: {
    title: "Promise.race()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
  },
  snapshot: {
    title: "State as a Snapshot",
    publisher: "React",
    url: "https://react.dev/learn/state-as-a-snapshot",
  },
  queue: {
    title: "Queueing a Series of State Updates",
    publisher: "React",
    url: "https://react.dev/learn/queueing-a-series-of-state-updates",
  },
  state: {
    title: "useState",
    publisher: "React",
    url: "https://react.dev/reference/react/useState",
  },
  effect: {
    title: "useEffect",
    publisher: "React",
    url: "https://react.dev/reference/react/useEffect",
  },
  sync: {
    title: "Synchronizing with Effects",
    publisher: "React",
    url: "https://react.dev/learn/synchronizing-with-effects",
  },
  derive: {
    title: "You Might Not Need an Effect",
    publisher: "React",
    url: "https://react.dev/learn/you-might-not-need-an-effect",
  },
  deps: {
    title: "Removing Effect Dependencies",
    publisher: "React",
    url: "https://react.dev/learn/removing-effect-dependencies",
  },
  memo: {
    title: "memo",
    publisher: "React",
    url: "https://react.dev/reference/react/memo",
  },
  memoValue: {
    title: "useMemo",
    publisher: "React",
    url: "https://react.dev/reference/react/useMemo",
  },
  callback: {
    title: "useCallback",
    publisher: "React",
    url: "https://react.dev/reference/react/useCallback",
  },
  identity: {
    title: "Preserving and Resetting State",
    publisher: "React",
    url: "https://react.dev/learn/preserving-and-resetting-state",
  },
  keys: {
    title: "Rendering Lists",
    publisher: "React",
    url: "https://react.dev/learn/rendering-lists",
  },
  reset: {
    title: "Managing State",
    publisher: "React",
    url: "https://react.dev/learn/managing-state",
  },
  arrays: {
    title: "Updating Arrays in State",
    publisher: "React",
    url: "https://react.dev/learn/updating-arrays-in-state",
  },
  conditional: {
    title: "Conditional Rendering",
    publisher: "React",
    url: "https://react.dev/learn/conditional-rendering",
  },
  optimistic: {
    title: "useOptimistic",
    publisher: "React",
    url: "https://react.dev/reference/react/useOptimistic",
  },
  boundary: {
    title: "'use client'",
    publisher: "React",
    url: "https://react.dev/reference/rsc/use-client",
  },
  suspense: {
    title: "<Suspense>",
    publisher: "React",
    url: "https://react.dev/reference/react/Suspense",
  },
  hydrate: {
    title: "hydrateRoot",
    publisher: "React",
    url: "https://react.dev/reference/react-dom/client/hydrateRoot",
  },
  components: {
    title: "Server and Client Components",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
  },
  streaming: {
    title: "Fetching Data",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/getting-started/fetching-data",
  },
  isr: {
    title: "How to implement Incremental Static Regeneration (ISR)",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
  },
  loading: {
    title: "loading.js",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
  },
  lazy: {
    title: "How to lazy load Client Components and libraries",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/guides/lazy-loading",
  },
  hydration: {
    title: "Text content does not match server-rendered HTML",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/messages/react-hydration-error",
  },
  searchParams: {
    title: "useSearchParams",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/functions/use-search-params",
  },
  path: {
    title: "Dynamic Route Segments",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
  },
  route: {
    title: "Route Handlers",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/getting-started/route-handlers",
  },
  cache: {
    title: "Caching",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/getting-started/caching",
  },
  cacheKey: {
    title: "use cache",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/directives/use-cache",
  },
  revalidate: {
    title: "revalidatePath",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/functions/revalidatePath",
  },
  client: {
    title: "use client",
    publisher: "Next.js",
    url: "https://nextjs.org/docs/app/api-reference/directives/use-client",
  },
  longTasks: {
    title: "Optimize long tasks",
    publisher: "web.dev",
    url: "https://web.dev/articles/optimize-long-tasks?hl=en",
  },
  rendering: {
    title: "Rendering on the web",
    publisher: "web.dev",
    url: "https://web.dev/articles/rendering-on-the-web?hl=en",
  },
  aside: {
    title: "Cache-Aside pattern",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
  },
  queueLoad: {
    title: "Queue-Based Load Leveling pattern",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling",
  },
  retry: {
    title: "Retry pattern",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry",
  },
  throttling: {
    title: "Throttling pattern",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling",
  },
  rate: {
    title: "Rate limiting middleware in ASP.NET Core",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit?view=aspnetcore-10.0",
  },
  hybrid: {
    title: "HybridCache library in ASP.NET Core",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid?view=aspnetcore-10.0",
  },
  nplus: {
    title: "Efficient Querying",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying",
  },
  pagination: {
    title: "Pagination",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/ef/core/querying/pagination",
  },
  cacheGuide: {
    title: "Caching guidance",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching",
  },
  pool: {
    title: "SQL Server connection pooling (ADO.NET)",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-connection-pooling",
  },
  backoff: {
    title: "Timeouts, retries, and backoff with jitter",
    publisher: "Amazon Web Services",
    url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
  },
  queueBurst: {
    title: "Avoiding insurmountable queue backlogs",
    publisher: "Amazon Web Services",
    url: "https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs",
  },
  cacheRead: {
    title: "Caching challenges and strategies",
    publisher: "Amazon Web Services",
    url: "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies",
  },
  zones: {
    title: "Static stability using Availability Zones",
    publisher: "Amazon Web Services",
    url: "https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones",
  },
  shadows: {
    title: "Device Shadow service documents",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/iot/latest/developerguide/device-shadow-document.html",
  },
  idempotent: {
    title: "Transactional outbox pattern",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html",
  },
  tokens: {
    title:
      "Throttle requests to your REST APIs for better throughput in API Gateway",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html",
  },
  capacity: {
    title: "REL11-BP05 Use static stability to prevent bimodal behavior",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html",
  },
  redelivery: {
    title: "Amazon SQS at-least-once delivery",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html",
  },
  version: {
    title: "AWS IoT Device Shadow service",
    publisher: "Amazon Web Services",
    url: "https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html",
  },
  isolation: {
    title: "Transaction Isolation",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/transaction-iso.html",
  },
  update: {
    title: "UPDATE",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/sql-update.html",
  },
  limits: {
    title: "Connections and Authentication",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/runtime-config-connection.html",
  },
  offset: {
    title: "LIMIT and OFFSET",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/queries-limit.html",
  },
  constraints: {
    title: "Constraints",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/ddl-constraints.html",
  },
  percentDisc: {
    title: "Aggregate Functions",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/functions-aggregate.html",
  },
  overload: {
    title: "Handling Overload",
    publisher: "Google SRE",
    url: "https://sre.google/sre-book/handling-overload/",
  },
  loadBalancing: {
    title: "Load Balancing in the Datacenter",
    publisher: "Google SRE",
    url: "https://sre.google/sre-book/load-balancing-datacenter/",
  },
  slo: {
    title: "Service Level Objectives",
    publisher: "Google SRE",
    url: "https://sre.google/sre-book/service-level-objectives/",
  },
  lru: {
    title: "Key eviction",
    publisher: "Redis",
    url: "https://redis.io/docs/latest/develop/reference/eviction/",
  },
  mergePatch: {
    title: "RFC 7396 — JSON Merge Patch",
    publisher: "RFC Editor",
    url: "https://www.rfc-editor.org/rfc/rfc7396.html",
  },
  nginx: {
    title: "Using nginx as HTTP load balancer",
    publisher: "NGINX",
    url: "https://nginx.org/en/docs/http/load_balancing.html",
  },
  currency: {
    title: "Supported currencies",
    publisher: "Stripe",
    url: "https://docs.stripe.com/currencies",
  },
  idempotency: {
    title: "Idempotent requests",
    publisher: "Stripe",
    url: "https://docs.stripe.com/api/idempotent_requests",
  },
  singleFlight: {
    title: "singleflight",
    publisher: "Go",
    url: "https://pkg.go.dev/golang.org/x/sync/singleflight",
  },
  dataLoader: {
    title: "DataLoader",
    publisher: "GraphQL",
    url: "https://github.com/graphql/dataloader",
  },
  limit: {
    title: "p-limit",
    publisher: "Sindre Sorhus",
    url: "https://github.com/sindresorhus/p-limit",
  },
  clearInterval: {
    title: "Window: clearInterval() method",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval",
  },
  arrayFrom: {
    title: "Array.from()",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from",
  },
  response: {
    title: "Response: Response() constructor",
    publisher: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/Response",
  },
  database: {
    title: "Busy Database antipattern",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/busy-database/",
  },
  token: {
    title: "Token bucket rate limiter with Redis and Node.js",
    publisher: "Redis",
    url: "https://redis.io/docs/latest/develop/use-cases/rate-limiter/nodejs/",
  },
  workers: {
    title: "ThreadPoolExecutor",
    publisher: "Oracle",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html",
  },
  accessOrder: {
    title: "LinkedHashMap",
    publisher: "Oracle",
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html",
  },
  concurrent: {
    title: "Concurrent Optimistic Updates in React Query",
    publisher: "TkDodo",
    url: "https://tkdodo.eu/blog/concurrent-optimistic-updates-in-react-query",
  },
  optimisticGuide: {
    title: "Optimistic Updates",
    publisher: "TanStack Query",
    url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
  },
  regions: {
    title: "Global network and regions",
    publisher: "Vercel",
    url: "https://vercel.com/docs/regions",
  },
} as const satisfies Record<string, Article>;

type ArticleKey = keyof typeof articles;
export const activityReadings = {
  "JS-001": ["microtasks", "eventLoop"],
  "JS-002": ["closures", "declaring"],
  "JS-003": ["promises", "all"],
  "REACT-001": ["queue", "snapshot"],
  "REACT-002": ["effect", "sync"],
  "REACT-003": ["memo", "memoValue"],
  "NEXT-001": ["components", "boundary"],
  "NEXT-002": ["rendering", "isr"],
  "NEXT-003": ["streaming", "suspense"],
  "SYS-001": ["aside", "cacheGuide"],
  "SYS-002": ["nginx", "loadBalancing"],
  "SYS-003": ["token", "rate"],
  "EXP-001": ["debounce", "singleFlight"],
  "EXP-002": ["streaming", "suspense"],
  "EXP-003": ["isolation", "queueLoad"],
  "EXP-004": ["closures", "declaring"],
  "EXP-005": ["all", "promises"],
  "EXP-006": ["all", "await"],
  "EXP-007": ["longTasks", "eventLoop"],
  "EXP-008": ["limit", "workers"],
  "EXP-009": ["debounce", "timer"],
  "EXP-010": ["backoff", "retry"],
  "EXP-011": ["sets", "lowercase"],
  "EXP-012": ["abort", "race"],
  "EXP-013": ["currency", "floatingPoint"],
  "EXP-014": ["queue", "snapshot"],
  "EXP-015": ["effect", "clearInterval"],
  "EXP-016": ["memo", "memoValue"],
  "EXP-017": ["memo", "callback"],
  "EXP-018": ["keys", "identity"],
  "EXP-019": ["queue", "state"],
  "EXP-020": ["identity", "reset"],
  "EXP-021": ["derive", "queue"],
  "EXP-022": ["deps", "effect"],
  "EXP-023": ["optimistic", "optimisticGuide"],
  "EXP-024": ["streaming", "loading"],
  "EXP-025": ["streaming", "all"],
  "EXP-026": ["suspense", "streaming"],
  "EXP-027": ["suspense", "loading"],
  "EXP-028": ["cache", "httpCache"],
  "EXP-029": ["timing", "regions"],
  "EXP-030": ["components", "lazy"],
  "EXP-031": ["isr", "httpCache"],
  "EXP-032": ["hydrate", "hydration"],
  "EXP-033": ["streaming", "all"],
  "EXP-034": ["aside", "cacheGuide"],
  "EXP-035": ["aside", "cacheRead"],
  "EXP-036": ["cacheGuide", "aside"],
  "EXP-037": ["loadBalancing", "workers"],
  "EXP-038": ["nginx", "zones"],
  "EXP-039": ["workers", "overload"],
  "EXP-040": ["token", "rate"],
  "EXP-041": ["token", "tokens"],
  "EXP-042": ["token", "throttling"],
  "EXP-043": ["database", "aside"],
  "EXP-044": ["singleFlight", "debounce"],
  "EXP-045": ["debounce", "queueLoad"],
  "EXP-046": ["streaming", "timing"],
  "EXP-047": ["queueLoad", "database"],
  "EXP-048": ["isolation", "update"],
  "EXP-049": ["throttling", "queueLoad"],
  "EXP-050": ["queueLoad", "percentDisc"],
  "DEBUG-001": ["snapshot", "state"],
  "DEBUG-002": ["effect", "derive"],
  "DEBUG-003": ["effect", "abort"],
  "DEBUG-004": ["hydration", "hydrate"],
  "DEBUG-005": ["aside", "cacheGuide"],
  "DEBUG-006": ["overload", "aside"],
  "DEBUG-007": ["sort", "strings"],
  "DEBUG-008": ["nullish", "or"],
  "DEBUG-009": ["sets", "arrayFrom"],
  "DEBUG-010": ["parseInt", "number"],
  "DEBUG-011": ["closures", "declaring"],
  "DEBUG-012": ["all", "promises"],
  "DEBUG-013": ["allSettled", "all"],
  "DEBUG-014": ["floatingPoint", "currency"],
  "DEBUG-015": ["shallow", "spread"],
  "DEBUG-016": ["debounce", "clearTimeout"],
  "DEBUG-017": ["keys", "identity"],
  "DEBUG-018": ["queue", "snapshot"],
  "DEBUG-019": ["arrays", "memo"],
  "DEBUG-020": ["deps", "effect"],
  "DEBUG-021": ["memoValue", "derive"],
  "DEBUG-022": ["identity", "reset"],
  "DEBUG-023": ["conditional", "and"],
  "DEBUG-024": ["callback", "memo"],
  "DEBUG-025": ["components", "client"],
  "DEBUG-026": ["streaming", "all"],
  "DEBUG-027": ["suspense", "streaming"],
  "DEBUG-028": ["getAll", "searchParams"],
  "DEBUG-029": ["isr", "revalidate"],
  "DEBUG-030": ["boundary", "components"],
  "DEBUG-031": ["segment", "path"],
  "DEBUG-032": ["route", "response"],
  "DEBUG-033": ["cacheKey", "httpCache"],
  "DEBUG-034": ["hybrid", "singleFlight"],
  "DEBUG-035": ["token", "rate"],
  "DEBUG-036": ["limits", "pool"],
  "DEBUG-037": ["retryAfter", "backoff"],
  "DEBUG-038": ["queueLoad", "queueBurst"],
  "DEBUG-039": ["percentDisc", "slo"],
  "DEBUG-040": ["zones", "capacity"],
  "DEBUG-041": ["lru", "accessOrder"],
  "DEBUG-042": ["idempotency", "constraints"],
  "DEBUG-043": ["optimistic", "concurrent"],
  "DEBUG-044": ["version", "shadows"],
  "DEBUG-045": ["isolation", "update"],
  "DEBUG-046": ["pagination", "offset"],
  "DEBUG-047": ["nplus", "dataLoader"],
  "DEBUG-048": ["ifMatch", "failedPrecondition"],
  "DEBUG-049": ["mergePatch", "jsonPatch"],
  "DEBUG-050": ["idempotent", "redelivery"],
} as const satisfies Record<string, readonly [ArticleKey, ArticleKey]>;

const sources = new Map<string, readonly Source[]>(
  Object.entries(activityReadings).map(([id, [primary, further]]) => [
    id,
    readings(articles[primary], articles[further]),
  ]),
);

export function sourcesFor(id: string): readonly Source[] {
  return sources.get(id) ?? [];
}
