import { useState } from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Boxes,
  Braces,
  BriefcaseBusiness,
  ChevronDown,
  CircleCheck,
  Clock3,
  Cpu,
  GitFork,
  Layers,
  Search,
  Server,
} from "lucide-react";
import { tracks, type Track, type Unit } from "../content/curriculum";
import { byId, kindOf, labels } from "../content/library";
import {
  interviewFor,
  matchesUnit,
  moduleProgress,
  reviewedCount,
  reviewState,
  trackProblems,
  unitFor,
  unitLink,
  units,
  type Reviews,
} from "../content/study";
import { typeIcons } from "./Library";
import { Sources } from "./Sources";
import { Practice } from "./Practice";
import { ModuleTopics } from "./ModuleTopics";

export const trackIcons = [Braces, Atom, Boxes, Layers, Server, GitFork, Cpu];
export function StudySearch({
  query,
  update,
  label,
  placeholder,
}: {
  query: string;
  update: (value: string) => void;
  label: string;
  placeholder: string;
}) {
  return (
    <div className="study-search">
      <Search aria-hidden />
      <input
        type="search"
        aria-label={label}
        value={query}
        placeholder={placeholder}
        onChange={(e) => update(e.target.value)}
      />
      {query && <button onClick={() => update("")}>Clear</button>}
    </div>
  );
}

function ActivityRow({
  id,
  passed,
  reviews,
}: {
  id: string;
  passed: string[];
  reviews: Reviews;
}) {
  const item = byId(id);
  const problem = interviewFor(id);
  const kind = item ? kindOf(item) : "Interviews";
  const Icon = item ? typeIcons[kindOf(item)] : BriefcaseBusiness;
  const done = problem
    ? reviewState(problem, reviews) === "Reviewed"
    : passed.includes(id);
  return (
    <a className="syllabus-activity" href={"#" + id}>
      <span className={"kind " + kind}>
        <Icon aria-hidden />
        {kind === "Interviews" ? "Interview" : labels[kind]}
      </span>
      <b>{item?.title ?? problem?.title}</b>
      {done && <CircleCheck aria-label={problem ? "Reviewed" : "Passed"} />}
      <ArrowRight aria-hidden />
    </a>
  );
}

function ModuleRow({
  track,
  unit,
  n,
  expanded,
  passed,
  reviews,
}: {
  track: string;
  unit: Unit;
  n: number;
  expanded: boolean;
  passed: string[];
  reviews: Reviews;
}) {
  return (
    <details className={"syllabus-unit " + unit.level} open={expanded}>
      <summary id={"module-" + unit.id}>
        <span className="unit-number">{String(n).padStart(2, "0")}</span>
        <span className="unit-info">
          <span className="unit-meta">
            <strong>
              {unit.level === "Senior"
                ? "Senior interview practice"
                : unit.level}
            </strong>
            <span>
              <Clock3 aria-hidden /> {unit.minutes} min
            </span>
          </span>
          <b>{unit.title}</b>
        </span>
        <span className="unit-status">
          {moduleProgress(unit, passed, reviews)}
        </span>
        <ChevronDown aria-hidden />
      </summary>
      <div className="unit-body">
        <p>{unit.overview}</p>
        <div className="unit-requires">
          {unit.requires.length ? (
            <>
              Review first{" "}
              {unit.requires.map((id) => {
                const required = unitFor(id)!;
                return (
                  <a
                    key={id}
                    href={unitLink(required)}
                    className="link underline"
                  >
                    {required.title}
                  </a>
                );
              })}
            </>
          ) : (
            "No prerequisites"
          )}
        </div>
        {unit.level !== "Senior" && (
          <>
            <ModuleTopics unit={unit} track={track} />
            <Practice id={unit.id} />
          </>
        )}
        {unit.activities.length ? (
          unit.activities.map((id) => (
            <ActivityRow key={id} id={id} reviews={reviews} passed={passed} />
          ))
        ) : (
          <p className="sample">
            <BookOpen aria-hidden /> Graded labs are planned for this module.
            The activities above are for practice and leave your score
            unchanged.
          </p>
        )}
        <Sources sources={unit.sources} />
      </div>
    </details>
  );
}

export function Curriculum({
  track,
  selected,
  passed,
  reviews,
}: {
  track: Track;
  selected?: string;
  passed: string[];
  reviews: Reviews;
}) {
  const [query, search] = useState("");
  const searching = !!query.trim();
  const results = (searching ? tracks : [track])
    .map((t) => ({
      track: t,
      list: t.modules.filter((u) => !searching || matchesUnit(u, query)),
    }))
    .filter((group) => group.list.length);
  const count = results.reduce((n, g) => n + g.list.length, 0);
  const focus = track.modules.find((u) => u.id === selected);
  return (
    <>
      <p>
        {tracks.length} tracks · {units.length} modules. Choose a track or
        search across the whole curriculum.
      </p>
      <StudySearch
        label="Search curriculum"
        placeholder="Search topics, activities and interviews"
        query={query}
        update={search}
      />
      <div className="study-layout">
        <div className="track-index" role="group" aria-label="Study tracks">
          {tracks.map((t, i) => {
            const Icon = trackIcons[i];
            const problems = trackProblems(t.id);
            const checks = t.modules
              .flatMap((u) => u.activities)
              .filter((id) => byId(id));
            return (
              <a
                key={t.id}
                href={"#Curriculum/" + t.id}
                onClick={() => search("")}
                aria-current={!searching && t === track ? "page" : undefined}
              >
                <Icon aria-hidden />
                <span>
                  <b>{t.title}</b>
                  <span className="index-count">
                    {checks.length > 0 &&
                      checks.filter((id) => passed.includes(id)).length +
                        "/" +
                        checks.length +
                        " passed · "}
                    {reviewedCount(problems, reviews)}/{problems.length}{" "}
                    reviewed
                  </span>
                </span>
              </a>
            );
          })}
        </div>
        <div className="syllabus">
          <div role="status" className={searching ? "result-count" : "sr-only"}>
            {count
              ? count + (count === 1 ? " module" : " modules")
              : "No matching modules. Try another topic or clear your search."}
          </div>
          {results.map(({ track: t, list }) => (
            <div key={t.id} className="track-units">
              <div className="track-heading">
                <h2>{t.title}</h2>
                <a href={"#Interviews/" + t.id} className="link">
                  Interview problems <ArrowRight aria-hidden />
                </a>
              </div>
              {!searching && <p>{t.summary}</p>}
              {list.map((u) => (
                <ModuleRow
                  key={u.id + ":" + searching}
                  track={t.id}
                  unit={u}
                  n={t.modules.indexOf(u) + 1}
                  expanded={searching || u === (focus ?? track.modules[0])}
                  passed={passed}
                  reviews={reviews}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
