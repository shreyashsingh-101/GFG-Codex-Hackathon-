import { useState } from "react";
import { labFor } from "../content/cases";
import type { Unit } from "../content/curriculum";
import { noteFor } from "../content/topics";
import { QuestionCard } from "./Practice";
import { Sources } from "./Sources";

export type Panel =
  { kind: "topic"; label: string } | { kind: "experiment" | "debug" };

export default function TopicLesson({
  unit,
  panel,
}: {
  unit: Unit;
  panel: Panel;
}) {
  const [setting, setSetting] = useState(0);
  const lab = labFor(unit.id)!;
  const label = panel.kind === "topic" ? panel.label : lab.topic;
  const note = noteFor(unit, label)!;
  return (
    <div className="topic-lesson">
      <h3>
        {panel.kind === "topic"
          ? "Lesson"
          : panel.kind === "experiment"
            ? "Illustrative experiment"
            : "Debugging"}{" "}
        · {label}
      </h3>
      {panel.kind === "topic" ? (
        <>
          <p>{note.concept}</p>
          <QuestionCard question={note} />
        </>
      ) : (
        <>
          <p>{lab.setup}</p>
          {panel.kind === "experiment" ? (
            <>
              <label>
                {lab.control}
                <select
                  value={setting}
                  onChange={(e) => setSetting(Number(e.target.value))}
                >
                  {lab.settings.map(([name], index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <div
                className="model-result"
                aria-live="polite"
                aria-atomic="true"
              >
                <strong>Model result</strong>
                <p>{lab.settings[setting][1]}</p>
              </div>
            </>
          ) : (
            <QuestionCard question={lab.repair} />
          )}
        </>
      )}
      <Sources sources={[note.source]} original />
    </div>
  );
}
