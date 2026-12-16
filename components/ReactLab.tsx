import { memo, useState, useEffect, useRef } from "react";
export const Batch = memo(function Batch({
  n,
  functional,
}: {
  n: number;
  functional: boolean;
}) {
  const [count, set] = useState(0);
  const output = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = output.current;
    if (el) el.textContent = String(Number(el.textContent) + 1);
  });
  return (
    <section>
      <small>Observed · React commit effects</small>
      <h2>Run one click at a time</h2>
      <p>
        Each click requests {n} updates. Changing the inputs remounts the
        counter. Development Strict Mode can repeat mount effects.
      </p>
      <button
        onClick={() => {
          for (let i = 0; i < n; i++)
            if (functional) set((c) => c + 1);
            else set(count + 1);
        }}
      >
        Dispatch updates
      </button>
      <p>Current count · {count}</p>
      <p>
        Commit effects · <span ref={output} />
      </p>
    </section>
  );
});
function Subscription({
  product,
  write,
}: {
  product: number;
  write: (m: string) => void;
}) {
  useEffect(() => {
    write("Subscribe to product " + product);
    return () => write("Unsubscribe from product " + product);
  }, [product, write]);
  return <p>Subscribed to product {product}</p>;
}
export const Effects = memo(function Effects() {
  const [id, select] = useState(0),
    [mounted, toggle] = useState(true);
  const [events, log] = useState<string[]>([]);
  const [write] = useState(
    () => (m: string) => log((list) => [...list.slice(-7), m]),
  );
  return (
    <section>
      <small>Observed · React lifecycle</small>
      <h2>Follow a safe subscription</h2>
      <p>
        This live example always cleans up and depends on the selected product.
        Explore missing cleanup in the model above. The last eight effect
        messages appear below.
      </p>
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => select(id + 1)} disabled={!mounted}>
          Next product
        </button>
        <button onClick={() => toggle(!mounted)}>
          {mounted ? "Unmount" : "Mount"}
        </button>
      </div>
      {mounted && <Subscription product={id} write={write} />}
      <div aria-live="polite">
        {events.map((m, i) => (
          <div className="log" key={i}>
            {m}
          </div>
        ))}
      </div>
    </section>
  );
});
