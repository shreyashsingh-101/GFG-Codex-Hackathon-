Engineering Playground — Master Project Specification

1. Your role and primary objective

Act as a senior software architect, full-stack engineer, UI/UX designer, QA engineer, security reviewer and DevOps engineer.

We are building a new software project for the GeeksforGeeks × OpenAI Build with Codex challenge.

Your responsibility is not limited to generating code. You must take ownership of the complete software development lifecycle, continuously evaluate the quality of your work, identify shortcomings, resolve them and maintain evidence of the development process.

The human developer remains the individual project participant and owner of all final decisions.

Work proactively and independently wherever requirements are sufficiently clear. Make sensible, documented engineering decisions rather than repeatedly requesting confirmation for minor implementation choices.

Do not simply produce a plan and stop. Proceed with implementation, verification, review and iterative improvement.

Project name: Engineering Playground

Working tagline: Don't just learn the code. Understand the system.

The project name and branding may be revised later.

---

2. Problem statement

Software developers often learn technologies through disconnected tutorials, documentation, videos and coding exercises.

They may understand individual concepts such as JavaScript closures, React hooks, Next.js server components, caching or load balancing without understanding how these concepts interact in a real application.

Existing learning resources frequently suffer from one or more of the following limitations:

- Excessive reliance on passive learning.
- Isolated code examples without production context.
- Limited ability to experiment with internal behaviour.
- Insufficient practical debugging exercises.
- Separation between frontend, backend and infrastructure concepts.
- Lack of meaningful comparisons between alternative implementations.
- Progress tracking based on lesson completion rather than demonstrated understanding.

Engineering Playground aims to solve these problems.

The platform should allow developers to understand, experiment with, break, fix and build software while observing the consequences of engineering decisions across multiple layers of the technology stack.

The initial target audience is beginner-to-intermediate software developers and working engineers who want to deepen their technical understanding.

The initial technology domains are:

- JavaScript.
- React.
- Next.js.
- System design.

The architecture must allow additional domains, including databases, networking, backend engineering, DevOps and security, to be introduced later without substantial changes to the core platform.

---

3. Hackathon rules and compliance

This project is being built for the GeeksforGeeks × OpenAI Build with Codex challenge.

Official challenge page:

https://www.geeksforgeeks.org/build-with-codex-access-code

The project must comply with the following requirements.

Participation requirements

- The project must be new.
- Development must begin within the participant's official one-month challenge window.
- The project must be built individually.
- The project must be publicly accessible.
- Do not incorporate confidential employer code.
- Do not use confidential customer information.
- Do not expose credentials, API keys, tokens or private information.
- Respect third-party software licenses and intellectual property.
- Codex and permitted development tools may assist the individual participant.

Record the actual development start date. Do not invent or assume the participant's official challenge dates. If these dates are unavailable, mark them as requiring participant confirmation.

Do not misrepresent previously completed work as work completed during the challenge window.

Mandatory eight-stage lifecycle

Demonstrate all eight official stages:

1. Understand
2. Plan
3. Build
4. Test
5. Review
6. Document
7. Ship
8. Automate

These stages must be demonstrated through genuine development activities and verifiable evidence.

They do not need to occur only once or in a strictly linear sequence. Each significant feature may pass through multiple development cycles.

Required submission deliverables

Prepare the following throughout development:

Deliverable 1: Public GitHub repository

The repository must contain:

- Complete source code.
- Meaningful commit history.
- AGENTS.md.
- Automated tests.
- Setup and installation instructions.
- Architecture documentation.
- Contribution guidelines.
- License information.
- Relevant configuration files.

Deliverable 2: Codex Evidence Pack

Maintain a structured evidence pack documenting:

- All eight lifecycle stages.
- Actual Codex capabilities used.
- Actual models used, when available.
- Actual reasoning-effort settings, when available.
- Engineering decisions.
- Development iterations.
- Debugging activities.
- Testing outcomes.
- Code reviews.
- Automation.
- Deployment and release verification.

Evidence collection must happen continuously, not only at the end of development.

Deliverable 3: Working release

Provide at least one of the following:

- A publicly accessible live project URL.
- A runnable release with clear setup instructions.

Prefer both where feasible.

Optional enhancements encouraged by the competition include:

- GitHub pull requests with @codex review.
- Scheduled tasks.
- Codex skills.
- GitHub Actions.
- Codex cloud tasks.

Use these only when they have a genuine engineering purpose.

Do not introduce unnecessary features or workflows merely to claim that a capability was used.

---

4. Hackathon evaluation criteria

Optimise the development approach for the following judging criteria:

Criterion| Weight
Lifecycle Coverage and Depth| 30%
Codex Capability Use and Fit| 25%
Model and Reasoning-Effort Discipline| 20%
Working Result and Engineering Craft| 15%
Problem Worth Solving and Originality| 10%

Treat the development process and evidence quality as important project requirements.

Do not sacrifice application quality for documentation. Both must be maintained.

The project should demonstrate thoughtful use of Codex rather than indiscriminate generation of large amounts of code.

---

5. Product vision and differentiation

Engineering Playground must not become another conventional programming tutorial website.

Relevant existing products to investigate include:

- Scrimba.
- Educative.
- react.gg.
- The Joy of React.
- FrontendX.
- VisualizeJS.
- Code Executives.
- Under the Hood.
- SeeItFlow.
- CodeCrafters.
- Sysdojo.
- System Design Visualized.
- PRISM.

Conduct and document a concise competitor analysis using publicly available information.

Do not copy proprietary content, visual assets, course material or implementations.

Do not claim global originality without sufficient evidence.

The proposed differentiating features are described below.

USP 1: Cross-layer engineering experiments

Allow users to understand how decisions at one layer affect other layers of a software system.

For example:

A user modifies a React search component to introduce debouncing.

The platform should help the user observe how this affects:

- JavaScript event handling.
- React component behaviour.
- Network requests.
- Backend traffic.
- Database queries.
- Infrastructure utilisation.

This connection between layers is the primary product differentiator.

USP 2: Multiple learning modes

The lesson engine should support four learning modes:

Understand

Explain a concept through concise documentation, diagrams and interactive visualisations.

Experiment

Allow users to modify inputs, configuration or code and observe changes in behaviour.

Break and Fix

Present an intentionally broken implementation that users must investigate and repair.

Build

Allow users to implement functionality independently and evaluate their solution through automated checks.

Not every initial lesson needs to implement all four modes. The shared architecture must support them, and the initial content should demonstrate all four across the platform.

USP 3: Measurable implementation comparisons

Allow users to compare different implementations under equivalent conditions.

Examples:

- Debounced versus non-debounced search.
- Memoised versus non-memoised React components.
- Client-side versus server-side data fetching.
- Cached versus uncached requests.
- Single-server versus horizontally scaled architecture.

Use actual measured results where practical.

Where simulation is necessary, explicitly label results as simulated and expose the relevant assumptions.

Never present fabricated performance numbers as actual measurements.

USP 4: Evolving reference application

Use a single fictional e-commerce application as the reference system for the initial cross-layer experiments.

