import { BookOpen, ExternalLink } from "lucide-react";
import type { Source } from "../content/sources";

const roles = {
  reference: "Reference",
  further: "Further reading",
  adapted: "Adapted from",
};

export function Sources({
  sources,
  original = false,
}: {
  sources: readonly Source[];
  original?: boolean;
}) {
  if (!sources.length) return null;
  return (
    <div
      className="mt-5 min-w-0 border-t border-[var(--border)] pt-4 [overflow-wrap:anywhere]"
      role="group"
      aria-label="Sources"
    >
      <h3 className="flex items-center gap-2">
        <BookOpen aria-hidden />
        Sources
      </h3>
      {original && !sources.some((s) => s.role === "adapted") && (
        <p>
          Original Orbit Shop activity. These readings explain the concepts
          behind the scenario.
        </p>
      )}
      <ul className="grid grid-cols-1 gap-3">
        {sources.map(({ title, publisher, url, role }) => (
          <li key={url} className="min-w-0">
            <small>
              {roles[role]} · {publisher}
            </small>
            <a
              className="link inline-flex max-w-full items-start gap-1 py-1 hover:underline"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="min-w-0">{title}</span>
              <ExternalLink className="shrink-0" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
