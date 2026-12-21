import { useEffect, useRef, useState } from "react";
import { compile, expected, observe } from "../engines/program";
import { Play, RotateCcw } from "lucide-react";
export function LoopEditor({
  starter,
  onCheck,
  db,
}: {
  starter: string;
  onCheck: (passed: boolean) => void;
  db?: IDBDatabase;
}) {
  const [source, edit] = useState(starter),
    [message, say] = useState(""),
    [running, busy] = useState(false),
    [result, set] = useState<ReturnType<typeof observe>>(),
    [saved, mark] = useState(false);
  const cancel = useRef<() => void>(() => {}),
    revision = useRef(0);
  useEffect(() => () => cancel.current(), []);
  useEffect(() => {
    let active = true;
    if (db) {
      const r = db
        .transaction("progress")
        .objectStore("progress")
        .get("loop-draft");
      r.onsuccess = () => {
        if (
          active &&
          revision.current === 0 &&
          typeof r.result === "string" &&
          r.result.length <= 640
        ) {
          try {
            compile(r.result);
          } catch {
            return;
          }
          edit(r.result);
          mark(true);
        }
      };
    }
    return () => {
      active = false;
    };
  }, [db]);
  function change(value: string) {
    const version = ++revision.current;
    edit(value);
    say("");
    set(undefined);
    mark(false);
    if (!db) return;
    try {
      compile(value);
      const t = db.transaction("progress", "readwrite");
      t.objectStore("progress").put(value, "loop-draft");
      t.oncomplete = () => {
        if (revision.current === version) mark(true);
      };
    } catch {
      /* Keep last valid draft while a statement is incomplete. */
    }
  }
  function run() {
    set(undefined);
    say("");
    let program;
    try {
      program = compile(source);
    } catch (e) {
      say((e as Error).message);
      return;
    }
    const commands = program;
    try {
      const worker = new Worker(
        (process.env.NEXT_PUBLIC_PAGES_BASE ?? "") + "/schedule.js",
      );
      busy(true);
      function stop() {
        clearTimeout(timeout);
        worker.onmessage = null;
        worker.onerror = null;
        worker.terminate();
      }
      function fail() {
        stop();
        busy(false);
        say("Worker unavailable or timed out. Retry or reset the example.");
      }
      const timeout = setTimeout(fail, 2500);
      cancel.current = stop;
      worker.onerror = fail;
      worker.onmessageerror = fail;
      worker.onmessage = ({ data }) => {
        stop();
        busy(false);
        try {
          const observed = observe(commands, data);
          set(observed);
          onCheck(observed.goal);
        } catch {
          say("Invalid worker response. Please retry.");
        }
      };
      worker.postMessage(commands.map((c) => c.kind));
    } catch {
      cancel.current();
      busy(false);
      say("Worker could not start. Check browser permissions and retry.");
    }
  }
  return (
    <section>
      <small>Build · browser worker</small>
      <h2>Write the schedule</h2>
      <p>
        Produce <strong>DABC</strong> using a synchronous log, a microtask and a
        zero-delay timer. Edit the statements below. Use one uppercase letter
        per log and at most eight lines. The worker receives operation names
        only.
      </p>
      <details>
        <summary>Supported syntax</summary>
        <pre>
          {
            'console.log("A")\nPromise.resolve().then(() => console.log("B"))\nqueueMicrotask(() => console.log("C"))\nsetTimeout(() => console.log("D"), 0)'
          }
        </pre>
      </details>
      <label>
        Schedule editor
        <textarea
          maxLength={640}
          spellCheck={false}
          value={source}
          disabled={running}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <p>
        {saved
          ? "Valid draft saved in this browser."
          : "Only valid statements can be saved locally."}
      </p>
      <div className="flex flex-wrap gap-2">
        <button className="primary" onClick={run} disabled={running}>
          <Play />
          {running ? "Running…" : "Run in worker"}
        </button>
        <button
          onClick={() => {
            cancel.current();
            busy(false);
            change(starter);
          }}
        >
          <RotateCcw />
          Restore example
        </button>
      </div>
      {message && <p role="alert">{message}</p>}
      {result && (
        <div aria-live="polite">
          <h3>Observed output · {result.output}</h3>
          <p>
            Model prediction · {expected(compile(source))}. Times use the worker
            clock and may tie.
          </p>
          {result.rows.map((r) => (
            <div className="log" key={r.id}>
              {r.time.toFixed(2)} ms · {r.source} → {r.description}
            </div>
          ))}
          <p>
            {result.goal
              ? "Build passed. The microtask queue drains before the timer."
              : "Try again. Check which letters must run before the queue drains."}
          </p>
        </div>
      )}
    </section>
  );
}
