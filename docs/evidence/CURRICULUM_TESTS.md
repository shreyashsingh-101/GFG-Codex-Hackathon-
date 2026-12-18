# Chromium production checks

18 December 2026 UTC. All 74 titles from the final Playwright listing have a passing result. Each row records its successful run on the production build from `16eb7d1`. Times include shared runner delays and do not measure site performance. See the [release record](CURRICULUM_RELEASE.md) for timeouts and reruns.

## [app.spec.ts](../../tests/app.spec.ts)

| Check                                                                               | Passing run | Elapsed |
| ----------------------------------------------------------------------------------- | ----------- | ------- |
| prediction and persistence                                                          | Parallel    | 1.5m    |
| dashboard, search design, real fetch and recovery                                   | Parallel    | 12.2s   |
| mobile repair, theme and map                                                        | Parallel    | 4.6s    |
| measured React commits and streamed server example                                  | Parallel    | 4.9s    |
| independent tabs preserve both achievements                                         | Parallel    | 10.5s   |
| JavaScript activities have the right introduction and replay on a narrow screen     | Serial      | 15.2s   |
| React activities have the right introduction and replay on a narrow screen          | Serial      | 12.6s   |
| Next.js activities have the right introduction and replay on a narrow screen        | Serial      | 23.7s   |
| System Design activities have the right introduction and replay on a narrow screen  | Serial      | 25.1s   |
| Full-Stack activities have the right introduction and replay on a narrow screen     | Serial      | 16.2s   |
| production response headers and store failure fallback                              | Parallel    | 9.0s    |
| failed, guided and independent checks survive reload                                | Parallel    | 12.6s   |
| worker executes allowlisted operations, rejects other text and restores valid draft | Parallel    | 10.6s   |
| observes React batching, functional updates and actual cleanup order                | Parallel    | 8.5s    |
| server flushes a Suspense fallback before inventory HTML, blocking mode waits       | Parallel    | 1.2s    |
| catalogue controls reach live client reads, with retry and bounded inputs           | Parallel    | 16.6s   |
| static and revalidated route artifacts hydrate independently                        | Parallel    | 13.6s   |
| labelled atomic strategy cannot oversell                                            | Parallel    | 6.8s    |
| traverse prerequisite graph and open a lesson with the keyboard                     | Parallel    | 9.0s    |
| range values remain on one line                                                     | Parallel    | 6.0s    |
| apply real typing cadence and follow one input through all simulated layers         | Parallel    | 16.7s   |
| slow worker can be stopped and a later run succeeds                                 | Serial      | 5.6s    |
| dark mobile navigation opens and dismisses from keyboard                            | Serial      | 3.7s    |
| leaving mobile navigation keeps the focused action visible                          | Serial      | 2.1s    |
| filter case studies, deep link and restore a repair                                 | Serial      | 9.4s    |
| a repair survives navigation in the same task as submit                             | Serial      | 7.2s    |
| legacy progress survives a burst of attempts and repeated reloads                   | Serial      | 4.6s    |
| restoring a pending receipt cannot count a committed attempt twice                  | Serial      | 3.8s    |

## [challenge-matrix.spec.ts](../../tests/challenge-matrix.spec.ts)

| Check                           | Passing run | Elapsed |
| ------------------------------- | ----------- | ------- |
| JavaScript repairs at 1440px    | Parallel    | 1.6m    |
| React repairs at 1440px         | Parallel    | 20.3s   |
| Next.js repairs at 1440px       | Parallel    | 50.7s   |
| System Design repairs at 1440px | Parallel    | 20.3s   |
| Full-Stack repairs at 1440px    | Parallel    | 22.1s   |
| JavaScript repairs at 820px     | Parallel    | 33.6s   |
| React repairs at 820px          | Parallel    | 44.6s   |
| Next.js repairs at 820px        | Parallel    | 24.0s   |
| System Design repairs at 820px  | Serial      | 9.5s    |
| Full-Stack repairs at 820px     | Serial      | 21.5s   |
| JavaScript repairs at 375px     | Serial      | 50.5s   |
| React repairs at 375px          | Serial      | 7.8s    |
| Next.js repairs at 375px        | Serial      | 6.4s    |
| System Design repairs at 375px  | Serial      | 8.2s    |
| Full-Stack repairs at 375px     | Serial      | 6.1s    |

