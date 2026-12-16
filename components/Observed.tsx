import { trace, type EventRow } from "../engines/core";
import { memo, useState, useEffect, useRef } from "react";
function Child({ product, work }: { product: { name: string }; work: number }) {
  const output = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = output.current;
    if (el) el.textContent = String(Number(el.textContent) + 1);
  });
  let sum = 0;
  for (let i = 0; i < work; i++) sum += i;
  return (
    <p>
      {product.name} · checksum {sum} · commits <span ref={output} />
    </p>
  );
}
const Stable = memo(Child),
  hat = { name: "Hat" };
export const Measure = memo(function Measure({
  stable,
  work,
}: {
  stable: boolean;
  work: number;
}) {
  const [n, set] = useState(0);
  return (
    <section>
      <small>Observed · React effects</small>
      <h3>Child commits</h3>
      <p>
        Compare one parent update at a time. Development Strict Mode may run
        mount effects twice.
      </p>
      <button onClick={() => set(n + 1)}>Update parent ({n})</button>
      Plain
      <Child product={hat} work={work} />
      Memo
      <Stable product={stable ? hat : { ...hat }} work={work} />
    </section>
  );
});
export function Search({ delay }: { delay: number }) {
  const run = useRef(trace("live", "observed"));
  const [query, set] = useState(""),
    [log, record] = useState<EventRow[]>([]),
    [result, show] = useState(""),
    [failed, fail] = useState(false);
  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      if (run.current.rows.length === 300)
        run.current = trace("live", "observed");
      run.current.add(performance.now(), "Browser", "GET " + query, {
        prefix: query,
      });
      record(run.current.rows.slice(-20));
      try {
        const r = await fetch("/api/products?prefix=" + query, {
          signal: controller.signal,
        });
        if (!r.ok) throw Error();
        const data = await r.json();
        if (!controller.signal.aborted) show(data.products.join(", "));
      } catch {
        if (!controller.signal.aborted) fail(true);
      }
    }, delay);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, delay]);
  return (
    <section>
      <small>Observed · browser fetch calls</small>
      <h3>Orbit search</h3>
      <p>
        Type “orbit” one letter at a time. Only these prefixes are sent. Uses
        the selected delay. Separate from simulated users.
      </p>
      <label>
        Product search
        <input
          value={query}
          placeholder="orbit"
          maxLength={5}
          onChange={(e) => {
            const v = e.target.value.toLowerCase();
            if ("orbit".startsWith(v)) {
              set(v);
              show("");
              fail(false);
            }
          }}
        />
      </label>
      <p role="status">
        {failed
          ? "Could not fetch. Clear and retry."
          : query
            ? result || "Searching…"
            : "Ready"}
      </p>
      <p>
        Page clock · last {log.length} calls ·{" "}
        {log
          .map((r) => Math.round(r.time) + " ms " + r.description)
          .join(" → ")}
      </p>
      <button
        onClick={() => {
          set("");
          fail(false);
          show("");
          run.current = trace("live", "observed");
          record([]);
        }}
      >
        Clear search
      </button>
    </section>
  );
}
