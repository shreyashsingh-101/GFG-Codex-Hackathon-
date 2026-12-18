import { expect, it } from "vitest";
import { checkFor } from "../content/checks";
import { foundationsChecks } from "../content/checks/foundations";
import { systemsChecks } from "../content/checks/systems";
import { webChecks } from "../content/checks/web";
import { tracks } from "../content/curriculum";

// Expected outcomes belong to tests. Changing an option's position should
// not change the answer, and a swapped answer index must fail the check.
const answers = {
  "js-values": "It throws a ReferenceError",
  "js-functions": "A has 4 and B has 8",
  "js-data": "Hat and mug",
  "js-async": "It fulfils with 10",
  "js-browser": "The string “21”",
  "js-runtime": "Mug",
  "js-performance": "0 and 100 ms",
  "js-utilities": "It rejects with the cleanup error",
  "react-components": "The favourite handler, then the card handler",
  "react-state": "8",
  "react-forms": "Happy birthday",
  "react-hooks": "2 until its state changes",
  "react-architecture": "EUR and INR",
  "react-concurrency":
    "The field can update while React restarts work on the list",
  "react-performance": "5 rows",
  "react-quality": "It reports multiple matches",
  "react-design": "H2 at 16",
  "next-routes": "The drawer stays open",
  "next-render":
    "The button’s appearance, with its React handler still unavailable",
  "next-stream": "After stock resolves at 300 ms",
  "next-search": "The home page",
  "next-writes": "Report invalid quantity and leave stock unchanged",
  "next-cache": "The request can receive 40 while a refresh starts",
  "next-access": "Refuse the edit and leave B’s order unchanged",
  "next-discovery": "200 px",
  "next-production": "A client filter over the shipped product list",
  "full-request": "120 ms",
  "full-node": "One log entry and no return record",
  "full-contracts": "Product name and the nested vendor name",
  "full-data": "15 products",
  "full-transactions": "$70",
  "full-security": "Withhold the receipt because Ari owns it",
  "full-events": "Fetch a complete snapshot at revision 10 or later",
  "full-operations": "A was tested and B runs",
  "full-features": "One order even though the screen showed an error",
  "system-requirements": "150 requests/s",
  "system-data": "Buyer, time descending, order ID descending",
  "system-traffic": "8 reads",
  "system-partitions": "Only 35",
  "system-consistency":
    "Release that reservation once in the inventory service",
  "system-messages": "The stable parcel ID",
  "system-services": "3 calls",
  "system-reliability": "Only the downtime target",
  "system-objects": "Convert dollars to cents inside the new carrier adapter",
  "system-architecture": "110 ms",
  "dsa-complexity": "5 calls",
  "dsa-collections": "2 codes",
  "dsa-search": "Index 2",
  "dsa-windows": "Add 4 on day 2 and subtract 4 on day 6",
  "dsa-linear": "A, B, D",
  "dsa-trees": "65",
  "dsa-graphs": "A to C",
  "dsa-strategies": "18 points",
  "dsa-optimisation": "A Fenwick tree with point updates and prefix sums",
  "cs-os": "Two confirmed sales and zero stock",
  "cs-networks": "Opening another TCP connection",
  "cs-dbms": "20 then 25",
  "cs-sql": "10, 40, 60",
  "cs-oop": "90 then 80",
  "cs-web": "Edit, Save, Cancel",
  "cs-engineering": "Commits 5 through 8",
};

it("maps exactly one check to each non-interview module and none to other routes", () => {
  const units = tracks.flatMap((track) => track.modules);
  const expected = units
    .filter((unit) => unit.level !== "Senior")
    .map((unit) => unit.id)
    .sort();
  const registered = [webChecks, systemsChecks, foundationsChecks].flatMap(
    Object.keys,
  );
  expect(expected).toHaveLength(61);
  expect(registered.sort()).toEqual(expected);
  expect(Object.keys(answers).sort()).toEqual(expected);
  expect(new Set(expected.map((id) => checkFor(id)?.prompt)).size).toBe(
    expected.length,
  );
  expect(new Set(expected.map((id) => checkFor(id)?.practice)).size).toBe(
    expected.length,
  );
  for (const unit of units.filter((unit) => unit.level === "Senior")) {
    expect(checkFor(unit.id)).toBeUndefined();
  }
  for (const id of ["", "constructor", "__proto__", "INT-001", "EXP-001"]) {
    expect(checkFor(id)).toBeUndefined();
  }
});

