import { ArrowRight, ChevronLeft, CircleCheck } from "lucide-react";
import { levels, type Lesson } from "../engines/core";
import { experimentLink, itemsFor } from "../content/library";
import { skill, type Progress } from "../engines/progress";
const focus = {
  Beginner: "Change one setting and follow its effect.",
  Intermediate: "Compare strategies and explain the trade-off.",
  Advanced: "Balance competing constraints and test edge cases.",
};

export function CourseList({
  items,
  category,
  progress,
  filtered,
}: {
  items: Lesson[];
  category?: string;
  progress: Progress;
  filtered: boolean;
}) {
  const path = itemsFor("Experiments", category);
  const next = path.find((item) => !progress.passed.includes(item.id));
  const link = (item: Lesson) => experimentLink(item, !category);
  return (
    <div className="course">
      {!filtered && (
        <div className="course-start">
          <div>
            <small>
              {category ?? "Full course"} ·{" "}
              {path.filter((i) => progress.passed.includes(i.id)).length} of{" "}
              {path.length} passed
            </small>
            <strong>{next ? next.title : "All experiments passed"}</strong>
          </div>
          <a className="primary" href={link(next ?? path[0])}>
            {next
              ? path.indexOf(next) === 0
                ? "Start path"
                : "Continue path"
              : "Review path"}{" "}
            <ArrowRight aria-hidden />
          </a>
        </div>
      )}
      {levels.map((level) => {
        const group = items.filter((item) => item.difficulty === level);
        return group.length ? (
          <div key={level} className={"stage " + level}>
            <h2>
              {level} <span>{group.length}</span>
            </h2>
            <p>{focus[level]}</p>
            <div className="sequence">
              {group.map((item) => {
                const done = progress.passed.includes(item.id);
                const step = path.indexOf(item) + 1;
                return (
                  <section key={item.id}>
                    <a href={link(item)}>
                      <span className="ordinal">
                        <span className="sr-only">Step </span>
                        {String(step).padStart(2, "0")}
                      </span>
                      <div>
                        <small>
                          {item.category} · {item.id} · {level} · {item.minutes}{" "}
                          min
                        </small>
                        <h3>{item.title}</h3>
                        <p>{item.guide?.concept}</p>
                      </div>
                      <span className="course-state">
                        {done ? (
                          <CircleCheck aria-label="Passed" />
                        ) : (
                          <ArrowRight aria-hidden />
                        )}
                        {skill(progress, item.id)}
                      </span>
                    </a>
                  </section>
                );
              })}
            </div>
          </div>
        ) : null;
      })}
    </div>
  );
}

export function CourseLinks({
  item,
  wholeCourse,
}: {
  item: Lesson;
  wholeCourse: boolean;
}) {
  const path = itemsFor("Experiments", wholeCourse ? undefined : item.category);
  const index = path.indexOf(item),
    prev = path[index - 1],
    next = path[index + 1];
  const route = wholeCourse ? "#Experiments" : "#Experiments/" + item.category;
  return (
    <div
      className="course-links"
      role="group"
      aria-label="Experiment navigation"
    >
      <a
        className="link"
        href={prev ? experimentLink(prev, wholeCourse) : route}
      >
        <ChevronLeft aria-hidden />
        {prev ? "Previous" : "View path"}
      </a>
      <span>
        {index + 1} of {path.length}
      </span>
      <a
        className="link"
        href={
          next
            ? experimentLink(next, wholeCourse)
            : wholeCourse
              ? "#Progress"
              : route
        }
      >
        {next ? "Next experiment" : wholeCourse ? "View progress" : "View path"}{" "}
        <ArrowRight aria-hidden />
      </a>
    </div>
  );
}