## [course.spec.ts](../../tests/course.spec.ts)

| Check                                                                      | Passing run | Elapsed |
| -------------------------------------------------------------------------- | ----------- | ------- |
| practice in the tutorial, then earn and resume real course progress        | Serial      | 4.7s    |
| path preserves steps across filters and topic navigation                   | Serial      | 3.4s    |
| desktop keyboard users can skip navigation without losing their experiment | Serial      | 4.1s    |

## [experiments.spec.ts](../../tests/experiments.spec.ts)

| Check                                                                    | Passing run | Elapsed |
| ------------------------------------------------------------------------ | ----------- | ------- |
| discover all experiments, filter by topic and revisit the full-stack URL | Serial      | 11.7s   |
| JavaScript experiment controls, goals, progress and reset                | Serial      | 13.9s   |
| React experiment controls, goals, progress and reset                     | Serial      | 17.6s   |
| Next.js experiment controls, goals, progress and reset                   | Serial      | 14.8s   |
| System Design experiment controls, goals, progress and reset             | Serial      | 19.8s   |
| Full-Stack experiment controls, goals, progress and reset                | Serial      | 34.1s   |

## [interviews.spec.ts](../../tests/interviews.spec.ts)

| Check                                                                                      | Passing run | Elapsed |
| ------------------------------------------------------------------------------------------ | ----------- | ------- |
| the dashboard leads through seven tracks to all 21 independent briefs                      | Serial      | 25.1s   |
| mobile curriculum and interview search find every track and brief                          | Serial      | 22.0s   |
| keyboard review survives reload, updates other tabs and leaves all 112 saved checks intact | Serial      | 17.1s   |
| mobile knowledge map connects related interviews and prerequisites in dark mode            | Serial      | 5.6s    |
| blocked storage warns and keeps self-review usable until reload                            | Serial      | 2.1s    |
| returning to the same prerequisite clears filters, reopens it and restores keyboard focus  | Serial      | 6.3s    |

## [practice.spec.ts](../../tests/practice.spec.ts)

| Check                                                               | Passing run | Elapsed |
| ------------------------------------------------------------------- | ----------- | ------- |
| exercise, retry and reset are isolated in all 61 non-senior modules | Serial      | 1.4m    |

## [topics.spec.ts](../../tests/topics.spec.ts)

| Check                                                                         | Passing run | Elapsed |
| ----------------------------------------------------------------------------- | ----------- | ------- |
| JavaScript lessons, controls and repairs are reachable from the dashboard     | Serial      | 21.4s   |
| React lessons, controls and repairs are reachable from the dashboard          | Serial      | 34.9s   |
| Next.js lessons, controls and repairs are reachable from the dashboard        | Serial      | 8.6s    |
| Full-Stack lessons, controls and repairs are reachable from the dashboard     | Serial      | 10.6s   |
| System Design lessons, controls and repairs are reachable from the dashboard  | Serial      | 9.2s    |
| Coding & DSA lessons, controls and repairs are reachable from the dashboard   | Serial      | 7.9s    |
| CS Foundations lessons, controls and repairs are reachable from the dashboard | Serial      | 7.1s    |

## [workspace.spec.ts](../../tests/workspace.spec.ts)

| Check                                                                              | Passing run | Elapsed |
| ---------------------------------------------------------------------------------- | ----------- | ------- |
| reload keeps the dashboard free of focus borders and Tab still identifies controls | Serial      | 1.6s    |
| theme and learning state persist on reload and in a new tab                        | Serial      | 2.6s    |
| local storage recovers progress while IndexedDB is unavailable                     | Serial      | 5.7s    |
| a local backup can restore a missing database and ignores invalid saved values     | Serial      | 1.6s    |
| blocked local storage keeps the theme switch usable and does not break IndexedDB   | Serial      | 9.1s    |
| each topic links to separate activity lists with matching counts                   | Serial      | 13.3s   |
| search stays within a library across topic changes                                 | Serial      | 6.5s    |
| offline progress keeps earlier checks after repeated edits                         | Serial      | 2.3s    |