for (const [id, expected] of Object.entries(answers)) {
  it(
    id +
      " pairs local practice with a distinct three-choice check and feedback",
    () => {
      const check = checkFor(id)!;
      expect(check.practice).toContain("Orbit");
      expect(check.practice).not.toMatch(
        /\b(starter code|hint|solution|answer key)\b/i,
      );
      expect(check.practice).not.toEqual(check.prompt);
      if (/^(dsa|js|react)-/.test(id))
        expect(check.practice).toContain("JavaScript");
      if (["full-transactions", "cs-dbms", "cs-sql"].includes(id))
        expect(check.practice).toContain("SQL");
      expect(check.prompt).toMatch(/\?$/);
      expect(check.options).toHaveLength(3);
      const labels = check.options.map((label) => label.trim().toLowerCase());
      expect(new Set(labels).size).toBe(3);
      expect(labels).not.toContain("");
      expect(check.options[check.correct]).toBe(expected);
      expect(check.explanation.trim().split(/\s+/).length).toBeGreaterThan(12);
      expect(check.explanation).not.toEqual(check.prompt);
    },
  );
}

it("checks the throttle boundary against the last accepted timestamp", () => {
  const check = checkFor("js-performance")!;
  expect(check.prompt).toContain("0, 40, 100 and 160 ms");
  const logged: number[] = [];
  for (const t of [0, 40, 100, 160]) {
    if (t - (logged.at(-1) ?? -Infinity) >= 100) logged.push(t);
  }
  expect(check.options[check.correct]).toBe(logged.join(" and ") + " ms");
});

it("counts only rows that intersect the scrolled viewport", () => {
  const check = checkFor("react-performance")!;
  expect(check.prompt).toMatch(/50 px.*200 px.*25 px/);
  const starts = Array.from({ length: 10 }, (_, i) => i * 50);
  const visible = starts.filter((top) => top < 225 && top + 50 > 25);
  expect(check.options[check.correct]).toBe(visible.length + " rows");
});

it("checks the hash-ring ownership change against both server lists", () => {
  const check = checkFor("system-partitions")!;
  expect(check.prompt).toMatch(/20 and 80.*50.*10, 35 and 70/);
  const owner = (servers: number[], pos: number) =>
    servers.find((s) => s >= pos) ?? servers[0];
  const moved = [10, 35, 70].filter(
    (pos) => owner([20, 80], pos) !== owner([20, 50, 80], pos),
  );
  expect(check.options[check.correct]).toBe("Only " + moved.join(", "));
});

it("compares every possible crate load, including both equal parcels", () => {
  const check = checkFor("dsa-strategies")!;
  expect(check.prompt).toMatch(/10 kg.*6 kg.*12 points.*two.*5 kg.*9 points/);
  const parcels = [
    { kg: 6, points: 12 },
    { kg: 5, points: 9 },
    { kg: 5, points: 9 },
  ];
  const totals = [];
  for (let mask = 0; mask < 8; mask++) {
    const chosen = parcels.filter((_, i) => mask & (1 << i));
    if (chosen.reduce((sum, p) => sum + p.kg, 0) <= 10)
      totals.push(chosen.reduce((sum, p) => sum + p.points, 0));
  }
  expect(check.options[check.correct]).toBe(Math.max(...totals) + " points");
});

function practice(id: keyof typeof answers) {
  return checkFor(id)!.practice;
}

