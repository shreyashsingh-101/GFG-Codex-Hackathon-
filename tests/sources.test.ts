import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Sources } from "../components/Sources";
import { catalogue } from "../content";
import {
  activityReadings,
  articles,
  sourcesFor,
  type Source,
} from "../content/sources";

it("matches every reviewed source pair, credit and destination in the audit", () => {
  const audit = readFileSync("docs/evidence/SOURCES.md", "utf8");
  const rows = audit
    .split(/\r?\n/)
    .filter((line) => /^\| [A-Z]+-\d+ /.test(line));
  const ids = catalogue.map(({ id }) => id).sort();
  expect(Object.keys(activityReadings).sort()).toEqual(ids);
  expect(rows.map((line) => line.split("|")[1].trim()).sort()).toEqual(ids);
  const links = new Map(
    Array.from(
      audit.matchAll(/^\[(\w+)\]: (https:\/\/\S+)/gm),
      ([, key, url]) => [key, url] as const,
    ),
  );
  for (const [id, pair] of Object.entries(activityReadings)) {
    const row = rows.find((line) => line.startsWith("| " + id + " "))!;
    const credits = Array.from(
      row.matchAll(/\[([^\]]+)\]\[(\w+)\]/g),
      ([, label, key]) => [
        label
          .replaceAll("&lt;", "<")
          .replaceAll("&gt;", ">")
          .replaceAll("\\|", "|"),
        key,
        links.get(key),
      ],
    );
    expect(credits, id).toEqual(
      pair.map((key) => {
        const { publisher, title, url } = articles[key];
        return [publisher + " · " + title, key, url];
      }),
    );
  }
});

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
    "EXP-045": "Queue-Based Load Leveling pattern",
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
  expect(
    html.match(/<a\b[^>]*>.*?<svg\b[^>]*aria-hidden="true".*?<\/a>/g),
  ).toHaveLength(example.length);
  const adapted = render([{ ...example[0], role: "adapted" }], true);
  expect(adapted).toContain("Adapted from");
  expect(adapted).not.toContain("Original Orbit Shop activity");
  expect(render([])).toBe("");
});
