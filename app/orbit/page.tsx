import Link from "next/link";
import { readInventory } from "./read";
import { Suspense } from "react";
import { connection } from "next/server";
import { Cart } from "./Cart";
async function Stock() {
  const { stock, elapsed } = await readInventory();
  return (
    <p>
      {stock} in stock · server read completed {elapsed} ms after start
    </p>
  );
}
export default async function Orbit() {
  await connection();
  return (
    <div className="shell">
      <main>
        <small>Observed · Next.js server component</small>
        <h1>Orbit Shop</h1>
        <section>
          <h2>Orbit hat · $12</h2>
          <Suspense fallback={<p>Checking stock…</p>}>
            <Stock />
          </Suspense>
          <Cart price={12} />
        </section>
        <p>
          The server waits 800 ms to model I/O behind Suspense. The elapsed time
          includes scheduling overhead. Browser or proxy buffering may hide the
          fallback. The cart is a client component receiving a number.
        </p>
        <Link className="link" href="/#NEXT-003">
          Return to streaming →
        </Link>
      </main>
    </div>
  );
}