it("keeps the debounce and cancellation examples consistent", () => {
  const task = practice("js-performance");
  expect(task).toMatch(/100 ms.*0, 40 and 90 ms/);
  const inputs = [0, 40, 90];
  const dispatches = inputs
    .map((at) => at + 100)
    .filter((at, i) => at < (inputs[i + 1] ?? Infinity));
  expect(dispatches).toHaveLength(1);
  expect(task).toContain("only hat at " + dispatches[0] + " ms");
  expect(task).toContain("150 ms in a second run must prevent dispatch");
  expect(dispatches[0]).toBeGreaterThan(150);
});

it("checks the React basket and both Next.js fetch timelines", () => {
  const basket = practice("react-architecture");
  expect(basket).toContain("two 400-cent mugs and removing one");
  expect(basket).toContain("one item worth " + (2 * 400 - 400) + " cents");
  const reads = practice("next-stream");
  expect(reads).toMatch(/120 ms.*300 ms/);
  expect(reads).toContain("Sequential reads finish at " + (120 + 300) + " ms");
  expect(reads).toContain(
    "simultaneous reads at " + Math.max(120, 300) + " ms",
  );
});

it("reconciles query latency and paid orders for both full-stack examples", () => {
  const request = practice("full-request");
  expect(request).toMatch(/25 ms each way.*5 ms.*45 ms.*10 ms/);
  const refusal = 2 * 25 + 5 + 10;
  expect(request).toContain(refusal + " ms.");
  expect(request).toContain(refusal + 45 + " ms total");
  const report = practice("full-transactions");
  expect(report).toMatch(/1,000-cent.*100 and 250/);
  const first = 1000 - 100 - 250;
  expect(report).toContain("contributes " + first);
  expect(report).toContain(
    "500-cent order without a refund brings the total to " +
      (first + 500).toLocaleString("en-US"),
  );
});

it("checks sale load and the outage budget against the stated rates", () => {
  const scale = practice("system-requirements");
  expect(scale).toMatch(/4,000.*three pages.*60 seconds.*two requests/);
  const average = (4000 * 3 * 2) / 60;
  expect(scale).toContain(average + " requests per second");
  expect(scale).toContain(
    (4 * average).toLocaleString("en-US") + " at four times",
  );
  const uptime = practice("system-reliability");
  expect(uptime).toMatch(/99.9%.*30-day.*15 and 20 minutes/);
  const budget = 30 * 24 * 60 * (1 - 0.999);
  expect(uptime).toContain(budget.toFixed(1) + " minutes");
  expect(uptime).toContain((budget - 15 - 20).toFixed(1) + " minutes");
});

it("validates DSA window examples by enumerating every contiguous slice", () => {
  const task = practice("dsa-windows");
  expect(task).toContain("at least 8");
  for (const values of [
    [2, 1, 5, 3, 2],
    [0, 1],
  ]) {
    let shortest = Infinity;
    for (let i = 0; i < values.length; i++) {
      let total = 0;
      for (let j = i; j < values.length; j++) {
        total += values[j];
        if (total >= 8) shortest = Math.min(shortest, j - i + 1);
      }
    }
    const outcome = shortest === Infinity ? "0" : "length " + shortest;
    expect(task).toContain("[" + values.join(", ") + "] expect " + outcome);
  }
});

it("checks CPU scheduling and the connection reuse timeline", () => {
  const cpu = practice("cs-os");
  expect(cpu).toMatch(/2 ms.*5 and 3 ms/);
  const timeLeft = [5, 3];
  const finished = [0, 0];
  let clock = 0;
  for (let turn = 0; turn < 5; turn++) {
    const job = turn % 2;
    const slice = Math.min(timeLeft[job], 2);
    timeLeft[job] -= slice;
    clock += slice;
    if (timeLeft[job] === 0) finished[job] = clock;
  }
  expect(cpu).toContain(
    "B should finish at " + finished[1] + " ms and A at " + finished[0] + " ms",
  );
  const network = practice("cs-networks");
  expect(network).toMatch(/20 ms DNS.*30 ms TCP.*30 ms TLS.*50 ms HTTP/);
  expect(network).toContain(20 + 30 + 30 + 50 + " ms in total");
  expect(network).toContain("expecting 50 ms");
});