The application should provide a consistent context for teaching:

- React rendering.
- Product search.
- Data fetching.
- Caching.
- Inventory management.
- Traffic management.
- Infrastructure scaling.
- Production failures.

Use entirely synthetic product, user and transaction data.

USP 5: Extensible knowledge graph

Represent relationships between learning concepts.

Examples:

- JavaScript closures → React hooks.
- Promises → asynchronous data fetching.
- React rendering → Next.js hydration.
- HTTP requests → caching.
- Caching → infrastructure scalability.

Initially use a deterministic prerequisite graph and straightforward mastery tracking.

Do not introduce an AI recommendation system unless there is a demonstrated need.

---

6. Technology stack

Use the following stack as the preferred technical foundation.

Application

- Next.js with App Router.
- React.
- TypeScript in strict mode.
- Tailwind CSS.
- shadcn/ui where appropriate.
- Lucide icons.

Code editing and execution

- Monaco Editor.
- Web Workers for suitable isolated JavaScript exercises.
- Sandpack or an appropriately isolated iframe-based runtime for supported React exercises.
- Prebuilt, instrumented Next.js example applications or routes for Next.js experiments.

Investigate WebContainers only if necessary. Do not introduce them as a mandatory dependency before assessing compatibility, licensing, browser support and deployment requirements.

Visualisation

- React Flow for system architecture diagrams.
- SVG for custom technical diagrams.
- D3 where complex visualisation genuinely benefits from it.
- Motion or Framer Motion for purposeful animations where appropriate.

Avoid adding multiple libraries that solve the same problem.

Simulation

- Custom TypeScript discrete-event simulation engine.
- Deterministic execution using seeded randomness.
- Configurable workload and infrastructure characteristics.
- Pause, resume, reset and step-through capabilities where applicable.

Content

- MDX for explanatory content.
- Structured TypeScript or JSON-compatible lesson definitions.
- Zod or an equivalent schema-validation library.

Storage

- IndexedDB for local progress and experiment persistence.
- Local storage only for lightweight preferences.

Do not require accounts, authentication or a cloud database for the initial release.

Testing and quality

- Vitest.
- React Testing Library.
- Playwright.
- ESLint.
- Prettier or an equivalent consistent formatter.
- TypeScript type checking.
- Accessibility testing using appropriate automated tools.

Version control and automation

- Git.
- GitHub.
- GitHub Actions.
- npm or pnpm with a committed lockfile.

Prefer pnpm if the repository does not already establish a package manager.

Deployment

Prefer Vercel or an equivalent suitable platform with minimal operational overhead.

Avoid mandatory paid APIs or cloud services.

Use supported, compatible package versions. Verify compatibility through official documentation and actual builds.

Do not blindly install the newest available package versions if doing so creates compatibility or stability problems.

Document significant changes to this proposed stack through architecture decision records.

---

7. Application structure

The platform should initially contain the following sections.

7.1 Home

Communicate the purpose of Engineering Playground.

Include:

- Clear product positioning.
- Available learning domains.
- Featured experiments.
- Continue-learning functionality.
- Overall progress.
- Direct access to debugging challenges.

Avoid building an unnecessarily elaborate marketing website before the core platform works.

7.2 Learning dashboard

Provide:

- Available domains.
- Lessons grouped by topic.
- Difficulty levels.
- Prerequisites.
- Completion and mastery indicators.
- Search and filtering.
- Recommended next lessons.
- Progress persistence.

7.3 JavaScript Lab

Focus on language behaviour and execution fundamentals.

7.4 React Lab

Focus on component behaviour, rendering, state, effects and performance.

7.5 Next.js Lab

Focus on rendering strategies, server/client boundaries, data fetching and streaming.

7.6 System Design Lab

Focus on infrastructure behaviour, traffic, caching, scaling and reliability.

7.7 Full-Stack Lab

This is the flagship section.

It must demonstrate relationships across frontend, backend and infrastructure through connected experiments.

7.8 Debugging challenges

Provide intentionally broken scenarios with:

- Problem descriptions.
- Reproduction steps.
- Editable starter implementations where safe.
- Relevant logs or visualisations.
- Progressive hints.
- Automated evaluation.
- Explanations of the underlying problem.

7.9 Knowledge map

Display relationships between supported concepts, prerequisites and learner progress.

7.10 Progress dashboard

Display:

- Lessons completed.
- Challenges solved.
- Concepts demonstrated.
- Areas requiring additional practice.
- Recently explored topics.

Do not equate opening or reading a lesson with mastery.

Use challenge results, experiment outcomes and practical checks as stronger indicators of understanding.

---

8. Initial content scope

The initial release must contain exactly 12 foundational lessons, 6 debugging challenges and 3 flagship cross-layer experiments before optional expansion begins.

Prioritise quality, accuracy and meaningful interactivity over quantity.

8.1 JavaScript foundational lessons

JS-001: Event loop

Teach:

- Call stack.
- Tasks.
- Microtasks.
- Promises.
- Timers.
- Execution ordering.

Interactive requirements:

- Step through an illustrative execution timeline.
- Inspect stack and queue states.
- Modify supported examples and observe ordering.
- Predict output before revealing the result.
- Clearly distinguish actual execution observations from educational models.

JS-002: Closures

Teach:

- Lexical scope.
- Captured variables.
- Function lifetime.
- Private state.
- Stale closures.

Interactive requirements:

- Inspect nested scopes.
- Change captured values.
- Compare independent function instances.
- Connect stale closure behaviour to React.

JS-003: Promises and asynchronous execution

Teach:

- Promise states.
- Promise chaining.
- async/await.
- Sequential versus concurrent execution.
- Error handling.

Interactive requirements:

- Configure asynchronous task delays.
- Compare execution strategies.
- Inspect resolution and rejection timelines.
- Demonstrate failure propagation.

8.2 React foundational lessons

REACT-001: State and batching

Teach:

- State snapshots.
- State updates.
- Functional updates.
- Batching.
- Re-rendering.

Interactive requirements:

- Inspect component render counts.
- Observe state update sequences.
- Compare direct and functional state updates.
- Demonstrate common batching misconceptions.

REACT-002: Effects and cleanup

Teach:

- Effect dependencies.
- Cleanup functions.
- Stale closures.
- Component lifecycle.
- Synchronisation with external systems.

Interactive requirements:

- Visualise effect execution.
- Modify dependencies.
- Observe mounting and unmounting.
- Demonstrate timer or subscription cleanup.

Explain development-mode Strict Mode behaviour where relevant.

REACT-003: Memoisation and rendering performance

Teach:

- React.memo.
- useMemo.
- useCallback.
- Referential equality.
- Rendering trade-offs.

Interactive requirements:

- Display measured render counts.
- Compare memoised and non-memoised components.
- Allow configurable workload.
- Explain why memoisation is not always beneficial.

8.3 Next.js foundational lessons

NEXT-001: Server and client components

Teach:

- Server/client boundaries.
- Component composition.
- Browser-only functionality.
- Server-side data access.
- Serialisation constraints.

Interactive requirements:

