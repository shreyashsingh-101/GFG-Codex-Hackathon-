"use client";
import { KnowledgeMap } from "../components/KnowledgeMap";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import {
  Layers,
  LayoutDashboard,
  BookOpen,
  Bug,
  Waypoints,
  ChartNoAxesColumn,
  FlaskConical,
  ArrowRight,
  Moon,
  Sun,
  Menu,
  ChevronRight,
  Boxes,
  Atom,
  Server,
  Braces,
  CircleCheck,
  PanelLeft,
} from "lucide-react";
import { open, load, save } from "../components/store";
import { empty, record, skill, type Activity } from "../engines/progress";
import { Lab } from "../components/Lab";
import { categories } from "../content/challenges/case";
import { catalogue } from "../content";
import { recommend } from "../engines/core";
const nav = [
  "Overview",
  "Lessons",
  "Experiments",
  "Debugging",
  "Knowledge map",
  "Progress",
];
const icons = [
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Bug,
  Waypoints,
  ChartNoAxesColumn,
  Braces,
  Atom,
  Boxes,
  Server,
  Layers,
];
const domains = [...new Set(catalogue.map((i) => i.domain))].filter(
  (d) => !nav.includes(d),
);
const pages = [...nav, ...categories];
const byId = (id: string) => catalogue.find((i) => i.id === id);
const hash = () => location.hash.slice(1).replaceAll("%20", " ") || nav[0];
function subscribe(f: () => void) {
  window.addEventListener("hashchange", f);
  return () => window.removeEventListener("hashchange", f);
}
export default function Page() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const route = useSyncExternalStore(subscribe, hash, () => nav[0]),
    page =
      route.startsWith("Experiments/") || route === "Full-Stack"
        ? "Experiments"
        : route.startsWith("Knowledge map/")
          ? "Knowledge map"
          : route.startsWith("Debugging/")
            ? "Debugging"
            : route,
    category =
      route === "Full-Stack"
        ? "Full-Stack"
        : categories.find((c) => route === page + "/" + c),
    item = byId(page);
  const [dark, theme] = useState(false),
    [menu, toggle] = useState(false),
    [query, search] = useState(""),
    [level, filter] = useState(""),
    [p, set] = useState(empty),
    [db, connect] = useState<IDBDatabase>(),
    [loaded, ready] = useState(false),
    [error, warn] = useState(false);
  useEffect(() => {
    let gone = false;
    let conn: IDBDatabase | undefined;
    open()
      .then(async (d) => {
        conn = d;
        if (gone) return d.close();
        const data = await load(d);
        if (!gone) {
          set(data);
          connect(d);
          ready(true);
        }
      })
      .catch(() => {
        warn(true);
        ready(true);
      });
    return () => {
      gone = true;
      conn?.close();
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus();
  }, [page]);
  function update(data: Activity) {
    set((p) => record(p, data));
    if (db)
      try {
        save(db, data, () => warn(true));
      } catch {
        warn(true);
      }
  }
  const passed = (id: string) => p.passed.includes(id);
  const next = recommend(catalogue, p.passed) ?? catalogue[0],
    latest = byId(p.recent[0]) ?? next,
    feature = byId("EXP-001") ?? next;
  const group = (d: string) => catalogue.filter((i) => i.domain === d);
  const home = page === nav[0],
    progress = page === "Progress",
    map = page === "Knowledge map";
  const debugging = page === "Debugging";
  const experiments = page === "Experiments";
  const library = debugging || experiments;
  const lab = domains.includes(page);
  const inLab = (name: string) =>
    group("Experiments").filter((i) => i.category === name);
  const title =
    item?.title ??
    (home ? "Engineering Playground" : debugging ? "Debug challenges" : page);
  const list = (
    progress
      ? p.recent.map((id) => byId(id)!)
      : page === "Lessons"
        ? catalogue.filter((i) => domains.includes(i.domain))
        : lab
          ? [...group(page), ...inLab(page)]
          : group(page)
  ).filter(
    (i) =>
      progress ||
      ((!category || i.category === category) &&
        (!level || level === i.difficulty) &&
        [i.title, i.domain, i.id, i.category, i.description, i.objective]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase())),
  );
  const ring = (
    <section>
      <h2>Your progress</h2>
      <div className="flex items-center gap-5 my-5">
        <div
          className="ring"
          style={{
            backgroundImage:
              "conic-gradient(var(--green) " +
              (p.passed.length / catalogue.length) * 360 +
              "deg,var(--border) 0)",
          }}
        >
          <b>{Math.round((p.passed.length / catalogue.length) * 100)}%</b>
        </div>
        <div>
          <strong>
            {p.passed.length} of {catalogue.length}
          </strong>
          <p>Checks passed</p>
        </div>
      </div>
      {["Lessons", "Experiments", "Debugging"].map((d) => {
        const set = catalogue.filter((i) =>
          d === "Lessons" ? domains.includes(i.domain) : i.domain === d,
        );
        return (
          <div className="stat" key={d}>
            {d}
            <b>
              {set.filter((i) => passed(i.id)).length} / {set.length}
            </b>
          </div>
        );
      })}
    </section>
  );
  return (
    <div
      className={dark ? "dark shell" : "shell"}
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          toggle(false);
          menuButton.current?.focus();
        }
      }}
    >
      <aside id="sidebar" className={menu ? "open" : ""}>
        <a className="brand" href="#Overview" onClick={() => toggle(false)}>
          <Layers />
          Engineering
          <br />
          Playground
        </a>
        <nav>
          {pages.map((d, i) => {
            const Icon = icons[i] ?? BookOpen;
            return (
              <div key={d}>
                {i === 6 && <small>Learning labs</small>}
                <a
                  href={"#" + d}
                  aria-current={
                    (item?.domain ??
                      (experiments && category === "Full-Stack"
                        ? category
                        : page)) === d
                      ? "page"
                      : undefined
                  }
                  onClick={() => {
                    toggle(false);
                    search("");
                    filter("");
                  }}
                >
                  <Icon />
                  {i === 3 ? "Debug challenges" : d}
                </a>
              </div>
            );
          })}
        </nav>
      </aside>
      <div
        className="body"
        onFocus={(e) => {
          // The trigger handles its own click after receiving focus.
          if (menu && !menuButton.current?.contains(e.target)) toggle(false);
        }}
      >
        <header>
          <button
            ref={menuButton}
            className="mobile"
            aria-expanded={menu}
            aria-controls="sidebar"
            aria-label="Navigation"
            onClick={() => {
              toggle(!menu);
              if (!menu)
                requestAnimationFrame(() =>
                  document.querySelector<HTMLElement>("nav a")?.focus(),
                );
            }}
          >
            <Menu />
          </button>
          <PanelLeft className="desktop" /> Workspace <ChevronRight />{" "}
          <b>{item?.domain ?? page}</b>
          <button
            className="ml-auto"
            aria-label="Toggle theme"
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </header>
        <main tabIndex={-1} aria-label={title}>
          {error && (
            <p role="alert">
              Storage unavailable. Changes may only last this session.
            </p>
          )}
          {!loaded ? (
            <p>Loading workspace…</p>
          ) : item ? (
            <Lab
              db={db}
              item={item}
              key={item.id}
              initial={p.values[item.id]}
              passed={passed(item.id)}
              update={(v, outcome) => update({ item, values: v, outcome })}
              practice={skill(p, item.id)}
            />
          ) : map ? (
            <KnowledgeMap id={route.split("/")[1]} progress={p} />
          ) : home ? (
            <>
              <h1>{title}</h1>
              <p>Don&apos;t just learn the code. Understand the system.</p>
              <div className="hero">
                <small>
                  <FlaskConical />
                  Featured experiment
                </small>
                <h2>{feature.title}</h2>
                <p>
                  {feature.id === "EXP-001"
                    ? "Trace a keystroke from React to the database and see how debouncing changes server load."
                    : feature.objective}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a className="primary" href={"#" + feature.id}>
                    Launch experiment <ArrowRight />
                  </a>
                  <a className="underline font-semibold" href="#Experiments">
                    All {group("Experiments").length} experiments
                  </a>
                </div>
              </div>
              <div className="homegrid">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2>Learning labs</h2>
                    <a className="link" href="#Lessons">
                      All lessons →
                    </a>
                  </div>
                  <div className="cards">
                    {categories.map((d, i) => {
                      const Icon = icons[i + 6] ?? BookOpen;
                      const items = inLab(d),
                        n = items.filter((i) => passed(i.id)).length;
                      return (
                        <div className="card lab-card" key={d}>
                          <a className="block" href={"#Experiments/" + d}>
                            <div className="flex items-center justify-between">
                              <span className={"badge b" + i}>
                                <Icon />
                              </span>
                              <ChevronRight />
                            </div>
                            <h3>{d}</h3>
                            <p>
                              {
                                [
                                  "Execution, scope & async",
                                  "State, effects & rendering",
                                  "Boundaries & data fetching",
                                  "Caching, traffic & scaling",
                                  "Search, delivery & checkout",
                                ][i]
                              }
                            </p>
                            <progress
                              aria-label={d + " experiment progress"}
                              max={items.length}
                              value={n}
                            />
                            <small>
                              {n} / {items.length} experiments
                            </small>
                          </a>
                          {domains.includes(d) && (
                            <a className="link" href={"#" + d}>
                              View {group(d).length} lessons →
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div>
                  {ring}
                  <a className="card mt-4" href={"#" + latest.id}>
                    <small>
                      {p.recent.length ? "Continue learning" : "Start learning"}
                    </small>
                    <h3>{latest.title} →</h3>
                  </a>
                </div>
              </div>
            </>
          ) : (
            <>
              <h1>{title}</h1>
              {lab && (
                <p>
                  {group(page).length} lessons ·{" "}
                  <a className="link" href={"#Experiments/" + page}>
                    {inLab(page).length} experiments →
                  </a>
                </p>
              )}
              {library && (
                <>
                  {debugging ? (
                    <p>
                      Investigate an Orbit Shop incident. Reproduce the failure,
                      compare approaches and check your repair.
                    </p>
                  ) : (
                    <p>
                      Change the settings, compare the results and check your
                      design against the target.
                    </p>
                  )}
                  <div
                    className="tracks"
                    role="group"
                    aria-label={
                      debugging
                        ? "Challenge categories"
                        : "Experiment categories"
                    }
                  >
                    {["All", ...categories].map((c) => {
                      const items = group(page).filter(
                        (i) => c === "All" || i.category === c,
                      );
                      return (
                        <a
                          key={c}
                          href={"#" + page + (c === "All" ? "" : "/" + c)}
                          aria-current={
                            (category ?? "All") === c ? "page" : undefined
                          }
                        >
                          {c}{" "}
                          <span>
                            {items.filter((i) => passed(i.id)).length}/
                            {items.length}{" "}
                            {debugging ? "solved" : "experiments"}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </>
              )}
              {progress ? (
                <>
                  {ring}
                  <h2 className="mt-6">Skills demonstrated</h2>
                  <p>
                    {p.passed
                      .filter((id) =>
                        ["Demonstrated", "Mastered"].includes(skill(p, id)),
                      )
                      .map((id) => byId(id)?.title)
                      .join(" · ") ||
                      "Try a design without hints or predict before revealing the result."}
                  </p>
                  <h2>Mastered</h2>
                  <p>
                    {p.passed
                      .filter((id) => skill(p, id) === "Mastered")
                      .map((id) => byId(id)?.title)
                      .join(" · ") ||
                      "Pass two different configurations independently where available. Single-solution repairs stop at Demonstrated."}
                  </p>
                  <h2>Needs practice</h2>
                  <p>
                    {p.recent
                      .filter((id) => skill(p, id) === "Needs practice")
                      .map((id) => byId(id)?.title)
                      .join(" · ") || "No outstanding retries."}
                  </p>
                  <h2 className="mt-6">Recently explored</h2>
                </>
              ) : (
                <div className="flex gap-3">
                  <input
                    type="search"
                    aria-label="Search"
                    placeholder={
                      debugging
                        ? "Search cases or IDs"
                        : experiments
                          ? "Search experiments"
                          : "Search topics"
                    }
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                  <select
                    aria-label="Difficulty"
                    value={level}
                    onChange={(e) => filter(e.target.value)}
                  >
                    <option value="">All levels</option>
                    <option>Starter</option>
                    <option>Intermediate</option>
                  </select>
                </div>
              )}
              {(progress || page === "Lessons") && (
                <a className="link" href={"#" + next.id}>
                  {p.passed.length === catalogue.length
                    ? "Review"
                    : "Next practice"}{" "}
                  · {next.title} →
                </a>
              )}
              {library && (
                <p role="status">
                  {list.length} {debugging ? "case" : "experiment"}
                  {list.length === 1 ? "" : "s"}
                  {category && " in " + category}
                </p>
              )}
              {!list.length && (
                <p>
                  No matching activities.{" "}
                  <button
                    onClick={() => {
                      search("");
                      filter("");
                    }}
                  >
                    Clear filters
                  </button>
                </p>
              )}
              {list.map((i, index) => (
                <div key={i.id}>
                  {lab && i.domain !== list[index - 1]?.domain && (
                    <h2 className="mt-6">
                      {i.domain === "Experiments" ? "Experiments" : "Lessons"}
                    </h2>
                  )}
                  {page === "Lessons" &&
                    i.domain !== list[index - 1]?.domain && (
                      <h2 className="mt-6">{i.domain}</h2>
                    )}
                  <section className="mt-4" key={i.id}>
                    <a href={"#" + i.id}>
                      <small>
                        {i.category && i.category + " · "}
                        {i.id} · {i.difficulty} · {i.minutes} min
                      </small>
                      <h2>
                        {passed(i.id) && <CircleCheck />} {i.title} →
                      </h2>
                    </a>
                    <p>
                      {debugging || i.domain === "Experiments"
                        ? i.description
                        : i.objective}
                    </p>
                    <p>
                      {skill(p, i.id)}
                      {p.practice[i.id] &&
                        " · Checks attempted " + p.practice[i.id].attempts}
                    </p>
                    {i.requires.map((r) => (
                      <a key={r} className="link mr-4" href={"#" + r}>
                        Requires {byId(r)?.title} {passed(r) && "✓"}
                      </a>
                    ))}
                  </section>
                </div>
              ))}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
