import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";
import assert from "node:assert/strict";
const read = (p) => readFileSync(p, "utf8").trim();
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
  assert(index.includes(stage), "Missing " + stage);
const files = [
  "docs/PRODUCT_SPEC.md",
  "docs/ARCHITECTURE.md",
  "SECURITY.md",
  base + "LIFECYCLE_MATRIX.md",
  base + "MODEL_USAGE.md",
  base + "VERIFICATION.md",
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