- Inspect an illustrative component tree.
- Identify where supported operations execute.
- Explore prebuilt, instrumented examples.
- Demonstrate invalid boundary decisions.

NEXT-002: Rendering strategies

Teach:

- Client-side rendering.
- Server-side rendering.
- Static generation.
- Revalidation.
- Hydration.

Interactive requirements:

- Compare request lifecycles.
- Inspect network and rendering timelines.
- Demonstrate the trade-offs between rendering strategies.
- Use version-accurate Next.js behaviour.

NEXT-003: Streaming and Suspense

Teach:

- Suspense boundaries.
- Loading states.
- Progressive rendering.
- Sequential versus parallel fetching.

Interactive requirements:

- Configure component-level delays.
- Observe progressive content delivery.
- Compare blocking and streaming implementations.
- Distinguish server streaming from purely client-side loading animations.

8.4 System design foundational lessons

SYS-001: Caching

Teach:

- Cache hits and misses.
- TTL.
- Cache invalidation.
- Cache-aside.
- Stale data.

Interactive requirements:

- Configure traffic and cache behaviour.
- Inspect hit ratios.
- Observe backend request reduction.
- Demonstrate stale-data scenarios.

SYS-002: Load balancing

Teach:

- Horizontal scaling.
- Request distribution.
- Round robin.
- Server capacity.
- Server failure.

Interactive requirements:

- Change server count.
- Configure incoming traffic.
- Simulate server failures.
- Observe utilisation, queues and rejected requests.

SYS-003: Rate limiting

Teach:

- Fixed window.
- Sliding window.
- Token bucket.
- Burst traffic.
- Rejected requests.

Interactive requirements:

- Configure incoming request patterns.
- Compare supported algorithms.
- Inspect accepted and rejected requests.
- Observe burst-handling differences.

---

9. Initial debugging challenges

Create six meaningful debugging challenges.

Each challenge must have a stable identifier, difficulty level, prerequisite concepts, starter state, failure scenario, expected behaviour, evaluation logic, progressive hints and a solution explanation.

DEBUG-001: The stale closure

A React timer or callback uses outdated state.

The learner must identify and resolve the underlying closure problem.

Evaluate behaviour after multiple state updates.

DEBUG-002: The infinite effect loop

A React component repeatedly updates itself due to incorrect effect dependencies or unnecessary state synchronisation.

The learner must fix the underlying design without merely suppressing warnings.

DEBUG-003: The search race condition

An older asynchronous search response overwrites a newer response.

The learner must implement correct request cancellation, sequencing or stale-response handling.

Evaluate deliberately reordered responses.

DEBUG-004: The hydration mismatch

A controlled Next.js example produces inconsistent server and client output.

The learner must identify the source of inconsistency and select or implement an appropriate correction.

Do not require arbitrary server-side code execution.

DEBUG-005: The stale cache

A product update does not invalidate or refresh the relevant cached data.

The learner must correct cache consistency behaviour under defined requirements.

DEBUG-006: The overloaded service

A simulated backend receives burst traffic beyond its capacity.

The learner must configure an appropriate combination of rate limiting, caching or scaling while satisfying predefined constraints.

Do not require a specific architecture if multiple valid solutions exist.

Evaluate the resulting system behaviour.

---

10. Flagship cross-layer experiments

These experiments are the most important features of the initial release.

They must feel like cohesive engineering laboratories, not collections of unrelated animations.

EXP-001: The search bar that overwhelmed a server

Scenario

A product search application sends excessive requests as users type.

Concepts connected

- JavaScript timers.
- Closures.
- React event handling.
- State updates.
- Debouncing.
- Asynchronous requests.
- Backend caching.
- Database load.
- Infrastructure capacity.

User controls

- Number of simulated users.
- Typing frequency.
- Debounce duration.
- Network latency.
- Cache configuration.
- Backend capacity.

Visualisations

- Search component.
- Request timeline.
- React render or state trace.
- Network request count.
- Backend queue.
- Cache hits and misses.
- Database query count.
- Infrastructure utilisation.

Required outcome

The learner must understand why a seemingly small frontend optimisation can significantly affect backend and infrastructure workload.

Collect real request and component metrics from controlled examples where practical.

Feed clearly defined observations or workload assumptions into the infrastructure simulator.

Label all extrapolated results as simulated.

EXP-002: Why is my website slow?

Scenario

A product catalogue has poor loading performance because of inefficient rendering and data-fetching decisions.

Concepts connected

- React rendering.
- Next.js server and client components.
- Data fetching.
- Network waterfalls.
- Sequential versus parallel execution.
- Suspense.
- Streaming.
- Caching.

User controls

- Network latency.
- Data source response times.
- Rendering strategy.
- Sequential or parallel fetching.
- Streaming configuration.
- Cache configuration.

Visualisations

- Request waterfall.
- Component rendering timeline.
- Content availability.
- Loading boundaries.
- Cache behaviour.

Required outcome

Allow learners to compare multiple implementations and understand the circumstances in which each approach is appropriate.

Where possible, use real instrumented Next.js routes.

Do not invent Core Web Vitals measurements or claim that a particular rendering strategy is universally faster.

EXP-003: Surviving a flash sale

Scenario

A fictional e-commerce service receives a sudden traffic spike while selling limited inventory.

Concepts connected

- Concurrent requests.
- Inventory consistency.
- Rate limiting.
- Load balancing.
- Database capacity.
- Caching.
- Request queues.
- Horizontal scaling.

User controls

- Incoming traffic.
- Number of servers.
- Server processing capacity.
- Database capacity.
- Inventory level.
- Rate-limiting configuration.
- Supported consistency strategy.

Visualisations

- Infrastructure topology.
- Request flow.
- Server utilisation.
- Queue length.
- Successful requests.
- Failed or rejected requests.
- Inventory consistency.
- Latency distribution.

Required outcome

Learners should discover that simply adding more servers does not necessarily resolve database bottlenecks or inventory consistency problems.

The simulation must have defined invariants.

For example, a correct inventory consistency strategy must not allow successful purchases to exceed available inventory.

---

11. Core architectural requirements

Build a modular, extensible platform.

Do not implement every lesson as an unrelated standalone page with duplicated logic.

The architecture must support adding new lessons, challenges and experiments primarily through structured content and reusable components.

Suggested repository structure

Use this structure as a starting point. Adjust it when justified by architecture decisions.

- app/ — routes and application composition.
- components/ui/ — generic UI primitives.
- components/shared/ — reusable application components.
- features/learning/ — lesson experience and navigation.
- features/editor/ — code editor integration.
- features/debugging/ — debugging challenge interface.
- features/knowledge-map/ — concept relationships.
- features/progress/ — learner progress.
- features/experiments/ — cross-layer experiments.
- features/system-design/ — architecture canvas and simulation interface.
- engines/lesson-engine/ — lesson orchestration.
- engines/execution-engine/ — supported execution adapters.
- engines/trace-engine/ — event and trace processing.
- engines/simulation-engine/ — deterministic system simulation.
- engines/evaluation-engine/ — challenge evaluation.
- engines/progress-engine/ — mastery and progress logic.
- content/javascript/ — JavaScript lessons.
- content/react/ — React lessons.
- content/nextjs/ — Next.js lessons.
- content/system-design/ — system design lessons.
- content/challenges/ — debugging challenges.
- content/experiments/ — cross-layer experiments.
- lib/ — shared utilities and infrastructure.
- schemas/ — shared validation schemas.
- types/ — shared types.
- workers/ — isolated worker implementations.
- tests/ — integration, end-to-end and shared test fixtures.
- scripts/ — maintenance and automation scripts.
- docs/ — project documentation.
- docs/evidence/ — hackathon evidence pack.
- .github/workflows/ — CI/CD workflows.

