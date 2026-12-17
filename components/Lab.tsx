import { RequestPath } from "./RequestPath";
import { course, itemsFor } from "../content/library";
import { CourseLinks } from "./Course";
import { ActivityLabel } from "./Library";
import { orbitLink } from "../engines/orbit";
import dynamic from "next/dynamic";
const LoopEditor = dynamic(
  () => import("./LoopEditor").then((m) => m.LoopEditor),
  { loading: () => <p>Loading schedule editor…</p> },
);
import { Batch, Effects } from "./ReactLab";
import { SaleFlow } from "./Flow";
import { Diagram } from "./Diagram";
import { Measure, Search } from "./Observed";
import { useEffect, useState, useMemo } from "react";
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Lightbulb,
  Check,
} from "lucide-react";
import type { Activity } from "../engines/progress";
import { catalogue, adapters } from "../content";
import { type Lesson, evaluate, execute } from "../engines/core";
export function Lab({
  item,
  initial,
  db,
  update,
  passed,
  practice,
  wholeCourse = false,
}: {
  wholeCourse?: boolean;
  item: Lesson;
  initial?: number[];
  db?: IDBDatabase;
  update: (v: number[], outcome?: Activity["outcome"]) => void;
  passed: boolean;
  practice: string;
}) {
  const defaults = item.controls.map((c) => c.start);
  const [values, set] = useState(initial ?? defaults),
    [answer, input] = useState(""),
    [feedback, say] = useState(""),
    [hints, hint] = useState(0),
    [step, seek] = useState(-1),
    [epoch, restart] = useState(0),
    [playing, play] = useState(false);
  const adapter = adapters[item.adapter],
    result = useMemo(
      () => execute(item, values, adapter),
      [item, values, adapter],
    );
  const last = result.rows.length - 1,
    active = playing && step < last;
  useEffect(() => {
    if (active) {
      const t = setTimeout(() => seek((s) => s + 1), last > 30 ? 90 : 550);
      return () => clearTimeout(t);
    }
  }, [active, step, last]);
  const debug = item.domain === "Debugging",
    exp = item.domain === "Experiments",
    row = result.rows[step];
  function change(v: number[]) {
    set(v);
    input("");
    say("");
    play(false);
    seek(-1);
    update(v);
  }
  return (
    <>
      <small className="activity-meta">
        <ActivityLabel item={item} />
        {item.id} / {item.difficulty} / {item.minutes} min{" "}
        {passed ? " · Passed" : ""} {practice !== "Passed" && " · " + practice}
      </small>
      <div className="flex flex-wrap gap-3 my-2">
        <a
          className="link"
          href={
            wholeCourse
              ? "#Experiments"
              : "#" + item.domain + (item.category ? "/" + item.category : "")
          }
        >
          ←{" "}
          {wholeCourse
            ? "All experiments"
            : item.category
              ? item.category + (exp ? " experiments" : " challenges")
              : item.domain}
        </a>
        {item.requires.map((id) => (
          <a key={id} href={"#" + id} className="link">
            Review · {catalogue.find((i) => i.id === id)?.title}
          </a>
        ))}
      </div>
      {item.guide && (
        <div className={"step-label " + item.difficulty}>
          {wholeCourse ? "Full course" : item.category} · Step{" "}
          {wholeCourse ? course.indexOf(item) + 1 : item.guide.order} of{" "}
          {wholeCourse
            ? course.length
            : itemsFor("Experiments", item.category).length}{" "}
          · {item.difficulty}
        </div>
      )}
      <h1>{item.title}</h1>
      {item.guide ? (
        <div className="guide">
          <section>
            <h2>
              <span aria-hidden>01</span>Theory
            </h2>
            <strong>{item.guide.concept}</strong>
            <p>{item.guide.theory}</p>
          </section>
          <section>
            <h2>
              <span aria-hidden>02</span>Practical
            </h2>
            <p>{item.description}</p>
            <p>{item.guide.practical}</p>
          </section>
        </div>
      ) : (
        <div className={"intro " + (debug ? "Debugging" : "Lessons")}>
          <h2>{debug ? "The incident" : "Key idea"}</h2>
          <p>{item.description}</p>
        </div>
      )}
      <div className="split">
        <section>
          <div className="flex justify-between items-center">
            <h2>
              {debug
                ? "Repair the scenario"
                : exp
                  ? "Configure Orbit Shop"
                  : "Knowledge check"}
            </h2>
            <button
              onClick={() => {
                change(defaults);
                hint(0);
                restart((e) => e + 1);
              }}
            >
              <RotateCcw /> Reset
            </button>
          </div>
          {item.guide && (
            <div className="goal">
              <strong>What to check</strong>
              {item.guide.check}
            </div>
          )}
          {item.controls.map((c, i) =>
            c.radio && c.options ? (
              <fieldset className="variants" key={c.label}>
                <legend>{c.label}</legend>
                {c.options.map((label, index) => (
                  <label key={label}>
                    <input
                      type="radio"
                      name={c.label}
                      value={index}
                      checked={values[i] === index}
                      onChange={() => change(values.with(i, index))}
                    />
                    {label}
                  </label>
                ))}
              </fieldset>
            ) : (
              <div className="setting" key={c.label}>
                <label htmlFor={"setting-" + i}>{c.label}</label>
                {item.guide && (
                  <p id={"help-" + i} className="control-help">
                    {item.guide.controls[c.label]}
                  </p>
                )}
                {c.options ? (
                  <select
                    id={"setting-" + i}
                    aria-describedby={item.guide ? "help-" + i : undefined}
                    value={values[i]}
                    onChange={(e) => change(values.with(i, +e.target.value))}
                  >
                    {c.options.map((o, j) => (
                      <option key={o} value={j}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="range-control">
                    <input
                      id={"setting-" + i}
                      aria-describedby={item.guide ? "help-" + i : undefined}
                      type="range"
                      min={0}
                      max={c.max}
                      value={values[i]}
                      onChange={(e) => change(values.with(i, +e.target.value))}
                    />
                    <b>{values[i]}</b>
                  </div>
                )}
              </div>
            ),
          )}
          {result.code && <pre>{result.code}</pre>}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const ok = evaluate(result, answer);
              say(
                ok ? "Passed. " + item.solution : "Try again. " + item.hints[0],
              );
              update(
                values,
                !ok
                  ? "retry"
                  : hints > 0 || (result.pass === undefined && step >= 0)
                    ? "guided"
                    : "independent",
              );
            }}
          >
            {result.pass === undefined ? (
              <label>
                {item.question}
                <input
                  required
                  value={answer}
                  maxLength={60}
                  onChange={(e) => {
                    input(e.target.value);
                    say("");
                  }}
                  placeholder="Your prediction"
                />
              </label>
            ) : (
              <p className="goal">
                <strong>{exp ? "Design target" : "Expected behavior"}</strong>
                {exp ? item.question.replace(/^Target /, "") : item.question}
              </p>
            )}
            <div className="flex gap-2 flex-wrap">
              <button className="primary">
                <Check /> Check {debug ? "fix" : exp ? "design" : "answer"}
              </button>
              <button
                type="button"
                disabled={hints === item.hints.length}
                onClick={() => hint(hints + 1)}
              >
                <Lightbulb />
                Hint
              </button>
            </div>
            <p role="status">{feedback}</p>
            {feedback && result.checks && (
              <ul className="checklist">
                {Object.entries(result.checks).map(([name, ok]) => (
                  <li key={name}>
                    <b>{ok ? "Pass" : "Retry"}</b> {name}
                  </li>
                ))}
              </ul>
            )}
            {item.hints.slice(0, hints).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </form>
          <a
            className="link"
            href={item.reference}
            target="_blank"
            rel="noreferrer"
          >
            Reference ↗ · {item.technology}
          </a>
        </section>
        <section>
          <small>
            {result.rows[0].origin} ·{" "}
            {result.rows[0].origin === "simulated"
              ? "virtual ms"
              : "ordered steps"}
          </small>
          <h2>Execution trace</h2>
          {item.adapter === "sale" && (
            <SaleFlow result={result} values={values} />
          )}
          <div className="flex gap-2 flex-wrap my-3">
            <button
              className="primary"
              onClick={() => {
                if (step === last) seek(0);
                else if (step < 0) seek(0);
                play(!active);
              }}
            >
              {active ? (
                <>
                  <Pause />
                  Pause
                </>
              ) : (
                <>
                  <Play />
                  {step === last ? "Replay" : step < 0 ? "Run" : "Resume"}
                </>
              )}
            </button>
            <button
              disabled={step === last}
              onClick={() => {
                play(false);
                seek(step + 1);
              }}
            >
              <StepForward /> Step
            </button>
            <button
              onClick={() => {
                play(false);
                seek(last);
              }}
            >
              Finish
            </button>
          </div>
          {result.comparison && (
            <div className="comparison">
              <h3>Starter vs current</h3>
              <p className="control-help">
                Starter uses the original settings. Current updates as you
                change a control. Compare the two values for each target.
              </p>
              {result.comparison.map(({ key, start, current }) => (
                <div key={key}>
                  <b>{key}</b>
                  {(["Starter", "Current"] as const).map((label, index) => {
                    const value = index ? current : start;
                    return (
                      <div key={label}>
                        <span>{label}</span>
                        <progress
                          aria-label={key + " · " + label}
                          max={Math.max(start, current, 1)}
                          value={value}
                        />
                        <strong>{value}</strong>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
          {!result.comparison && exp && (
            <Diagram result={result} adapter={item.adapter} step={step} />
          )}
          {!row ? (
            <p>
              {debug
                ? "Run the starter to reproduce the issue. Change the policy, then check your fix."
                : exp
                  ? "Run to follow each event or finish to inspect the totals."
                  : "Make a prediction, then run or step through the trace."}
            </p>
          ) : (
            <>
              <p id="trace-help" className="control-help">
                Drag the trace slider or press the arrow keys to revisit an
                event. Moving it pauses playback and keeps your settings.
              </p>
              <input
                aria-label="Trace position"
                aria-describedby="trace-help"
                type="range"
                min={0}
                max={last}
                value={step}
                onChange={(e) => {
                  play(false);
                  seek(+e.target.value);
                }}
              />
              <h3>
                {step + 1} / {last + 1} · {row.description}
              </h3>
              <dl>
                {Object.entries(row.payload).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {item.adapter === "search" && (
                <RequestPath
                  rows={result.rows}
                  current={row}
                  jump={(i) => {
                    play(false);
                    seek(i);
                  }}
                />
              )}
              {step === last && (
                <>
                  <h3>Final results</h3>
                  <dl>
                    {Object.entries(result.metrics).map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
              {result.rows
                .slice(Math.max(0, step - 6), step + 1)
                .reverse()
                .map((r) => (
                  <div key={r.id} className="log">
                    {r.time} · {r.source}{" "}
                    {r.correlation && " #" + r.correlation} → {r.description}
                  </div>
                ))}
            </>
          )}
        </section>
      </div>
      {exp && <CourseLinks item={item} wholeCourse={wholeCourse} />}
      <div className="mt-4" key={epoch}>
        {item.adapter === "loop" && (
          <LoopEditor
            db={db}
            starter={result.code!}
            onCheck={(ok) => update(values, ok ? "independent" : "retry")}
          />
        )}
        {item.adapter === "state" && (
          <Batch key={values.join()} n={values[0]} functional={!!values[1]} />
        )}
        {item.adapter === "effects" && <Effects />}
        {item.adapter === "search" && (
          <Search
            key={values[2]}
            delay={values[2]}
            apply={(ms) => {
              change(values.with(1, ms));
              document.getElementById("setting-1")?.focus();
            }}
          />
        )}
        {item.adapter === "memo" && (
          <Measure key={values.join()} stable={!!values[1]} work={values[2]} />
        )}
        {(item.domain === "Next.js" || item.adapter === "catalogue") &&
          (process.env.NEXT_PUBLIC_PAGES_BASE ? (
            <section>
              <h2>See static delivery</h2>
              <p>
                This GitHub Pages edition serves prebuilt HTML. Run the full
                Next.js app locally to observe server streaming, live reads and
                regeneration with these settings.
              </p>
              <a
                className="link"
                href={process.env.NEXT_PUBLIC_PAGES_BASE + "/orbit/static/"}
                target="_blank"
                rel="noreferrer"
              >
                Open static catalogue ↗
              </a>
            </section>
          ) : (
            <a
              className="link"
              target="_blank"
              rel="noreferrer"
              href={
                orbitLink(item.adapter, values) +
                (orbitLink(item.adapter, values).includes("?") ? "&" : "?") +
                "from=" +
                item.id
              }
            >
              Open live Next.js example ↗
            </a>
          ))}
      </div>
    </>
  );
}
