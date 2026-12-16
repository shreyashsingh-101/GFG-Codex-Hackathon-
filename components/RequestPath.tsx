import type { EventRow } from "../engines/core";
export function RequestPath({
  rows,
  current,
  jump,
}: {
  rows: EventRow[];
  current: EventRow;
  jump: (i: number) => void;
}) {
  if (!current.correlation) return null;
  const path = rows.filter((row) => row.correlation === current.correlation);
  const input = path[0],
    db = path.at(-1)!;
  return (
    <div className="path">
      <small>
        Keystroke · shopper {input.payload.User} · “{input.payload.State}”
      </small>
      <p>Select a stage to jump to its event in the full replay.</p>
      <div className="flex gap-2 flex-wrap">
        {path.map((row) => (
          <button
            className={row.id === current.id ? "primary" : ""}
            key={row.id}
            onClick={() => jump(row.sequence)}
          >
            {row.source} · {row.time} ms
          </button>
        ))}
      </div>
      <p>
        {input.payload.Timer === "superseded"
          ? "The next key cancels this timer before it can send."
          : db.source === "Cache"
            ? "The shared result avoids a second database lookup."
            : db.source === "API"
              ? "No worker is available for this request."
              : "The lookup waits behind " +
                db.payload.Waiting +
                " other queued requests and finishes at " +
                db.payload["Done ms"] +
                " ms."}
      </p>
    </div>
  );
}
