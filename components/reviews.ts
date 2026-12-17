import { useEffect, useState } from "react";
import { interviews, type Interview } from "../content/interviews";
import { interviewFor, type Reviews } from "../content/study";

// Persist only the author's checklist text. Revised criteria need a fresh review.
const prefix = "playground:interview:v1:";
export function restoreChecks(problem: Interview, raw: string | null) {
  if (!raw || raw.length > 16000) return [];
  try {
    const entries: unknown = JSON.parse(raw);
    return Array.isArray(entries)
      ? problem.rubric.filter((criterion) => entries.includes(criterion))
      : [];
  } catch {
    return [];
  }
}

function initial(): Reviews {
  const reviews: Reviews = {};
  if (typeof window === "undefined") return reviews;
  try {
    for (const problem of interviews) {
      const raw = localStorage.getItem(prefix + problem.id);
      if (raw) reviews[problem.id] = restoreChecks(problem, raw);
    }
  } catch {
    /* Review stays usable in memory. */
  }
  return reviews;
}

export function useReviews() {
  const [reviews, set] = useState(initial);
  const [temporary, warn] = useState(false);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === null) return set({});
      if (!event.key.startsWith(prefix)) return;
      const problem = interviewFor(event.key.slice(prefix.length));
      if (problem)
        set((old) => ({
          ...old,
          [problem.id]: restoreChecks(problem, event.newValue),
        }));
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function change(problem: Interview, criterion: string, checked: boolean) {
    const current = reviews[problem.id] ?? [];
    const updated = problem.rubric.filter((c) =>
      c === criterion ? checked : current.includes(c),
    );
    set((old) => ({ ...old, [problem.id]: updated }));
    try {
      localStorage.setItem(prefix + problem.id, JSON.stringify(updated));
    } catch {
      warn(true);
    }
  }
  return { reviews, temporary, change };
}
