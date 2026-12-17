import {
  ArrowRight,
  BriefcaseBusiness,
  ListTree,
  Atom,
  Boxes,
  Braces,
  GraduationCap,
  Layers,
  Server,
} from "lucide-react";
import { catalogue } from "../content";
import { interviews } from "../content/interviews";
import { tracks } from "../content/curriculum";
import {
  reviewedCount,
  reviewState,
  trackProblems,
  units,
  type Reviews,
} from "../content/study";
import { categories } from "../content/challenges/case";
import {
  byId,
  course,
  experimentLink,
  learningOrder,
  itemsFor,
  kinds,
  labels,
} from "../content/library";
import { recommend } from "../engines/core";
import { skill, type Progress } from "../engines/progress";
import { ActivityLabel, ActivityList, typeIcons } from "./Library";

export const topicIcons = [Braces, Atom, Boxes, Server, Layers];
const descriptions = [
  "Execution, scope and async work",
  "State, effects and rendering",
  "Boundaries and data fetching",
  "Caching, traffic and scaling",
  "Search, delivery and checkout",
];

function ProgressSummary({ progress }: { progress: Progress }) {
  const ratio = progress.passed.length / catalogue.length;
  return (
    <section className="summary">
      <h2>Your progress</h2>
      <div className="flex items-center gap-5 my-5">
        <div
          className="ring"
          style={{
            backgroundImage:
              "conic-gradient(var(--green) " +
              ratio * 360 +
              "deg,var(--border) 0)",
          }}
        >
          <b>{Math.round(ratio * 100)}%</b>
        </div>
        <div>
          <strong>
            {progress.passed.length} of {catalogue.length}
          </strong>
          <p>Checks passed</p>
        </div>
      </div>
      {kinds.map((kind) => {
        const items = itemsFor(kind);
        return (
          <a className="stat" key={kind} href={"#" + kind}>
            {labels[kind]}s{" "}
            <b>
              {items.filter((i) => progress.passed.includes(i.id)).length} /{" "}
              {items.length}
            </b>
          </a>
        );
      })}
    </section>
  );
}