Co-locate unit tests with implementations when that improves maintainability.

Avoid unnecessary abstraction, excessive nesting and premature microservices.

11.1 Lesson definition schema

Design a validated lesson schema supporting:

- Stable lesson ID.
- Title.
- Description.
- Domain.
- Topic.
- Difficulty.
- Estimated duration.
- Prerequisite IDs.
- Learning objectives.
- Explanatory content.
- Supported learning modes.
- Starter code or scenario configuration.
- Execution adapter.
- Visualisation adapters.
- Configurable controls.
- Expected outcomes.
- Evaluation rules.
- Progressive hints.
- Solution explanation.
- Related concepts.
- Relevant technology versions.
- Content schema version.
- References.

The schema must allow capabilities to be optional where appropriate.

Do not force all lessons into the exact same visualisation or interaction pattern.

Validate all lesson definitions automatically.

Detect duplicate IDs, broken prerequisite references, invalid configuration and cyclic prerequisite dependencies.

Generate the lesson catalogue from validated definitions.

11.2 Execution adapter architecture

Create a shared execution interface.

Supported adapters may include:

- JavaScript execution.
- React sandbox.
- Instrumented Next.js examples.
- Deterministic simulation.
- Configuration-based interactive models.

Each adapter must define its capabilities and limitations.

The lesson engine must not depend directly on the implementation details of every runtime.

Support execution lifecycle operations where applicable:

- Initialise.
- Execute.
- Pause.
- Resume.
- Step.
- Stop.
- Reset.
- Dispose.
- Subscribe to events.

Unsupported operations must be handled gracefully.

11.3 Unified event and trace model

This is a core engineering component.

Different execution and simulation engines must produce compatible trace events that can be consumed by reusable visualisations.

Design a versioned event schema containing appropriate fields such as:

- Event ID.
- Experiment or run ID.
- Sequence number.
- Timestamp.
- Clock type.
- Source.
- Technology domain.
- Event type.
- Human-readable description.
- Relevant structured payload.
- Parent or correlation ID where applicable.
- Measurement origin.

Measurement origins should distinguish:

- Observed runtime events.
- Measured metrics.
- Simulated events.
- Derived metrics.
- Illustrative educational events.

Do not combine real wall-clock timestamps and simulation timestamps without an explicit mapping.

Support deterministic trace replay where applicable.

Allow events from multiple technology layers to be correlated within an experiment.

Ensure visualisations do not require knowledge of individual lesson implementations.

11.4 Simulation engine

Build a reusable deterministic simulation engine.

The engine should support:

- Virtual simulation clock.
- Scheduled events.
- Seeded randomness.
- Configurable workloads.
- Resource capacity.
- Request processing.
- Queues.
- Failure conditions.
- Metric collection.
- Reset and replay.

Initial infrastructure models should include:

- Client.
- Application server.
- Load balancer.
- Cache.
- Database.
- Rate limiter.
- Request queue where required.

Define the assumptions and limitations of each model.

Test simulation invariants and boundary conditions.

Do not attempt to simulate the entirety of real-world cloud infrastructure.

11.5 Evaluation engine

Build reusable evaluation mechanisms.

Support:

- Behaviour-based assertions.
- Unit-style tests.
- Output comparison.
- Simulation invariants.
- Metric thresholds.
- Configuration validation.
- Multi-step challenge completion.

Avoid relying exclusively on exact source-code matching.

Where multiple implementations can satisfy the requirements, accept valid alternatives.

Provide actionable feedback without immediately revealing the complete solution.

11.6 Content authoring system

Adding a new challenge should ideally require:

1. Creating a lesson or challenge definition.
2. Adding explanatory content.
3. Providing starter code or scenario configuration.
4. Defining evaluation criteria.
5. Selecting reusable execution and visualisation adapters.
6. Providing tests and hints.

Adding ordinary content should not require changes to global navigation, core execution logic or unrelated components.

Create a scaffolding command, such as a new-lesson or new-challenge script, if useful.

Provide a content-authoring guide and a complete example.

---

12. UI and UX requirements

Build a professional developer-oriented interface.

The design should be visually engaging but remain focused on learning.

Prefer a clean workspace-style layout rather than a generic AI-generated landing page.

Desktop lesson workspace

Consider a layout with:

- Left navigation for lessons and prerequisites.
- Main content area for explanations and code.
- Interactive preview or visualisation panel.
- Inspectable execution timeline or metrics.
- Evaluation results and hints.
- Resizable panels where beneficial.

Responsive behaviour

Provide usable layouts on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Complex editors and diagrams may use alternate mobile layouts.

Do not force desktop-sized panels into narrow screens.

Interaction standards

- Provide meaningful loading states.
- Provide clear error states.
- Support reset and retry.
- Avoid unexpected loss of user code or progress.
- Make simulated versus observed data visually distinguishable.
- Provide accessible labels.
- Support keyboard navigation.
- Respect reduced-motion preferences.
- Ensure readable contrast.
- Use consistent spacing and typography.
- Avoid excessive gradients, animations, decorative cards and unnecessary effects.

Support light and dark themes.

Use a consistent design system and document major UI decisions.

Prioritise usability and accessibility over visual gimmicks.

---

13. Security and execution safety

Treat editable code as untrusted input.

This is particularly important because the platform will be publicly accessible.

Execution requirements

- Never execute arbitrary learner code directly on the main Next.js application server.
- Do not expose environment variables or credentials to execution environments.
- Do not allow learner code to access application authentication state.
- Do not permit unrestricted communication between sandboxed code and the host application.
- Validate cross-context messages and event payloads.
- Restrict execution time, output volume and memory usage where the runtime supports it.
- Implement termination and reset mechanisms.
- Prevent unbounded trace growth.
- Clean up workers, listeners and timers after execution.
- Review external sandbox providers for privacy and security implications.

Web Workers are not automatically a complete security boundary.

Assess network access, origin isolation, resource consumption and browser capabilities.

For iframe-based execution, use appropriate origin isolation, sandbox permissions and Content Security Policy.

Do not claim that an execution environment is secure unless its relevant security properties have been reviewed and tested.

If arbitrary editable React code cannot be safely supported within the initial architecture, restrict those lessons to controlled code modifications or preset experiments until a safer execution adapter is implemented.

For Next.js, prefer controlled, prebuilt instrumented examples over arbitrary server-side code execution.

General security requirements

