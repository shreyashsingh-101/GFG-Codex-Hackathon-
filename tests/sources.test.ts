import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Sources } from "../components/Sources";
import { catalogue } from "../content";
import { sourcesFor, type Source } from "../content/sources";

it("assigns two distinct, consistently credited HTTPS readings to every activity", () => {
  const credits = new Map<string, string>();
  for (const { id } of catalogue) {
    const entries = sourcesFor(id);
    expect(
      entries.map((s) => s.role),
      id,
    ).toEqual(["reference", "further"]);
    expect(new Set(entries.map((s) => s.url)).size, id).toBe(2);
    for (const { url, title, publisher } of entries) {
      const target = new URL(url);
      expect(target.protocol, id).toBe("https:");
      expect(target.username + target.password, id).toBe("");
      expect(target.pathname, id).not.toBe("/");
      expect(title.trim(), id).not.toBe("");
      expect(publisher.trim(), id).not.toBe("");
      const credit = publisher + " · " + title;
      expect(credits.get(url) ?? credit, id).toBe(credit);
      credits.set(url, credit);
    }
  }
  expect(sourcesFor("EXP-999")).toEqual([]);
});

it("credits the activity mechanism independently of prerequisite readings", () => {
  const mechanisms = {
    "EXP-001": "Debounce",
    "EXP-007": "Optimize long tasks",
    "EXP-010": "Timeouts, retries, and backoff with jitter",
    "EXP-030": "How to lazy load Client Components and libraries",
    "DEBUG-031": "encodeURIComponent()",
    "DEBUG-034": "HybridCache library in ASP.NET Core",
    "DEBUG-039": "Aggregate Functions",
    "DEBUG-041": "Key eviction",
    "DEBUG-042": "Idempotent requests",
    "DEBUG-045": "Transaction Isolation",
  };
  for (const [id, title] of Object.entries(mechanisms))
    expect(
      sourcesFor(id).map((s) => s.title),
      id,
    ).toContain(title);
});

it("distinguishes adapted material, references and further reading from original work", () => {
  const render = (sources: readonly Source[], original = false) =>
    renderToStaticMarkup(createElement(Sources, { sources, original }));
  const example = sourcesFor("JS-001");
  const html = render(example, true);
  expect(html).toContain("Original Orbit Shop activity");
  expect(html).toContain("Reference");
  expect(html).toContain("Further reading");
  expect(html).toContain("opens in a new tab");
  expect(html).toContain('rel="noopener noreferrer"');
  const adapted = render([{ ...example[0], role: "adapted" }]);
  expect(adapted).toContain("Adapted from");
  expect(adapted).not.toContain("Original Orbit Shop activity");
  expect(render([])).toBe("");
});
