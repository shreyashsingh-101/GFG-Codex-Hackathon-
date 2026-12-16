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
    session: process.env.SESSION_ID ?? "unknown",
    time,
    stage,
    task,
    objective,
    prompt: process.env.EVIDENCE_PROMPT ?? objective,
    model: process.env.EVIDENCE_MODEL ?? "unknown",
    effort: process.env.EVIDENCE_EFFORT ?? "unknown",
    capabilities: process.env.EVIDENCE_TOOLS ?? "terminal",
    files,
    commands,
    result,
    commit,
    next,
    evidence: "docs/evidence/README.md",
  }) + "\n",
);