type OverviewProps = { progress: Progress; reviews: Reviews };
export function Dashboard({ progress, reviews }: OverviewProps) {
  const next = recommend(learningOrder, progress.passed) ?? catalogue[0];
  const latest = byId(progress.recent[0]) ?? next;
  const nextExperiment = course.find((i) => !progress.passed.includes(i.id));
  const step = nextExperiment ? course.indexOf(nextExperiment) + 1 : 1;
  return (
    <>
      <p>Explore how code, requests and data move through Orbit Shop.</p>
      <div className="hero">
        <small>
          <GraduationCap aria-hidden />
          Experiment course · {course.length} steps
        </small>
        <h2>
          {nextExperiment && step > 1
            ? "Continue your course"
            : "From beginner to advanced"}
        </h2>
        <p>
          {step > 1 && nextExperiment
            ? "Step " + step + " · " + nextExperiment.title
            : "Start with two shopping baskets. Work up to a flash sale with a database under load."}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            className="primary"
            href={experimentLink(nextExperiment ?? course[0], true)}
          >
            {!nextExperiment
              ? "Review course"
              : step === 1
                ? "Start course"
                : "Continue course"}{" "}
            <ArrowRight aria-hidden />
          </a>
          <a className="underline font-semibold" href="#Tutorial">
            Take the tutorial
          </a>
          <a className="underline font-semibold" href="#Experiments">
            All {itemsFor("Experiments").length} experiments
          </a>
        </div>
      </div>
      <div className="study-entry">
        <a href="#Curriculum">
          <ListTree aria-hidden />
          <span>
            <b>Explore the curriculum</b>
            <span>
              {tracks.length} tracks · {units.length} modules
            </span>
          </span>
          <ArrowRight aria-hidden />
        </a>
        <a href="#Interviews">
          <BriefcaseBusiness aria-hidden />
          <span>
            <b>Senior interview problems</b>
            <span>
              {reviewedCount(interviews, reviews)} of {interviews.length}{" "}
              self-reviewed
            </span>
          </span>
          <ArrowRight aria-hidden />
        </a>
      </div>
      <div className="homegrid">
        <div>
          <h2 className="mb-4">Learning labs</h2>
          <div className="lab-list">
            {categories.map((topic, index) => {
              const Icon = topicIcons[index];
              return (
                <div key={topic} className="lab-card">
                  <div className="lab-title">
                    <span className={"badge b" + index}>
                      <Icon aria-hidden />
                    </span>
                    <div>
                      <h3>{topic}</h3>
                      <p>{descriptions[index]}</p>
                    </div>
                  </div>
                  <div className="lab-links">
                    {kinds.map((kind) => {
                      const items = itemsFor(kind, topic),
                        Symbol = typeIcons[kind];
                      if (!items.length) return null;
                      const n = items.filter((i) =>
                        progress.passed.includes(i.id),
                      ).length;
                      const count = n + " / " + items.length;
                      const name = labels[kind].toLowerCase() + "s";
                      return (
                        <a
                          key={kind}
                          className={kind}
                          aria-label={topic + " " + count + " " + name}
                          href={"#" + kind + "/" + topic}
                        >
                          <Symbol aria-hidden />
                          <span>
                            <b>{count}</b> {name}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="overview-side">
          <ProgressSummary progress={progress} />
          <a className="card resume" href={"#" + latest.id}>
            <small>
              {progress.recent.length ? "Continue learning" : "Start learning"}
            </small>
            <h3>{latest.title} →</h3>
            <ActivityLabel item={latest} />
          </a>
          <div className="card featured">
            <small>Featured · {byId("EXP-001")?.difficulty}</small>
            <h3>{byId("EXP-001")?.title}</h3>
            <a className="link" href="#EXP-001">
              Launch experiment <ArrowRight aria-hidden />
            </a>
          </div>
          <a className="link" href="#Progress">
            View progress →
          </a>
        </div>
      </div>
    </>
  );
}

export function ProgressPage({ progress, reviews }: OverviewProps) {
  const partial = interviews.filter(
    (problem) => reviewState(problem, reviews) === "In review",
  );
  const next = recommend(learningOrder, progress.passed);
  const recent = progress.recent.map((id) => byId(id)!);
  return (
    <>
      <p>Each activity counts once, however many times you try it.</p>
      <div className="homegrid mt-6">
        <section className="skills">
          <h2>Skills demonstrated</h2>
          <p>
            {progress.passed
              .filter((id) =>
                ["Demonstrated", "Mastered"].includes(skill(progress, id)),
              )
              .map((id) => byId(id)?.title)
              .join(" · ") ||
              "Try a design without hints or predict before revealing the result."}
          </p>
          <h2>Mastered</h2>
          <p>
            {progress.passed
              .filter((id) => skill(progress, id) === "Mastered")
              .map((id) => byId(id)?.title)
              .join(" · ") ||
              "Pass two different configurations independently where available. Single-solution repairs stop at Demonstrated."}
          </p>
          <h2>Needs practice</h2>
          <p>
            {recent
              .filter((i) => skill(progress, i.id) === "Needs practice")
              .map((i) => i.title)
              .join(" · ") || "No outstanding retries."}
          </p>
          <a className="link" href={"#" + (next ?? catalogue[0]).id}>
            {next ? "Next practice" : "Review"} · {(next ?? catalogue[0]).title}{" "}
            →
          </a>
        </section>
        <ProgressSummary progress={progress} />
      </div>
      <section className="mt-6">
        <div className="track-heading">
          <h2>Interview self-reviews</h2>
          <a href="#Interviews" className="link">
            All problems <ArrowRight aria-hidden />
          </a>
        </div>
        <p>
          {reviewedCount(interviews, reviews)} of {interviews.length} reviewed.
          These do not change your automated check score.
        </p>
        {partial.map((problem) => (
          <a
            key={problem.id}
            href={"#" + problem.id}
            className="link block mb-2"
          >
            Continue reviewing {problem.title} →
          </a>
        ))}
        <div className="grid gap-x-6 sm:grid-cols-2">
          {tracks.map((t) => {
            const list = trackProblems(t.id);
            return (
              <a className="stat" key={t.id} href={"#Interviews/" + t.id}>
                {t.title}{" "}
                <b>
                  {reviewedCount(list, reviews)} / {list.length}
                </b>
              </a>
            );
          })}
        </div>
      </section>
      <h2 className="mt-6 mb-4">Recently explored</h2>
      {recent.length ? (
        <ActivityList items={recent} progress={progress} />
      ) : (
        <p>Change a setting or check an answer to start your history.</p>
      )}
    </>
  );
}