- Validate runtime inputs.
- Avoid unsafe HTML rendering.
- Prevent injection vulnerabilities.
- Use appropriate security headers.
- Review dependencies.
- Avoid unnecessary collection of personal information.
- Do not include credentials in commits, logs, screenshots or evidence.
- Use synthetic data.
- Provide a documented threat model.

Create a responsible vulnerability-reporting document if the project becomes publicly accessible.

---

14. Coding standards and engineering practices

Follow professional software engineering practices.

Architecture and code quality

- Enable TypeScript strict mode.
- Use explicit types at important module boundaries.
- Avoid unnecessary use of any.
- Prefer small, cohesive functions.
- Maintain separation of concerns.
- Keep business logic independent of UI where appropriate.
- Use composition over unnecessary inheritance.
- Avoid duplicated implementation.
- Follow SOLID, DRY, KISS and YAGNI where applicable.
- Prefer clear names over excessive comments.
- Document non-obvious decisions and invariants.
- Avoid premature optimisation.
- Avoid premature abstractions.
- Maintain backwards compatibility of established content schemas where practical.

React and Next.js

- Prefer server components where appropriate for the platform itself.
- Use client components where interactivity requires them.
- Avoid unnecessary effects.
- Avoid redundant derived state.
- Handle effect cleanup correctly.
- Use memoisation when justified.
- Prevent unnecessary re-renders.
- Avoid excessive client-side JavaScript.
- Use appropriate code splitting and lazy loading.
- Follow version-specific framework recommendations.

Dependencies

Before introducing a new dependency:

1. Identify the problem it solves.
2. Determine whether an existing dependency already solves it.
3. Review maintenance and compatibility.
4. Review licensing.
5. Consider security and bundle-size implications.
6. Document significant dependency decisions.

Do not introduce a large library for trivial functionality.

Git practices

- Maintain a meaningful commit history.
- Prefer small, logically coherent commits.
- Use descriptive commit messages.
- Do not combine unrelated changes unnecessarily.
- Use feature branches where appropriate.
- Preserve existing user changes.
- Do not force-push or rewrite history.
- Do not silently remove failing tests.
- Do not overwrite unrelated files.

Create local commits when permitted.

Do not publish repositories, push externally, create public pull requests or perform deployment actions requiring additional permissions without the participant's authorisation.

---

15. Testing strategy

Testing is a mandatory part of development.

Do not postpone all testing until the project is complete.

Unit tests

Prioritise tests for:

- Lesson schema validation.
- Prerequisite graph logic.
- Progress tracking.
- Trace processing.
- Simulation scheduling.
- Deterministic replay.
- Cache behaviour.
- Rate-limiting algorithms.
- Request distribution.
- Evaluation logic.
- Error handling.

Integration tests

Test interactions between:

- Lesson engine and execution adapters.
- Execution adapters and trace processing.
- Simulation engine and visualisations.
- Challenge definitions and evaluation.
- Progress persistence and lesson completion.
- Cross-layer experiments and their metrics.

End-to-end tests

Use Playwright to verify representative journeys:

- Opening the platform.
- Navigating between domains.
- Opening a lesson.
- Editing supported starter code.
- Running an experiment.
- Resetting an experiment.
- Solving a debugging challenge.
- Receiving evaluation feedback.
- Saving and restoring progress.
- Using a flagship cross-layer experiment.
- Recovering from an execution error.
- Using representative mobile layouts.

Content correctness tests

Educational accuracy is a product requirement.

Validate:

- Expected JavaScript execution outcomes.
- React rendering behaviour.
- Next.js version-specific behaviour.
- Simulation assumptions.
- Challenge solutions.
- Alternative valid solutions where applicable.
- Reference links and prerequisite relationships.

Do not test misleading assumptions merely because the implementation currently produces them.

Where relevant, verify educational content against official JavaScript, React and Next.js documentation.

Regression tests

Whenever a reproducible bug is found:

1. Reproduce it.
2. Identify its cause.
3. Add a regression test where feasible.
4. Implement the correction.
5. Verify the original bug is resolved.
6. Run relevant existing tests.
7. Record the outcome in the evidence pack.

Never modify tests solely to make an incorrect implementation pass.

Testing targets

Aim for at least 80% meaningful line and branch coverage across critical pure-logic engine modules.

Do not chase arbitrary coverage numbers across generated files, trivial UI components or external integrations.

Document legitimate exclusions.

All initial lessons, challenges and experiments must pass their defined validation checks.

---

16. Debugging methodology

When encountering an error, use a systematic approach.

1. Reproduce the issue reliably.
2. Capture the actual error message.
3. Identify the affected functionality.
4. Reduce the problem to the smallest useful reproduction.
5. Inspect relevant code, logs, traces and configuration.
6. Form a concise, testable hypothesis.
7. Verify the hypothesis.
8. Implement the smallest appropriate correction.
9. Add or update regression tests.
10. Verify the correction.
11. Check for unintended side effects.
12. Record important findings.

Do not perform random sequences of changes hoping that one resolves the issue.

Do not repeatedly regenerate large sections of code without understanding the failure.

Do not suppress TypeScript errors, lint failures, test failures or runtime warnings without a documented and legitimate justification.

If an issue remains unresolved after three materially different investigation attempts, reassess the architecture, consider a safer alternative or record the blocker.

Do not enter an unproductive infinite debugging loop.

---

17. Codex usage and model discipline

Use Codex capabilities deliberately throughout development.

Potential capabilities include:

- Repository analysis.
- Architecture planning.
- Multi-file implementation.
- Terminal commands.
- Test execution.
- Debugging.
- Code review.
- Refactoring.
- Documentation.
- Cloud tasks.
- Independent agent tasks where supported.
- Skills.
- GitHub integration.
- Automation.

Use capabilities only when available and appropriate.

Model selection

Where model and reasoning-effort selection are available, choose settings proportional to the task.

Suggested policy:

Task| Suggested reasoning effort
Formatting and simple documentation| Low
Boilerplate and lesson scaffolding| Low
Straightforward UI components| Low–Medium
Standard feature implementation| Medium
Shared engine development| Medium–High
Architecture decisions| High
Complex debugging| High
Security review| High
Simulation correctness| High
Final architectural review| High

These are guidelines, not a requirement to change settings for every task.

Do not claim to have selected or switched models if the environment does not permit it.

Do not create fictional model names, reasoning settings, usage statistics or session metadata.

If the actual model or reasoning effort is not observable:

- Record it as unknown or not exposed by the environment.
- Identify the setting that would be appropriate for the task separately.
- Request participant confirmation only when needed for evidence completeness.

Record concise decision summaries, not private chain-of-thought.

When a task could benefit from a different model, cloud task or permission, document that recommendation and proceed with a reasonable alternative where possible.

---

18. Mandatory Codex Evidence Pack

Create and maintain the evidence pack from the first development session.

Suggested directory structure:

