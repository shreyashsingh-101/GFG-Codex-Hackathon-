"use client";
import { KnowledgeMap } from "../components/KnowledgeMap";
import { Curriculum, revealModule, trackIcons } from "../components/Curriculum";
import { InterviewLibrary, ProblemPage } from "../components/Interviews";
import { useReviews } from "../components/reviews";
import { interviewFor, trackFor } from "../content/study";
import { tracks } from "../content/curriculum";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import {
  GraduationCap,
  BriefcaseBusiness,
  ListTree,
  Layers,
  LayoutDashboard,
  BookOpen,
  Bug,
  Waypoints,
  ChartNoAxesColumn,
  FlaskConical,
  Menu,
  ChevronRight,
} from "lucide-react";
import { open, load, loadLocal, save } from "../components/store";
import { empty, record, skill, type Activity } from "../engines/progress";
import { Lab } from "../components/Lab";
import { byId, kindOf, libraryRoute, topicOf } from "../content/library";
import { Dashboard, ProgressPage } from "../components/Dashboard";
import { Library } from "../components/Library";
import { ThemeToggle } from "../components/ThemeToggle";
import { Tutorial } from "../components/Tutorial";
const nav = [
  "Overview",
  "Curriculum",
  "Interviews",
  "Lessons",
  "Experiments",
  "Debugging",
  "Knowledge map",
  "Progress",
  "Tutorial",
];
const icons = [
  LayoutDashboard,
  ListTree,
  BriefcaseBusiness,
  BookOpen,
  FlaskConical,
  Bug,
  Waypoints,
  ChartNoAxesColumn,
  GraduationCap,
  ...trackIcons,
];
const pages = [...nav, ...tracks.map((t) => t.title)];
const hash = () => location.hash.slice(1).replaceAll("%20", " ") || nav[0];
function subscribe(f: () => void) {
  window.addEventListener("hashchange", f);
  return () => window.removeEventListener("hashchange", f);
}
export default function Page() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const route = useSyncExternalStore(subscribe, hash, () => nav[0]);
  const review = useReviews();
  const library = libraryRoute(route);
  const [view, slug, unit] = route.split("/");
  const problem = interviewFor(route);
  const track = trackFor(slug);
  const directory =
    (view === "Curriculum" || view === "Interviews") &&
    (!slug || track) &&
    (!unit ||
      (view === "Curriculum" && track?.modules.some((u) => u.id === unit))) &&
    route.split("/").length <= 3;
  const wholeCourse = /^Course\/EXP-\d{3}$/.test(route);
  const item = byId(wholeCourse ? route.split("/")[1] : route);
  const map = route === "Knowledge map" || route.startsWith("Knowledge map/");
  const page =
    library?.kind ??
    (map ? "Knowledge map" : problem ? "Interviews" : directory ? view : route);
  const title =
    item?.title ??
    problem?.title ??
    (page === "Debugging"
      ? "Debug challenges"
      : page === "Overview"
        ? "Engineering Playground"
        : page === "Interviews"
          ? "Interview problems"
          : page);
  const active = item
    ? kindOf(item)
    : page === "Curriculum" && track
      ? track.title
      : page;
  const previous = useRef(route);
  const [menu, toggle] = useState(false),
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
        function disconnect() {
          d.close();
          conn = undefined;
          if (gone) return;
          connect(undefined);
          warn(true);
        }
        d.onversionchange = disconnect;
        d.onclose = disconnect;
        const data = await load(d);
        if (!gone) {
          set(data);
          connect(conn);
          ready(true);
        }
      })
      .catch(() => {
        conn?.close();
        if (gone) return;
        set(loadLocal());
        warn(true);
        ready(true);
      });
    return () => {
      gone = true;
      conn?.close();
    };
  }, []);
  useEffect(() => {
    const changed =
      previous.current !== route &&
      !(map && previous.current.startsWith("Knowledge map"));
    previous.current = route;
    if (!loaded) return;
    // A prerequisite or a return from an interview should land on the
    // expanded module, even when it is far below the track selector.
    if (page === "Curriculum" && unit) {
      revealModule(unit, changed);
      return;
    }
    if (!changed) return;
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [route, loaded, map, page, unit]);
  function update(data: Activity) {
    set((p) => record(p, data));
    save(db, data, () => warn(true));
  }
  return (
    <div
      className="shell"
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          toggle(false);
          menuButton.current?.focus();
        }
      }}
    >
      <aside id="sidebar" className={menu ? "open" : ""}>
        <a
          className="skip"
          href="#workspace"
          onClick={(event) => {
            event.preventDefault();
            toggle(false);
            window.scrollTo(0, 0);
            document
              .getElementById("workspace")
              ?.focus({ preventScroll: true });
          }}
        >
          Skip to content
        </a>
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
                {i === nav.length && <small>Study tracks</small>}
                <a
                  href={
                    "./#" +
                    (i < nav.length
                      ? d
                      : "Curriculum/" + tracks[i - nav.length].id)
                  }
                  aria-current={active === d ? "page" : undefined}
                  onClick={() => toggle(false)}
                >
                  <Icon />
                  {d === "Debugging" ? "Debug challenges" : d}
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
          Workspace <ChevronRight aria-hidden />{" "}
          <b>
            {item
              ? topicOf(item)
              : (library?.category ??
                (page === "Debugging" ? "Challenges" : page))}
          </b>
          <ThemeToggle />
        </header>
        <main id="workspace" tabIndex={-1} aria-label={title}>
          {error && (
            <p role="alert">
              Storage unavailable for drafts. Progress can still be saved if
              local storage is enabled. Reload to retry.
            </p>
          )}
          {!loaded ? (
            <p>Loading workspace…</p>
          ) : item ? (
            <Lab
              db={db}
              wholeCourse={wholeCourse}
              item={item}
              key={item.id}
              initial={p.values[item.id]}
              passed={p.passed.includes(item.id)}
              update={(v, outcome) => update({ item, values: v, outcome })}
              practice={skill(p, item.id)}
            />
          ) : map ? (
            <KnowledgeMap
              id={route.split("/")[1]}
              progress={p}
              reviews={review.reviews}
            />
          ) : problem ? (
            <ProblemPage problem={problem} review={review} />
          ) : (
            <>
              <h1>{title}</h1>
              {page === "Overview" ? (
                <Dashboard progress={p} reviews={review.reviews} />
              ) : page === "Curriculum" ? (
                <Curriculum
                  key={route}
                  track={track ?? tracks[0]}
                  selected={unit}
                  passed={p.passed}
                  reviews={review.reviews}
                />
              ) : page === "Interviews" ? (
                <InterviewLibrary track={track} reviews={review.reviews} />
              ) : page === "Tutorial" ? (
                <Tutorial />
              ) : page === "Progress" ? (
                <ProgressPage progress={p} reviews={review.reviews} />
              ) : library ? (
                <Library key={library.kind} {...library} progress={p} />
              ) : (
                <a className="link" href="#Overview">
                  Return to overview →
                </a>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
