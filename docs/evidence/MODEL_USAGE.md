# Model and capability matrix

The environment describes Codex as based on GPT-6. Exact serving build and actual effort were not exposed. No model switches or manual effort selections claimed. These are recommended levels only. Session summaries replace unavailable raw transcripts.

| Task and stage                 | Environment model / actual effort | Recommended and why                                                            | Capability and outcome                                                                                   | Evidence                              |
| ------------------------------ | --------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| M0 Understand and Plan         | GPT-6 / unknown                   | High for eligibility and isolation constraints                                 | Cloud runtime guidance, shell, Git, registry metadata. Identified blank baseline and blocked web access. | 86767ee                               |
| M1–2 Build                     | GPT-6 / unknown                   | Medium for UI and high for shared contracts                                    | Multi-file editing, shell and browser automation. Verified first prediction loop.                        | 8e945a4                               |
| M3–5 Build and Test            | GPT-6 / unknown                   | High for scheduling, invariants and failure ordering                           | Vitest and deterministic comparisons. Found missing queue drain.                                         | 92c7d58, aa86668                      |
| M6 Review and Test             | GPT-6 / unknown                   | High for data loss, security and grading                                       | Chromium, axe, screenshot inspection, lint, audit and regression tests.                                  | 2cfadf4, eeebe76, 0c85296             |
| M6 Document, Ship and Automate | GPT-6 / unknown                   | Low for formatting, medium for packaging, high for final evidence verification | Local Git archives, production build, CI authoring and Markdown generation.                              | docs/RELEASE.md and SESSION_LOG.jsonl |

No external agents, GitHub review, deployment integration, paid APIs, usage statistics or remote workflow outcomes claimed.
