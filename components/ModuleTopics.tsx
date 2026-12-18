import { lazy, Suspense, useState } from "react";
import { BookOpen, BriefcaseBusiness, Bug, FlaskConical } from "lucide-react";
import type { Unit } from "../content/curriculum";
import type { Panel } from "./TopicLesson";

// Keep detailed topic notes and models off the initial dashboard path.
const TopicLesson = lazy(() => import("./TopicLesson"));

export function ModuleTopics({ unit, track }: { unit: Unit; track: string }) {
  const [panel, select] = useState<Panel>();
  const id = "study-" + unit.id;
  function disclosure(next: Panel) {
    const active =
      panel?.kind === next.kind &&
      (next.kind !== "topic" ||
        (panel.kind === "topic" && panel.label === next.label));
    return {
      "aria-expanded": active,
      "aria-controls": id,
      onClick: () => select(active ? undefined : next),
    };
  }
  return (
    <>
      <h3 className="module-lessons">
        <BookOpen aria-hidden /> Topic lessons
      </h3>
      <ul className="unit-topics" aria-label="Topics">
        {unit.topics.map((label) => (
          <li key={label}>
            <button {...disclosure({ kind: "topic", label })}>{label}</button>
          </li>
        ))}
      </ul>
      <div className="study-actions">
        <button {...disclosure({ kind: "experiment" })}>
          <FlaskConical aria-hidden />
          Experiment
        </button>
        <button {...disclosure({ kind: "debug" })}>
          <Bug aria-hidden />
          Debugging
        </button>
        <a className="link" href={"#Interviews/" + track}>
          <BriefcaseBusiness aria-hidden /> Senior briefs
        </a>
      </div>
      <div id={id} hidden={!panel}>
        {panel && (
          <Suspense fallback={<p role="status">Loading practice…</p>}>
            <TopicLesson
              key={panel.kind === "topic" ? panel.label : panel.kind}
              unit={unit}
              panel={panel}
            />
          </Suspense>
        )}
      </div>
    </>
  );
}