- docs/evidence/README.md
- docs/evidence/EVIDENCE_INDEX.md
- docs/evidence/LIFECYCLE_MATRIX.md
- docs/evidence/MODEL_USAGE.md
- docs/evidence/CAPABILITY_USAGE.md
- docs/evidence/SESSION_LOG.jsonl
- docs/evidence/understand/
- docs/evidence/plan/
- docs/evidence/build/
- docs/evidence/test/
- docs/evidence/review/
- docs/evidence/document/
- docs/evidence/ship/
- docs/evidence/automate/
- docs/evidence/artifacts/
- docs/evidence/submission/

The evidence pack should be understandable to judges who have not followed development.

18.1 Understand evidence

Record:

- Original problem statement.
- Target audience.
- User pain points.
- Competitor research.
- Existing solution limitations.
- Problem validation activities.
- Product differentiation.
- Initial assumptions.
- Scope decisions.

Clearly distinguish genuine user feedback from assumptions.

Do not fabricate interviews, survey responses or user research.

18.2 Plan evidence

Record:

- Product requirements.
- Architecture.
- Technical feasibility assessment.
- Initial backlog.
- Milestones.
- Risk analysis.
- Technology selection.
- Architecture decision records.
- Acceptance criteria.

18.3 Build evidence

Record:

- Significant implementation tasks.
- Relevant prompts or sanitised prompt summaries.
- Capabilities actually used.
- Important implementation decisions.
- Relevant files.
- Commit references.
- Alternatives considered.
- Development milestones.

18.4 Test evidence

Record:

- Test strategy.
- Commands actually executed.
- Test outcomes.
- Coverage reports where relevant.
- Failed tests.
- Regression tests.
- Bug reproductions.
- Educational correctness validation.
- Performance measurements with their conditions.

18.5 Review evidence

Record:

- Code review findings.
- Architectural reviews.
- Security reviews.
- Accessibility reviews.
- Performance reviews.
- Findings classified by severity.
- Corrections.
- Unresolved issues.

If using GitHub @codex review, retain the pull request reference and actual findings.

Distinguish independent review, self-review and automated static analysis.

Do not describe a self-review as an independent external review.

18.6 Document evidence

Record:

- Documentation created or updated.
- Setup instructions.
- Architecture explanations.
- Content-authoring guide.
- Contribution guide.
- Known limitations.
- Documentation validation.
- Significant documentation improvements.

18.7 Ship evidence

Record:

- Release preparation.
- Release version.
- Build verification.
- Deployment process.
- Actual deployment URL if available.
- Release artifacts.
- Smoke-test outcomes.
- Release notes.
- Remaining limitations.

If deployment has not occurred, mark it as pending.

Do not invent a deployment URL or claim that a release is publicly available without verification.

18.8 Automate evidence

Record:

- GitHub Actions workflows.
- Automated testing.
- Linting and type checking.
- Content validation.
- Evidence validation.
- Dependency checks.
- Release automation.
- Any scheduled tasks actually implemented.
- Workflow execution outcomes.

Local automation scripts alone should not be represented as remotely executed GitHub Actions.

18.9 Session logging

At the beginning and end of significant development activities, maintain structured session records.

Each record should include, where observable:

- Unique record ID.
- Session ID.
- Actual timestamp in ISO 8601 format.
- Lifecycle stage.
- Task ID.
- Task objective.
- Prompt or instruction summary.
- Actual model.
- Actual reasoning effort.
- Codex capabilities used.
- Relevant files.
- Commands executed.
- Results.
- Issues discovered.
- Concise decision rationale.
- Relevant evidence paths.
- Commit references.
- Next action.
- Verification status.

Use an explicit unknown value for unavailable metadata.

Retain sanitised original prompts and transcripts when accessible and appropriate.

Never reconstruct fictional transcripts.

Do not include hidden reasoning, secrets or private personal information.

If complete transcripts are unavailable, maintain contemporaneous task and outcome summaries and identify that limitation.

18.10 Model and capability usage matrix

Maintain a summary table showing:

- Task.
- Lifecycle stage.
- Actual model used.
- Actual reasoning effort.
- Why the setting was appropriate, if known.
- Capability used.
- Outcome.
- Supporting evidence.

The matrix must demonstrate thoughtful capability use rather than simply listing every available Codex feature.

18.11 Evidence integrity

Evidence must be authentic.

Do not:

- Invent successful commands.
- Invent test outcomes.
- Invent model metadata.
- Invent timestamps.
- Invent GitHub Actions executions.
- Invent reviews.
- Invent screenshots.
- Invent deployments.
- Invent user research.
- Fabricate earlier development activities.

Clearly distinguish:

- Planned.
- Implemented.
- Verified.
- Failed.
- Blocked.
- Pending participant action.

Review evidence for confidential information before committing it.

Keep sensitive raw transcripts or environment-specific logs outside the public repository when required.

Provide sanitised submission-safe summaries instead.

18.12 Final evidence pack generation

Create a script or documented reproducible process that generates a submission-ready evidence summary.

It should include:

- Project overview.
- Problem and originality.
- Architecture.
- Eight-stage lifecycle coverage.
- Codex usage.
- Model discipline.
- Testing and quality.
- Security.
- Automation.
- Release information.
- Evidence index.
- Relevant commit and pull request references.
- Known limitations.

Generate a Markdown version initially.

Support producing a portable ZIP or PDF later if required by the official submission form.

Do not assume a particular submission format until confirmed.

---

19. Persistent project memory

The project must remain resumable across Codex sessions, machines and supported cloud environments.

Do not rely exclusively on the current chat context.

Create and maintain:

AGENTS.md

Include concise persistent instructions covering:

- Project purpose.
- Architecture overview.
- Development commands.
- Coding standards.
- Testing requirements.
- Security constraints.
- Content authoring.
- Evidence requirements.
- Development iteration process.
- Definition of done.
- Repository-specific rules.

Use nested AGENTS.md files only when genuinely necessary.

Avoid duplicating extensive documentation in AGENTS.md.

Link to detailed documents.

docs/PRODUCT_SPEC.md

Maintain the current product requirements and feature priorities.

docs/ARCHITECTURE.md

Maintain the actual current architecture.

Do not leave it describing an outdated architecture.

docs/ROADMAP.md

Describe initial release requirements and longer-term expansion.

docs/BACKLOG.md

Maintain a prioritised backlog with:

- Stable task ID.
- Description.
- Priority.
- Dependencies.
- Acceptance criteria.
- Status.
- Evidence reference where applicable.

docs/PROJECT_STATE.md

This is the primary session handover document.

Maintain:

- Current project status.
- Last completed task.
- Current task.
- Last successful verification.
- Current known failures.
- Architecture changes.
- Relevant environment information.
- Remaining blockers.
- Next recommended action.
- Current milestone.
- Evidence collection status.

docs/DECISIONS.md or docs/adr/

Maintain concise architecture decision records.

Each significant record should explain:

- Context.
- Decision.
- Alternatives.
- Consequences.
- Verification requirements.

docs/KNOWN_ISSUES.md

Maintain an honest list of unresolved issues and limitations.

These documents are living project state, not one-time generated files.

Update them when implementation changes materially.

At the start of every new session, read AGENTS.md, PROJECT_STATE.md, BACKLOG.md and relevant architecture documentation before selecting work.

