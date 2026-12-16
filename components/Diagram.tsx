import type { Result } from "../engines/core";
export function Diagram({
  result,
  adapter,
  step,
}: {
  result: Result;
  adapter: string;
  step: number;
}) {
  const { metrics: m, rows } = result;
  const max = Math.max(1, rows.at(-1)!.time);
  const names = [...new Set(rows.map((r) => r.source))];
  const pairs: Record<string, string[][]> = {
    search: [
      ["Requests", "Direct requests"],
      ["Queries", "Direct queries"],
    ],
    catalogue: [["Full ms", "Client serial ms"]],
    sale: [["p95 ms", "Single p95 ms"]],
  };
  return (
    <>
      <h3>Simulated timeline</h3>
      <p>0 – {max} ms · Select a step to inspect</p>
      {names.map((n) => (
        <div className="lane" key={n}>
          <b>{n}</b>
          <svg viewBox="0 0 260 22" aria-label={n + " events"} role="img">
            {rows.map(
              (r, i) =>
                r.source === n && (
                  <rect
                    key={i}
                    x={(r.time / max) * 250}
                    y={step === i ? 0 : 4}
                    height={step === i ? 22 : 14}
                    width={step === i ? 8 : 4}
                    fill={step === i ? "#f28a28" : "currentColor"}
                  >
                    <title>
                      {r.time} ms · {r.description}
                    </title>
                  </rect>
                ),
            )}
          </svg>
        </div>
      ))}
      {pairs[adapter]?.map(([a, b]) => (
        <div className="mt-4" key={a}>
          {[a, b].map((k) => (
            <div key={k}>
              {k} · {m[k]}
              <progress
                value={Number(m[k])}
                max={Math.max(1, Number(m[a]), Number(m[b]))}
              />
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
