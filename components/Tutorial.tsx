import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Lightbulb,
  RotateCcw,
  ShoppingBasket,
} from "lucide-react";
import { adapters } from "../content";
import { byId, kinds, labels } from "../content/library";
import { evaluate, execute } from "../engines/core";
import { typeIcons } from "./Library";

const practice = byId("EXP-004")!;
const defaults = practice.controls.map((control) => control.start);
const activities = {
  Lessons: "Learn one idea and predict what will happen.",
  Experiments:
    "Read Theory, then use Practical to test a design against its targets.",
  Debugging:
    "Reproduce a bug, change the faulty setting and check your repair.",
};

export function Tutorial() {
  const [values, setValues] = useState(defaults);
  const [feedback, setFeedback] = useState("");
  const [hint, setHint] = useState(false);
  const result = execute(practice, values, adapters[practice.adapter]);

  function checkDesign() {
    if (evaluate(result, "")) {
      setFeedback(
        "Passed. Each basket has its own counter, so changing one leaves the other alone.",
      );
    } else {
      const missed = Object.entries(result.checks!)
        .filter(([, passed]) => !passed)
        .map(([target]) => target);
      setFeedback(
        "Try again. Change the settings until " + missed.join(" and ") + ".",
      );
    }
  }

  return (
    <>
      <p>
        Try a quick check in Orbit Shop. This practice leaves your course
        progress unchanged.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <section>
          <h2>Fill two baskets</h2>
          <p>
            Each basket starts with two items. Use the dropdowns to add items
            until A holds seven and B holds four.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {practice.controls.map((control, index) => {
              const basket = index === 0 ? "A" : "B";
              const count = Number(result.metrics[basket]);
              return (
                <div key={control.label}>
                  <label>
                    {control.label}
                    <select
                      value={values[index]}
                      onChange={(event) => {
                        setValues(
                          values.with(index, Number(event.target.value)),
                        );
                        setFeedback("");
                      }}
                    >
                      {control.options!.map((option, i) => (
                        <option key={option} value={i}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="rounded-lg bg-[var(--mint)] p-3 text-[var(--green)]">
                    <strong aria-live="polite" aria-atomic="true">
                      <ShoppingBasket aria-hidden /> {basket} · {count} items
                    </strong>
                    <div className="mt-2 flex flex-wrap gap-1" aria-hidden>
                      {Array.from({ length: count }, (_, i) => (
                        <span
                          key={i}
                          className="size-2 rounded-full bg-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="primary" onClick={checkDesign}>
              <Check aria-hidden /> Check design
            </button>
            <button disabled={hint} onClick={() => setHint(true)}>
              <Lightbulb aria-hidden /> Hint
            </button>
            <button
              onClick={() => {
                setValues(defaults);
                setHint(false);
                setFeedback("Reset. Each basket has one extra item again.");
              }}
            >
              <RotateCcw aria-hidden /> Reset
            </button>
          </div>
          <div role="status">
            {hint && (
              <p>
                Subtract the two starting items from each target to find how
                many to add.
              </p>
            )}
            {feedback && <p>{feedback}</p>}
          </div>
        </section>
        <section>
          <h2>Follow a run in the course</h2>
          <ol className="list-decimal pl-5 marker:font-bold marker:text-[var(--green)]">
            <li>
              <strong>Change one setting.</strong> Pick a dropdown option or
              adjust a number by dragging a slider or using the arrow keys.
              Predict which result will change.
            </li>
            <li className="mt-3">
              <strong>Watch the events.</strong> Use Step for one event, Run for
              automatic playback or Finish to jump to the final totals.
            </li>
            <li className="mt-3">
              <strong>Check your work.</strong> Choose Check design to test all
              targets together. If one misses, use Hint, change a setting and
              check again.
            </li>
          </ol>
        </section>
      </div>
      <section className="mt-4">
        <h2>Choose your next activity</h2>
        <p>
          Open the{" "}
          <a className="link underline" href="#Curriculum">
            curriculum
          </a>{" "}
          and choose one of seven tracks. Expand a module to see the topics,
          prerequisites, sources and available practice. Search across tracks by
          skill or problem title. Select a topic for a short lesson and
          question. Use <strong>Experiment</strong> to compare two settings in
          an illustrative model. In <strong>Debugging</strong>, choose a repair
          and check its effect. Open <strong>Try it yourself</strong> to work
          through an example in your own editor, then test your reasoning with a
          separate quick check. You can retry without changing your saved score.
        </p>
        <div className="grid gap-x-5 md:grid-cols-2">
          {kinds.map((kind) => {
            const Icon = typeIcons[kind];
            return (
              <div key={kind}>
                <a className={"kind " + kind} href={"#" + kind}>
                  <Icon aria-hidden /> {labels[kind]} <ArrowRight aria-hidden />
                </a>
                <p>{activities[kind]}</p>
              </div>
            );
          })}
          <div>
            <a href="#Interviews" className="kind Interviews">
              <BriefcaseBusiness aria-hidden /> Interview problem{" "}
              <ArrowRight aria-hidden />
            </a>
            <p>
              Read the brief, then solve it in your own editor with JavaScript
              or SQL, or sketch the requested design. Use the example and tick
              each review criterion you meet. Your checklist stays in this
              browser, separate from your passed checks.
            </p>
          </div>
        </div>
        <p>
          Follow the experiments from Beginner through Intermediate to Advanced.
          Find prerequisite lessons in the{" "}
          <a className="link underline" href="#Knowledge map/EXP-004">
            Knowledge map
          </a>{" "}
          and see what needs practice in{" "}
          <a className="link underline" href="#Progress">
            Progress
          </a>
          .
        </p>
        <a className="primary" href="#Course/EXP-004">
          Start course <ArrowRight aria-hidden />
        </a>
      </section>
    </>
  );
}
