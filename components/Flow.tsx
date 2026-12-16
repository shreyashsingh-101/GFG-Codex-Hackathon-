import { ArrowDown, Database, Server, ShoppingCart } from "lucide-react";
import type { Result } from "../engines/core";
export function SaleFlow({
  result,
  values,
}: {
  result: Result;
  values: number[];
}) {
  const [buyers, servers, cap, db, stock, rate] = values;
  const batches = new Map<number, number>();
  for (const row of result.rows.slice(1))
    batches.set(row.time, (batches.get(row.time) ?? 0) + 1);
  return (
    <div className="flow">
      <h3>Simulated request path</h3>
      <div>
        <ShoppingCart /> {buyers} buyers → Gate {rate}/s
      </div>
      <ArrowDown />
      <div>
        Round robin · {servers} nodes × {cap}/s
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {servers > 0 &&
            String(result.rows[0].payload.Distribution)
              .split(" / ")
              .map((count, i) => (
                <span key={i}>
                  <Server /> {count}
                </span>
              ))}
        </div>
      </div>
      <ArrowDown />
      <div>
        <Database /> Inventory · {stock} units · {db}/s
      </div>
      <h3>Completion batches</h3>
      <p>Admitted requests by latency</p>
      <div
        className="batches"
        role="region"
        aria-label="Latency distribution"
        tabIndex={0}
      >
        {[...batches].map(([ms, count]) => (
          <div key={ms}>
            {ms} ms · {count}
            <progress
              aria-label={ms + " ms responses"}
              value={count}
              max={buyers || 1}
            />
          </div>
        ))}
        {!batches.size && "No admissions"}
      </div>
    </div>
  );
}
