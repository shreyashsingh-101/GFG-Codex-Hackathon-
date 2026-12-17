"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const key = "playground:theme";
const eventName = "playground:theme-change";
function subscribe(notify: () => void) {
  window.addEventListener(eventName, notify);
  return () => window.removeEventListener(eventName, notify);
}
function apply(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  window.dispatchEvent(new Event(eventName));
}
export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null)
        apply(event.newValue === "dark");
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return (
    <>
      <button
        className="theme-toggle"
        aria-label="Toggle theme"
        aria-pressed={dark}
        title={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => {
          apply(!dark);
          try {
            localStorage.setItem(key, dark ? "light" : "dark");
            setTemporary(false);
          } catch {
            setTemporary(true);
          }
        }}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
      {temporary && (
        <span role="alert" className="theme-warning">
          Theme changes are temporary.
        </span>
      )}
    </>
  );
}
