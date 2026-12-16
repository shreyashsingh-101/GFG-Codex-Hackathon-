import Link from "next/link";
import { Suspense } from "react";
import { startReads } from "./read";
import { Cart } from "./Cart";
import { ClientCatalogue } from "./ClientCatalogue";
import { options, type Options } from "../../engines/orbit";
async function Resource({
  data,
}: {
  data: ReturnType<typeof startReads>["products"];
}) {
  const { value, began, end } = await data;
  return (
    <p>
      {value} · server read {began}–{end} ms
    </p>
  );
}
async function serverCatalogue(config: Options) {
  const { products, stock } = startReads(config);
  if (!config.progressive) {
    const [a, b] = await Promise.all([products, stock]);
    return (
      <>
        {[a, b].map(({ value, began, end }) => (
          <p key={value}>
            {value} · server read {began}–{end} ms
          </p>
        ))}
      </>
    );
  }
  return (
    <>
      <Suspense fallback={<p>Reading products…</p>}>
        <Resource data={products} />
      </Suspense>
      <Suspense fallback={<p>Checking stock…</p>}>
        <Resource data={stock} />
      </Suspense>
    </>
  );
}
export default async function Orbit({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const config = options(params);
  const body = config.client ? (
    <ClientCatalogue config={config} />
  ) : (
    await serverCatalogue(config)
  );
  return (
    <div className="shell">
      <main>
        <small>
          Observed ·{" "}
          {config.client
            ? "browser fetches"
            : config.progressive
              ? "server streaming"
              : "blocking server render"}
        </small>
        <h1>Orbit Shop</h1>
        <p>
          {config.parallel ? "Parallel" : "Sequential"} reads ·{" "}
          {config.progressive ? "Progressive" : "Together"} ·{" "}
          {config.warm
            ? "Warm preset skips both waits"
            : "Products " +
              config.products +
              " ms · stock " +
              config.stock +
              " ms"}
        </p>
        <section>
          <h2>Product and inventory</h2>
          {body}
          <Cart price={12} />
        </section>
        <p>
          Times start with the first read on{" "}
          {config.client
            ? "the client after hydration. Progressive updates here are browser state changes."
            : "the server. Response buffering can hide intermediate HTML."}{" "}
          The delays simulate I/O. Network time is real and varies. The cart is
          a separate client component with a serializable price.
        </p>
        <Link
          className="link"
          href={
            "/#" +
            (["EXP-002", "NEXT-001", "NEXT-002", "NEXT-003"].find(
              (id) => params.from === id,
            ) ?? "NEXT-003")
          }
        >
          Return to the lab →
        </Link>
      </main>
    </div>
  );
}
