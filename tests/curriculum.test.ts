import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { catalogue } from "../content";
import { tracks } from "../content/curriculum";
import { interviews } from "../content/interviews";
import { articles } from "../content/sources";
import { topicOf } from "../content/library";

const outline = [
  ["javascript", "JavaScript", 9],
  ["react", "React", 10],
  ["nextjs", "Next.js", 10],
  ["full-stack", "Full-Stack", 10],
  ["system-design", "System Design", 11],
  ["dsa", "Coding & DSA", 10],
  ["cs", "CS Foundations", 8],
];
const units = tracks.flatMap((t) => t.modules);
const levels = ["Beginner", "Intermediate", "Advanced", "Senior"];
const slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

it("preserves all seven paths and progresses from beginner through one senior module", () => {
  expect(tracks.map((t) => [t.id, t.title, t.modules.length])).toEqual(outline);
  const ids = new Set<string>();
  for (const track of tracks) {
    expect(track.summary.trim().length).toBeGreaterThan(0);
    const order = track.modules.map((m) => m.level);
    expect([...new Set(order)]).toEqual(levels);
    expect(order).toEqual(
      [...order].sort((a, b) => levels.indexOf(a) - levels.indexOf(b)),
    );
    expect(order.filter((level) => level === "Senior")).toHaveLength(1);
    const prior = new Set<string>();
    for (const unit of track.modules) {
      expect(unit.id).toMatch(slug);
      expect(ids.has(unit.id), unit.id).toBe(false);
      ids.add(unit.id);
      expect(unit.requires.length > 0, unit.id).toBe(prior.size > 0);
      expect(new Set(unit.requires).size).toBe(unit.requires.length);
      for (const prerequisite of unit.requires)
        expect(
          prior.has(prerequisite),
          unit.id + " requires " + prerequisite,
        ).toBe(true);
      prior.add(unit.id);
    }
  }
});

it("connects every earlier module to senior practice", () => {
  for (const track of tracks) {
    const required = new Set(track.modules.flatMap((unit) => unit.requires));
    expect(
      track.modules
        .filter((unit) => !required.has(unit.id))
        .map((unit) => unit.id),
      track.title,
    ).toEqual([track.modules.at(-1)!.id]);
  }
});

it("maps each existing activity once to its own subject and reserves interviews for senior practice", () => {
  expect(catalogue).toHaveLength(112);
  expect(interviews).toHaveLength(21);
  const allIds = [...catalogue, ...interviews].map((item) => item.id);
  const assigned = units.flatMap((m) => m.activities);
  expect(new Set(assigned).size).toBe(assigned.length);
  expect(assigned.toSorted()).toEqual(allIds.toSorted());
  for (const [index, track] of tracks.entries()) {
    const senior = track.modules.at(-1)!;
    const group = interviews.filter((item) => item.track === track.id);
    expect(senior.activities).toEqual(
      [1, 2, 3].map(
        (offset) => "INT-" + String(index * 3 + offset).padStart(3, "0"),
      ),
    );
    expect(senior.activities).toEqual(group.map((i) => i.id));
    expect(senior.topics).toEqual(group.map((i) => i.title));
    expect(senior.minutes).toBe(
      group.reduce((sum, item) => sum + item.minutes, 0),
    );
    const practice = track.modules.slice(0, -1);
    const subject = catalogue.filter((item) => topicOf(item) === track.title);
    expect(practice.flatMap((m) => m.activities).toSorted()).toEqual(
      subject.map((i) => i.id).toSorted(),
    );
    for (const unit of practice) {
      const duration = subject
        .filter((item) => unit.activities.includes(item.id))
        .reduce((sum, item) => sum + item.minutes, 0);
      expect(unit.minutes, unit.id).toBeGreaterThanOrEqual(duration);
    }
  }
});

it("gives every module teaching material and direct HTTPS readings, including modules awaiting practice", () => {
  expect(units.some((u) => !u.activities.length)).toBe(true);
  for (const unit of units) {
    expect(unit.title.trim()).toBeTruthy();
    expect(
      unit.overview.trim().split(/\s+/).length,
      unit.id,
    ).toBeGreaterThanOrEqual(20);
    expect(Number.isInteger(unit.minutes) && unit.minutes > 0).toBe(true);
    expect(unit.topics.length).toBeGreaterThan(0);
    expect(unit.topics.every((topic) => topic.trim().length > 0)).toBe(true);
    expect(new Set(unit.topics).size).toBe(unit.topics.length);
    expect(unit.sources.length, unit.id).toBeGreaterThanOrEqual(2);
    expect(new Set(unit.sources.map((s) => s.url)).size).toBe(
      unit.sources.length,
    );
    for (const source of unit.sources) {
      expect(source.title.trim()).toBeTruthy();
      expect(source.publisher.trim()).toBeTruthy();
      expect(source.role).toBe("further");
      const target = new URL(source.url);
      expect(target.protocol).toBe("https:");
      expect(target.hostname).toContain(".");
      expect(target.username + target.password).toBe("");
      expect(target.pathname).not.toBe("/");
      expect(target.hostname).not.toMatch(
        /(^|\.)(example\.(com|net|org)|localhost)$/,
      );
    }
  }
});

it("credits the same article consistently across all learning formats", () => {
  const credits = new Map<string, string>();
  for (const { url, publisher, title } of [
    ...Object.values(articles),
    ...interviews.flatMap((problem) => problem.sources),
    ...units.flatMap((unit) => unit.sources),
  ]) {
    const credit = publisher + " · " + title;
    expect(credits.get(url) ?? credit, url).toBe(credit);
    credits.set(url, credit);
  }
});

it("matches the reviewed topic, prerequisite, activity and reading inventory", () => {
  const audit = readFileSync("docs/evidence/SYLLABUS.md", "utf8");
  const links = new Map(
    Array.from(
      audit.matchAll(/^\[(r\d+)\]: (https:\/\/\S+)/gm),
      ([, key, url]) => [key, url] as const,
    ),
  );
  const rows = audit.split(/\r?\n/).filter((line) => line.startsWith("| `"));
  expect(rows).toHaveLength(units.length);
  for (const [i, unit] of units.entries()) {
    const cells = rows[i]
      .split("|")
      .slice(1, -1)
      .map((s) => s.trim());
    expect(cells.slice(0, 6), unit.id).toEqual([
      "`" + unit.id + "`",
      unit.level,
      String(unit.minutes),
      unit.topics.join(", "),
      unit.requires.join(", ") || "—",
      unit.activities.join(", ") || "—",
    ]);
    const readings = Array.from(
      cells[6].matchAll(/\[([^\]]+)\]\[(r\d+)\]/g),
      ([, label, key]) => [
        label.replaceAll("&lt;", "<").replaceAll("&gt;", ">"),
        links.get(key),
      ],
    );
    expect(readings, unit.id).toEqual(
      unit.sources.map((s) => [s.title, s.url]),
    );
  }
});
