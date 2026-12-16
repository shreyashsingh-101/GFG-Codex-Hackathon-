import process from "node:process";
import { appendFileSync } from "node:fs";
const [
  stage,
  task,
  objective,
  result,
  next,
  commands,
  files,
  commit = "unknown",
] = process.argv.slice(2);
const time = new Date().toISOString();
appendFileSync(
  "docs/evidence/SESSION_LOG.jsonl",
  JSON.stringify({
    id: time + "-" + task,
    session: process.env.SESSION_ID ?? "cloud-01",
    time,
    stage,
    task,
    objective,
    prompt:
      "Build and verify Engineering Playground per participant specification",
    model: "GPT-6 (Codex environment description)",
    effort: "unknown",
    capabilities: "cloud workspace, terminal, file editing",
    files,
    commands,
    result,
    commit,
    next,
    evidence: "docs/evidence/README.md",
  }) + "\n",
);
