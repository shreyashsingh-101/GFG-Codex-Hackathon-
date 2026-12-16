"use client";
import { useState, useEffect } from "react";
import type { Options } from "../../engines/orbit";
type Entry = { value: string; began: number; end: number };
type Name = "products" | "stock";
export function ClientCatalogue({ config }: { config: Options }) {
  const [view, show] = useState<Partial<Record<Name, Entry>>>({});
  const [error, fail] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const start = performance.now();
    async function load(name: Name) {
      const began = Math.round(performance.now() - start);
      const url =
        "/api/catalogue?resource=" +
        name +
        "&ms=" +
        (config.warm ? 0 : config[name]);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw Error("Read failed");
      const { value } = await response.json();
      if (typeof value !== "string") throw Error("Invalid response");
      const entry = {
        value,
        began,
        end: Math.round(performance.now() - start),
      };
      if (config.progressive && !controller.signal.aborted)
        show((p) => ({ ...p, [name]: entry }));
      return entry;
    }
    const products = load("products");
    const stock = config.parallel
      ? load("stock")
      : products.then(() => load("stock"));
    Promise.all([products, stock])
      .then(([products, stock]) => {
        if (!controller.signal.aborted) show({ products, stock });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          controller.abort();
          fail(true);
        }
      });
    return () => controller.abort();
  }, [config]);
  return error ? (
    <p role="alert">
      Data fetch failed.{" "}
      <button onClick={() => location.reload()}>Retry reads</button>
    </p>
  ) : (
    <div aria-live="polite">
      {(["products", "stock"] as const).map((k) => {
        const entry = view[k];
        return (
          <p key={k}>
            {entry
              ? entry.value +
                " · browser fetch " +
                entry.began +
                "–" +
                entry.end +
                " ms"
              : "Loading " + k + "…"}
          </p>
        );
      })}
    </div>
  );
}
