import { catalogue } from "../content";
import { tracks } from "../content/curriculum";
import {
  interviewFor,
  reviewState,
  trackFor,
  trackProblems,
  unitLink,
  units,
  type Reviews,
} from "../content/study";
import { categories } from "../content/challenges/case";
import {
  byId,
  itemsFor,
  kindOf,
  kinds,
  labels,
  topicOf,
} from "../content/library";
import { skill, type Progress } from "../engines/progress";
import { ArrowRight, Waypoints } from "lucide-react";

const topics = categories.map((topic) => {
  const groups = kinds
    .map((kind) => ({
      label: labels[kind] + "s",
      items: itemsFor(kind, topic),
    }))
    .filter(({ items }) => items.length > 0);
  const count = groups.reduce((total, group) => total + group.items.length, 0);
  return { topic, groups, count };
});

export function KnowledgeMap({
  id,
  progress,
  reviews,
}: {
  id?: string;
  progress: Progress;
  reviews: Reviews;
}) {
  const problem = interviewFor(id);
  const track = trackFor(problem?.track);
  const focus = byId(id ?? "NEXT-003") ?? catalogue[0];
  const currentId = problem?.id ?? focus.id;
  const unit = units.find((u) => u.activities.includes(currentId))!;
  const before = catalogue.filter((i) => focus.requires.includes(i.id)),
    after = catalogue.filter((i) => i.requires.includes(focus.id));
  function group(items: typeof catalogue, upstream: boolean) {
    const links = items.map((i) => (
      <a key={i.id} href={"#Knowledge map/" + i.id}>
        <small>
          {i.id} · {labels[kindOf(i)]} · {skill(progress, i.id)}
        </small>
        <strong>
          {upstream ? "Requires " : ""}
          {i.title}
        </strong>
      </a>
    ));
    return (
      <div className="neighbors">
        <small>{upstream ? "Prerequisites" : "Builds on this"}</small>
        {links.slice(0, 3)}
        {links.length > 3 && (
          <details key={focus.id}>
            <summary>
              {links.length - 3} more linked{" "}
              {links.length === 4 ? "activity" : "activities"}
            </summary>
            {links.slice(3)}
          </details>
        )}
        {!items.length && (
          <p>
            {upstream
              ? "Start here without prerequisites."
              : "End of this path."}
          </p>
        )}
      </div>
    );
  }
  return (
    <>
      <h1>Knowledge map</h1>
      <p>
        Choose a topic to trace its prerequisites and see where you’ll use it
        next.
      </p>
      <label>
        Focus topic
        <select
          value={currentId}
          onChange={(e) => {
            location.hash = "Knowledge map/" + e.target.value;
          }}
        >
          {topics.map(({ topic, groups }) =>
            groups.map(({ label, items }) => (
              <optgroup key={topic + label} label={topic + " · " + label}>
                {items.map((i) => (
                  <option value={i.id} key={i.id}>
                    {i.id} · {i.title}
                  </option>
                ))}
              </optgroup>
            )),
          )}
          {tracks.map((t) => (
            <optgroup key={t.id} label={t.title + " · Interviews"}>
              {trackProblems(t.id).map((q) => (
                <option value={q.id} key={q.id}>
                  {q.id} · {q.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <a href={unitLink(unit)} className="link">
        Curriculum · {unit.title} →
      </a>
      {problem && track ? (
        <div className="graph">
          <div className="neighbors">
            <small>Review first</small>
            {unit.requires.map((required) => {
              const u = units.find((m) => m.id === required)!;
              return (
                <a key={u.id} href={unitLink(u)}>
                  {u.title}
                </a>
              );
            })}
            <a href={"#Curriculum/" + track.id}>{track.title} track</a>
          </div>
          <ArrowRight aria-hidden />
          <section aria-live="polite">
            <Waypoints aria-hidden />
            <small>
              {track.title} · {reviewState(problem, reviews)}
            </small>
            <h2>{problem.title}</h2>
            <p>{problem.brief}</p>
            <a className="primary" href={"#" + problem.id}>
              Open interview <ArrowRight aria-hidden />
            </a>
          </section>
          <ArrowRight aria-hidden />
          <div className="neighbors">
            <small>Related problems</small>
            {trackProblems(track.id)
              .filter((q) => q !== problem)
              .map((q) => (
                <a key={q.id} href={"#Knowledge map/" + q.id}>
                  {q.title}
                </a>
              ))}
          </div>
        </div>
      ) : (
        <div className="graph">
          {group(before, true)}
          <ArrowRight />
          <section aria-live="polite">
            <Waypoints />
            <small>
              {topicOf(focus)} · {labels[kindOf(focus)]} ·{" "}
              {skill(progress, focus.id)}
            </small>
            <h2>{focus.title}</h2>
            <p>{focus.objective}</p>
            <a className="primary" href={"#" + focus.id}>
              Open activity <ArrowRight />
            </a>
          </section>
          <ArrowRight />
          {group(after, false)}
        </div>
      )}
      <h2 className="mt-8">All topics</h2>
      <div className="map-topics grid gap-3 mt-4">
        {topics.map(({ topic, groups, count }) => (
          <details className="card" key={topic}>
            <summary>
              {topic} · {count} activities
            </summary>
            {groups.map(({ label, items }) => (
              <div key={label}>
                <h3>
                  {label} ({items.length})
                </h3>
                {items.map((i) => (
                  <a
                    key={i.id}
                    href={"#Knowledge map/" + i.id}
                    className="stat"
                    aria-current={currentId === i.id ? "location" : undefined}
                  >
                    <b>{i.title}</b>
                    <small>{skill(progress, i.id)}</small>
                  </a>
                ))}
              </div>
            ))}
          </details>
        ))}
      </div>
      <h2 className="mt-8">Interview practice</h2>
      <div className="map-topics grid gap-3 mt-4">
        {tracks.map((t) => (
          <details className="card" key={t.id}>
            <summary>
              {t.title} · {trackProblems(t.id).length} interviews
            </summary>
            {trackProblems(t.id).map((q) => (
              <a
                key={q.id}
                href={"#Knowledge map/" + q.id}
                className="stat"
                aria-current={q === problem ? "location" : undefined}
              >
                <b>{q.title}</b>
                <small>{reviewState(q, reviews)}</small>
              </a>
            ))}
          </details>
        ))}
      </div>
    </>
  );
}
