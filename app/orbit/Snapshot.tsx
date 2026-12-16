import Link from "next/link";
import { generatedAt, items } from "./read";
import { Cart } from "./Cart";
export function Snapshot({ refresh }: { refresh: boolean }) {
  return (
    <div className="shell">
      <main>
        <small>Observed · pre-rendered HTML</small>
        <h1>{refresh ? "Incremental regeneration" : "Static catalogue"}</h1>
        <p>Generated at {generatedAt()}</p>
        <section>
          <h2>{items.products}</h2>
          <p>{items.stock}</p>
          <Cart price={12} />
        </section>
        <p>
          {refresh
            ? "After 60 seconds a new request can receive this version while Next regenerates it. Reload again to compare timestamps."
            : "This route keeps the build timestamp across requests."}{" "}
          Use a production build for this comparison. The button hydrates on the
          client.
        </p>
        <Link href="/#NEXT-002" className="link">
          Return to rendering strategies →
        </Link>
      </main>
    </div>
  );
}