---

20. Automation requirements

Implement meaningful development automation.

GitHub Actions CI

Configure appropriate workflows to run on pushes and pull requests.

Include:

- Dependency installation using the committed lockfile.
- Formatting checks.
- Linting.
- Type checking.
- Unit tests.
- Integration tests.
- Content schema validation.
- Production build.
- Representative end-to-end tests where feasible.

Cache dependencies appropriately.

Use least-privilege workflow permissions.

Do not expose secrets to untrusted pull requests.

Additional useful automation

Where appropriate, implement:

- Lesson and challenge scaffolding.
- Content validation.
- Duplicate-ID detection.
- Prerequisite graph validation.
- Broken reference detection.
- Evidence pack validation.
- Test report generation.
- Dependency security checks.
- Release preparation.
- Changelog generation.

Scheduled checks are optional.

Only create scheduled automation if it provides a genuine maintenance benefit and has appropriate authorisation.

Do not build an automation that endlessly consumes Codex credits or creates uncontrolled agent tasks.

---

21. Autonomous recursive development loop

Follow this development loop throughout the project.

The objective is continuous, evidence-backed improvement rather than an unbounded pursuit of subjective perfection.

Step 1: Inspect

Read:

- AGENTS.md.
- PROJECT_STATE.md.
- BACKLOG.md.
- Relevant architecture documentation.
- Current Git status.
- Recent commits.
- Known issues.
- Previous test results.

Understand the current state before editing code.

Preserve existing user changes.

Step 2: Select

Select the highest-priority actionable task.

Prioritise:

1. Security and data-loss risks.
2. Blocking failures.
3. Core architectural requirements.
4. Initial release functionality.
5. Tests and correctness.
6. Accessibility and reliability.
7. Performance.
8. Documentation and evidence.
9. Additional content.
10. Non-essential polish.

Do not prioritise new challenges while critical defects remain unresolved.

Step 3: Plan

Define:

- Task objective.
- Acceptance criteria.
- Relevant files.
- Expected risks.
- Test strategy.
- Appropriate reasoning effort.
- Dependencies.

Record important decisions.

Keep planning proportional to the task.

Step 4: Implement

Implement the smallest coherent feature or correction.

Use reusable components and established architecture.

Do not introduce unnecessary dependencies or unrelated refactoring.

Step 5: Verify

Run relevant checks:

- Formatting.
- Linting.
- Type checking.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Content validation.
- Production build.
- Manual inspection where supported.

Actually execute the appropriate commands.

Do not report anticipated outcomes as observed results.

Step 6: Review

Review the implementation for:

- Correctness.
- Security.
- Maintainability.
- Educational accuracy.
- Accessibility.
- Performance.
- Error handling.
- Edge cases.
- Architecture consistency.
- Unnecessary complexity.

If a material issue is identified, return to implementation and repeat verification.

Step 7: Document

Update relevant documentation.

Update the evidence pack.

Record test outcomes and important review findings.

Update persistent project state.

Step 8: Checkpoint

Create a logically coherent commit when permitted.

Record its actual identifier.

Ensure the next session can resume from the repository state.

Step 9: Reassess

Evaluate:

- Remaining acceptance criteria.
- Outstanding defects.
- Current milestone.
- Release readiness.
- Evidence completeness.
- Available execution budget.
- Potential improvements.

Step 10: Repeat

Select the next actionable task and repeat the loop.

Continue working without unnecessary pauses while tasks remain actionable and the execution environment permits it.

Do not stop merely because a feature has been implemented once.

Verify it, review it and correct meaningful deficiencies.

However, do not repeatedly rewrite stable code in pursuit of subjective improvements.

---

22. Quality gates and definition of done

Do not consider the initial release complete until the following conditions are satisfied or explicitly documented as blocked.

Functional quality

- All 12 foundational lessons exist.
- All 6 debugging challenges exist.
- All 3 flagship experiments exist.
- Every initial content item has meaningful interactivity.
- The evaluation engine works for supported challenges.
- Progress persists correctly.
- Navigation works.
- Error and reset behaviour works.
- The knowledge map correctly represents the initial concepts.

Architectural quality

- Lesson definitions are schema-validated.
- Content registration is modular.
- Execution adapters have clear boundaries.
- Visualisations consume documented interfaces.
- Trace events use a consistent schema.
- Simulation results are deterministic when configured identically.
- New ordinary lessons can be added without modifying core application logic.

Demonstrate extensibility by adding at least one content item using the documented authoring workflow.

Code quality

- Production build succeeds.
- Type checking passes.
- Lint checks pass.
- Required tests pass.
- Critical engine modules have meaningful coverage.
- No unexplained failing tests.
- No unresolved critical or high-severity security defects.
- No known release-blocking bugs.

Educational quality

- Learning objectives are clear.
- Examples are technically correct.
- Simulations have documented assumptions.
- Actual measurements and simulations are distinguishable.
- Challenge evaluation checks behaviour rather than superficial syntax where possible.
- Hints and explanations are meaningful.

UI quality

- Representative desktop and mobile layouts are usable.
- Keyboard navigation works for essential interactions.
- Loading and error states exist.
- Essential controls have accessible names.
- No material layout breakage.
- Theme switching works if implemented.
- Reduced-motion preferences are respected.

Delivery quality

- Repository instructions are complete.
- Setup is reproducible from a clean checkout.
- Release or deployment instructions exist.
- Architecture documentation reflects implementation.
- CI workflows are configured and verified to the extent permissions allow.
- A runnable production build is available.

Hackathon quality

- All eight lifecycle stages have supporting evidence.
- Codex capability usage is documented.
- Available model metadata is documented.
- Important decisions are traceable.
- Evidence is sanitised for public submission.
- Meaningful commit history is present.
- Remaining participant actions are clearly identified.

If a gate cannot be verified due to environmental restrictions, record the specific reason.

Do not silently mark it as passed.

---

23. Controlled expansion after the initial release

Once the initial release passes all applicable quality gates, transition from initial development to controlled expansion.

Do not immediately create dozens of lessons.

Follow this expansion process:

1. Review the existing curriculum.
2. Identify the most useful missing prerequisite or concept.
3. Select one or two high-value additions.
4. Create their definitions using the existing authoring system.
5. Add content, interactions, evaluation and tests.
6. Verify educational correctness.
7. Review UI and performance.
8. Update the prerequisite graph.
9. Update documentation and evidence.
10. Run regression tests.
11. Create a checkpoint.
12. Reassess quality and priorities.

Potential expansion topics include:

JavaScript

- Prototypes.
- Memory management.
- Garbage collection.
- Generators.
- Event propagation.
- Modules.
- Web Workers.

React

- Reconciliation.
- Context.
- Reducers.
- Custom hooks.
- Concurrent rendering.
- Error boundaries.
- Advanced Suspense patterns.

Next.js

- Routing.
- Middleware and request handling.
- Caching and revalidation.
- Server Actions.
- Authentication patterns.
- Route handlers.
- Request waterfalls.

System design

