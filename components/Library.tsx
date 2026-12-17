import { useState } from "react";
import { BookOpen, Bug, CircleCheck, FlaskConical } from "lucide-react";
import {
  byId,
  itemsFor,
  kindOf,
  kinds,
  labels,
  topicOf,
  topicsFor,
  type Kind,
} from "../content/library";
import { levels, type Lesson } from "../engines/core";
import { CourseList } from "./Course";
import { skill, type Progress } from "../engines/progress";

export const typeIcons = {
  Lessons: BookOpen,
  Experiments: FlaskConical,
  Debugging: Bug,
};
const introductions = {
  Lessons:
    "Learn one concept, predict the outcome and use the trace to check your reasoning.",
  Experiments:
    "Follow the full course from Beginner to Advanced, or choose a topic for a ten-step path.",
  Debugging: "Reproduce an Orbit Shop bug, find its cause and test a repair.",
};

export function ActivityLabel({ item }: { item: Lesson }) {
  const kind = kindOf(item),
    Icon = typeIcons[kind];
  return (
    <span className={"kind " + kind}>
      <Icon aria-hidden />
      {labels[kind]}
    </span>
  );
}

export function ActivityList({
  items,
  progress,
}: {
  items: Lesson[];
  progress: Progress;
}) {
  return (
    <div className="activity-list">
      {items.map((item) => (
        <section key={item.id}>
          <a href={"#" + item.id}>
            <small>
              <ActivityLabel item={item} />
              {topicOf(item)} · {item.id} · {item.difficulty} · {item.minutes}{" "}
              min
            </small>
            <h3>
              {progress.passed.includes(item.id) && (
                <CircleCheck aria-label="Passed" />
              )}{" "}
              {item.title} →
            </h3>
          </a>
          <p>
            {item.guide?.concept ??
              (kindOf(item) === "Lessons" ? item.objective : item.description)}
          </p>
          <div className="activity-footer">
            <span>
              {skill(progress, item.id)}
              {progress.practice[item.id] &&
                " · Checks attempted " + progress.practice[item.id].attempts}
            </span>
            {item.requires.map((id) => (
              <a key={id} className="link" href={"#" + id}>
                Review {byId(id)?.title}
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function Library({
  kind,
  category,
  progress,
}: {
  kind: Kind;
  category?: string;
  progress: Progress;
}) {
  const [query, search] = useState(""),
    [level, filter] = useState("");
  const topics = topicsFor(kind);
  const list = itemsFor(kind, category).filter(
    (i) =>
      (!level || level === i.difficulty) &&
      [i.title, i.domain, i.id, i.category, i.description, i.objective]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const noun = kind === "Debugging" ? "case" : labels[kind].toLowerCase();
  return (
    <>
      <p>{introductions[kind]}</p>
      <div
        className="tracks"
        role="group"
        aria-label={labels[kind] + " categories"}
      >
        {["All", ...topics].map((c) => {
          const items = itemsFor(kind, c === "All" ? undefined : c);
          return (
            <a
              key={c}
              href={"#" + kind + (c === "All" ? "" : "/" + c)}
              aria-current={(category ?? "All") === c ? "page" : undefined}
            >
              {c}{" "}
              <span>
                {items.filter((i) => progress.passed.includes(i.id)).length}/
                {items.length}{" "}
                {kind === "Debugging"
                  ? "solved"
                  : labels[kind].toLowerCase() + "s"}
              </span>
            </a>
          );
        })}
      </div>
      <div className="filters">
        <input
          type="search"
          aria-label="Search"
          placeholder={"Search " + noun + "s or IDs"}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Difficulty"
          value={level}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All levels</option>
          {(kind === "Experiments" ? levels : ["Starter", "Intermediate"]).map(
            (value) => (
              <option key={value}>{value}</option>
            ),
          )}
        </select>
      </div>
      <div className="library-links">
        <p role="status">
          {list.length} {noun}
          {list.length === 1 ? "" : "s"}
          {category && " in " + category}
        </p>
        {category &&
          kinds
            .filter((k) => k !== kind && itemsFor(k, category).length)
            .map((k) => (
              <a key={k} className="link" href={"#" + k + "/" + category}>
                {itemsFor(k, category).length} {labels[k].toLowerCase()}s →
              </a>
            ))}
      </div>
      {!list.length && (
        <div className="card">
          No matching activities.{" "}
          <button
            className="mt-3"
            onClick={() => {
              search("");
              filter("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {kind === "Experiments" ? (
        <CourseList
          items={list}
          category={category}
          progress={progress}
          filtered={!!query.trim() || !!level}
        />
      ) : (
        topics.map((topic) => {
          const items = list.filter((i) => topicOf(i) === topic);
          return items.length ? (
            <div key={topic} className={"topic " + kind}>
              <h2 className={category ? "sr-only" : undefined}>
                {topic}{" "}
                <span>
                  · {items.length} {labels[kind].toLowerCase()}
                  {items.length === 1 ? "" : "s"}
                </span>
              </h2>
              <ActivityList items={items} progress={progress} />
            </div>
          ) : null;
        })
      )}
    </>
  );
}
