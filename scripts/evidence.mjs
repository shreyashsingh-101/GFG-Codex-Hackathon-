import { URL } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import { existsSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
// Existing Windows working trees can still contain CRLF after a pull.
const read = (p) => readFileSync(p, "utf8").replaceAll("\r\n", "\n").trim();
const markdown = [
  "AGENTS.md",
  "HANDOFF.md",
  "README.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  ...readdirSync("docs", { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".md") && !f.endsWith("SUMMARY.md"))
    .map((f) => "docs/" + f),
];
for (const file of markdown) {
  for (const [, url] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (url.startsWith("https://") || url.startsWith("http://localhost:")) {
      new URL(url);
      continue;
    }
    assert(
      existsSync(resolve(dirname(file), url.split("#")[0])),
      "Broken link in " + file + " to " + url,
    );
  }
}
const base = "docs/evidence/";
const entries = read(base + "SESSION_LOG.jsonl")
  .split("\n")
  .map((line) => JSON.parse(line));
const ids = new Set();
for (const row of entries) {
  for (const field of [
    "id",
    "time",
    "stage",
    "task",
    "session",
    "model",
    "effort",
    "capabilities",
    "commands",
    "files",
    "objective",
    "prompt",
    "result",
    "commit",
    "next",
    "evidence",
  ])
    assert.equal(
      typeof row[field] === "string" && row[field].length > 0,
      true,
      "Missing " + field,
    );
  assert.equal(new Date(row.time).toISOString(), row.time);
  assert(!ids.has(row.id), "Duplicate record");
  ids.add(row.id);
}
const index = read(base + "LIFECYCLE_MATRIX.md");
for (const stage of [
  "Understand",
  "Plan",
  "Build",
  "Test",
  "Review",
  "Document",
  "Ship",
  "Automate",
])
  assert(
    index.includes(stage) && entries.some((row) => row.stage === stage),
    "Missing " + stage,
  );
const files = [
  "docs/PRODUCT_SPEC.md",
  "docs/ARCHITECTURE.md",
  "SECURITY.md",
  base + "LIFECYCLE_MATRIX.md",
  base + "MODEL_USAGE.md",
  base + "VERIFICATION.md",
  base + "CHALLENGE_VERIFICATION.md",
  "docs/RELEASE.md",
  "docs/KNOWN_ISSUES.md",
  base + "SUBMISSION.md",
];
const result =
  [
    "# Engineering Playground · Codex evidence",
    "Development start 2026-12-16T16:39:50Z by cloud clock. Official challenge dates pending participant confirmation.",
    ...files.map(read),
    "# Session checkpoints",
    ...entries.map(
      (r) =>
        "- " + r.time + " · " + r.stage + " / " + r.task + " — " + r.result,
    ),
  ].join("\n\n") + "\n";
if (process.argv.includes("--check"))
  assert.equal(
    read(base + "SUMMARY.md"),
    result.trim(),
    "Regenerate via pnpm evidence",
  );
else writeFileSync(base + "SUMMARY.md", result);
