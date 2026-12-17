"use client";
import { KnowledgeMap } from "../components/KnowledgeMap";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import {
  GraduationCap,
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
import { categories } from "../content/challenges/case";
import { byId, kindOf, libraryRoute, topicOf } from "../content/library";
import { Dashboard, ProgressPage, topicIcons } from "../components/Dashboard";
import { Library } from "../components/Library";
import { ThemeToggle } from "../components/ThemeToggle";
import { Tutorial } from "../components/Tutorial";
const nav = [
  "Overview",
  "Lessons",
  "Experiments",
  "Debugging",
  "Knowledge map",
  "Progress",
  "Tutorial",
];
const icons = [
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Bug,
  Waypoints,
  ChartNoAxesColumn,
  GraduationCap,
  ...topicIcons,
];
const pages = [...nav, ...categories];
const hash = () => location.hash.slice(1).replaceAll("%20", " ") || nav[0];
function subscribe(f: () => void) {
  window.addEventListener("hashchange", f);
  return () => window.removeEventListener("hashchange", f);
}
export default function Page() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const route = useSyncExternalStore(subscribe, hash, () => nav[0]);
  const library = libraryRoute(route);
  const wholeCourse = /^Course\/EXP-\d{3}$/.test(route);
  const item = byId(wholeCourse ? route.split("/")[1] : route);
  const map = route === "Knowledge map" || route.startsWith("Knowledge map/");
  const page = library?.kind ?? (map ? "Knowledge map" : route);
  const title =
    item?.title ??
    (page === "Debugging"
      ? "Debug challenges"
      : page === "Overview"
        ? "Engineering Playground"
        : page);
  const active = item
    ? kindOf(item)
    : (categories.find((c) => c === route) ?? page);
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
        const data = await load(d);
        if (!gone) {
          set(data);
          connect(d);
          ready(true);
        }
      })
      .catch(() => {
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
    if (!loaded || !changed) return;
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [route, loaded, map]);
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
                {i === nav.length && <small>Learning labs</small>}
                <a
                  href={"./#" + d}
                  aria-current={active === d ? "page" : undefined}
                  onClick={() => toggle(false)}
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
              local storage is enabled.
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
            <KnowledgeMap id={route.split("/")[1]} progress={p} />
          ) : (
            <>
              <h1>{title}</h1>
              {page === "Overview" ? (
                <Dashboard progress={p} />
              ) : page === "Tutorial" ? (
                <Tutorial />
              ) : page === "Progress" ? (
                <ProgressPage progress={p} />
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
