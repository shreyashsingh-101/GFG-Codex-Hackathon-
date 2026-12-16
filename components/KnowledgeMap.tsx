import { catalogue } from "../content";
import { skill, type Progress } from "../engines/progress";
import { ArrowRight, Waypoints } from "lucide-react";
export function KnowledgeMap({
  id,
  progress,
}: {
  id?: string;
  progress: Progress;
}) {
  const focus =
    catalogue.find((i) => i.id === (id ?? "NEXT-003")) ?? catalogue[0];
  const before = catalogue.filter((i) => focus.requires.includes(i.id)),
    after = catalogue.filter((i) => i.requires.includes(focus.id));
  const domains = [...new Set(catalogue.map((i) => i.domain))];
  function group(items: typeof catalogue, upstream: boolean) {
    return (
      <div className="neighbors">
        <small>{upstream ? "Prerequisites" : "Builds on this"}</small>
        {items.map((i) => (
          <a key={i.id} href={"#Knowledge map/" + i.id}>
            <small>
              {i.id} · {skill(progress, i.id)}
            </small>
            <strong>
              {upstream ? "Requires " : ""}
              {i.title}
            </strong>
          </a>
        ))}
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
          value={focus.id}
          onChange={(e) => {
            location.hash = "Knowledge map/" + e.target.value;
          }}
        >
          {domains.map((d) => (
            <optgroup key={d} label={d}>
              {catalogue
                .filter((i) => i.domain === d)
                .map((i) => (
                  <option value={i.id} key={i.id}>
                    {i.id} · {i.title}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="graph">
        {group(before, true)}
        <ArrowRight />
        <section aria-live="polite">
          <Waypoints />
          <small>
            {focus.domain} · {skill(progress, focus.id)}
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
      <h2 className="mt-8">All topics</h2>
      <div className="cards mt-4">
        {domains.map((d) => (
          <section key={d}>
            <h3>{d}</h3>
            {catalogue
              .filter((i) => i.domain === d)
              .map((i) => (
                <a
                  key={i.id}
                  href={"#Knowledge map/" + i.id}
                  className="stat"
                  aria-current={focus.id === i.id ? "location" : undefined}
                >
                  <b>{i.title}</b>
                  <small>{skill(progress, i.id)}</small>
                </a>
              ))}
          </section>
        ))}
      </div>
    </>
  );
}