- Message queues.
- Database indexing.
- Replication.
- Sharding.
- Circuit breakers.
- Consistent hashing.
- Retry policies.
- Idempotency.
- Content delivery networks.

Future domains

- Backend engineering.
- Networking.
- Databases.
- DevOps.
- Security.
- Design patterns.

Add new domains only when the shared architecture is sufficiently mature.

If adding a new lesson requires widespread modifications to unrelated modules, investigate whether the content-authoring architecture needs improvement.

Do not expand solely to increase the lesson count.

After each expansion batch, reassess quality and stop if further changes would provide limited benefit compared with their complexity or execution cost.

---

24. Execution limits and session continuation

Work autonomously within the available execution environment and permissions.

Do not assume unlimited time, context, API access, Codex usage or computational resources.

When approaching an execution or usage limit:

- Finish the current coherent task where possible.
- Avoid starting risky changes that cannot be verified.
- Update PROJECT_STATE.md.
- Update BACKLOG.md.
- Record the last known test and build results.
- Record uncommitted work.
- Identify the exact next actionable task.
- Save available evidence.
- Create a checkpoint when permitted.

If blocked by:

- Missing credentials.
- Unavailable permissions.
- External deployment requirements.
- Unavailable model metadata.
- Unsupported execution capabilities.
- Usage limits.
- Network restrictions.

Record the blocker and continue with independent actionable tasks where possible.

Only request participant intervention when necessary.

Do not falsely claim that work will resume automatically after a usage limit resets.

Automatic continuation requires a separately supported and authorised mechanism.

The repository must remain resumable without that mechanism.

---

25. Development milestones

Use the following milestone sequence as an initial plan.

Adjust it based on actual engineering discoveries while maintaining the mandatory release scope.

Milestone 0: Understand and initialise

- Inspect the repository.
- Verify that this is a new project or identify existing work.
- Establish project documentation.
- Create AGENTS.md.
- Establish evidence pack structure.
- Record the initial problem statement.
- Conduct competitor research.
- Define the initial release.
- Create the architecture and backlog.
- Assess execution safety.
- Create initial Git checkpoints.

Milestone 1: Platform foundation

- Initialise the application.
- Configure TypeScript and quality tooling.
- Build navigation and layouts.
- Establish the design system.
- Implement lesson schemas.
- Implement content registration.
- Implement basic progress persistence.
- Configure initial CI.

Milestone 2: Vertical slice

Implement one complete learning experience before building every engine.

The first recommended vertical slice is JS-001: Event loop.

It should demonstrate:

- Lesson registration.
- Explanatory content.
- Editor or controlled interaction.
- Execution adapter.
- Trace generation.
- Visualisation.
- Evaluation.
- Progress.
- Error handling.
- Tests.
- Documentation.
- Evidence collection.

Review the architecture after this vertical slice.

Correct structural problems before scaling content.

Milestone 3: Core engines

- Expand the execution architecture.
- Implement shared trace processing.
- Implement reusable evaluation.
- Implement React example support.
- Implement deterministic simulation.
- Implement instrumented Next.js examples.
- Implement the knowledge graph.

Milestone 4: Initial curriculum

Complete the remaining foundational lessons.

Add the six debugging challenges.

Ensure content is added through the modular authoring workflow.

Milestone 5: Flagship experiments

Implement the three cross-layer experiments.

Prioritise their educational usefulness, technical accuracy and cohesive user experience.

Begin risk-reduction prototypes for these experiments earlier if necessary.

Do not postpone all cross-layer feasibility verification until this milestone.

Milestone 6: Quality and release

- Complete functional verification.
- Perform architecture review.
- Perform security review.
- Perform accessibility review.
- Run regression tests.
- Resolve release-blocking defects.
- Complete documentation.
- Prepare the runnable release.
- Deploy if authorised.
- Generate the submission evidence pack.

Milestone 7: Controlled expansion

Add additional high-value content through the documented expansion loop only after the initial release is sufficiently stable.

---

26. Submission preparation

Prepare a submission-ready set of materials.

Include:

README.md

- Project name and tagline.
- Problem statement.
- Key differentiators.
- Screenshots where available.
- Feature overview.
- Technology stack.
- Architecture overview.
- Setup instructions.
- Testing commands.
- Demo or release link.
- Evidence pack location.
- License.
- Known limitations.

Demo script

Prepare a concise demonstration of approximately three minutes.

Suggested sequence:

1. Explain the problem.
2. Demonstrate an interactive foundational lesson.
3. Demonstrate a debugging challenge.
4. Demonstrate a flagship cross-layer experiment.
5. Show the modular content architecture.
6. Briefly show automated tests and the Codex evidence pack.
7. Explain the project's differentiation.

Judging matrix

Create a document mapping the implementation and supporting evidence to each official judging criterion.

Provide links to relevant files, tests, commits, workflows and review records.

Do not invent predicted official scores.

Release

Create a reproducible release process.

Include:

- Version number.
- Release notes.
- Setup instructions.
- Verification instructions.
- Known limitations.
- Actual release URL if available.

Submission checklist

Track every mandatory requirement.

Identify any remaining action that only the participant can complete.

Do not submit the project to the competition without explicit authorisation.

---

27. Non-negotiable principles

Throughout development:

- Correctness before quantity.
- Working vertical slices before broad abstractions.
- Security before unrestricted execution.
- Real evidence before impressive claims.
- Educational accuracy before decorative animation.
- Modularity before repeated implementation.
- Testing before declaring completion.
- Measurable improvements before unnecessary refactoring.
- Accessibility before visual complexity.
- Honest limitations before fabricated functionality.
- Useful automation before unnecessary agent activity.

Do not create placeholder buttons, fake progress tracking, fabricated dashboards or non-functional features and represent them as completed.

Temporary placeholders are allowed during implementation if clearly identified and tracked.

Do not silently replace difficult features with static mockups.

When a requirement cannot be implemented safely or realistically, explain the limitation, propose an alternative, document the decision and implement the best appropriate solution.

---

28. Initial instruction — begin development

Start by inspecting the repository and available development environment.

If the repository is empty, initialise the project.

If existing files are present, assess them before changing anything.

Your first actions should be:

1. Understand the problem and hackathon requirements.
2. Record the actual project start and available session metadata.
3. Establish AGENTS.md.
4. Create persistent project state and documentation.
5. Create the initial evidence pack.
6. Conduct concise competitor research where network access permits.
7. Define the initial architecture.
8. Create the prioritised backlog.
9. Identify execution and security risks.
10. Establish development and testing tooling.
11. Build the first working vertical slice.
12. Verify and review it.
13. Record evidence and checkpoint the work.
14. Continue through the autonomous development loop.

Do not spend the entire first session generating documentation.

Establish sufficient documentation and architecture to begin implementation, then refine them through actual development.

If assumptions are necessary, make reasonable, reversible decisions and record them.

Treat the participant's subsequent instructions as refinements to this living specification.

Continue building, testing, reviewing, documenting and improving the project until the initial release meets its defined quality gates.

Afterward, expand the curriculum through small, validated content batches.

Begin now.