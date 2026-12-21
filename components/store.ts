import { validInputs } from "../engines/core";
import { catalogue } from "../content";
import {
  record,
  combine,
  empty,
  restore,
  type Progress,
  type Activity,
} from "../engines/progress";
export function open() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open("playground", 1);
    // An open queued behind another tab's blocked delete gets no event.
    // The request can't be cancelled, so release any late connection.
    let expired = false;
    const timeout = setTimeout(() => {
      expired = true;
      reject(new Error("Timed out opening progress storage"));
    }, 4000);
    r.onupgradeneeded = () => r.result.createObjectStore("progress");
    r.onsuccess = () => {
      clearTimeout(timeout);
      if (expired) r.result.close();
      else resolve(r.result);
    };
    r.onerror = () => {
      clearTimeout(timeout);
      reject(r.error);
    };
  });
}

// A reload can interrupt IndexedDB before its read callback runs. Retain only
// in-flight operations in this tab, never learner text or the whole snapshot.
const key = "playground:pending";
const mirrorKey = "playground:progress:v1";
const offlineKey = "playground:offline";
type Pending = Pick<Activity, "values" | "outcome"> & {
  token: string;
  id: string;
};
function pending(): Pending[] {
  try {
    const data: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data
      .slice(-128)
      .filter((a): a is Pending => {
        const item = catalogue.find((i) => i.id === a?.id);
        return (
          !!item &&
          typeof a.token === "string" &&
          /^[a-f0-9]{32}$/.test(a.token) &&
          validInputs(item, a.values) &&
          [undefined, "retry", "guided", "independent"].includes(a.outcome)
        );
      })
      .map(({ token, id, values, outcome }) => ({
        token,
        id,
        values,
        outcome,
      }));
  } catch {
    return [];
  }
}
function retain(entries: Pending[]) {
  try {
    if (entries.length)
      sessionStorage.setItem(key, JSON.stringify(entries.slice(-128)));
    else sessionStorage.removeItem(key);
  } catch {
    /* IndexedDB still works when session storage is disabled. */
  }
}

// Keep only validated activity state and receipts here. Editor drafts stay in IndexedDB.
function readLocal(name: string) {
  try {
    return JSON.parse(localStorage.getItem(name) ?? "null");
  } catch {
    return null;
  }
}
// Offline progress is folded down to one record per activity, so moving a
// slider repeatedly cannot evict earlier checks. Its token identifies the
// whole batch when IndexedDB becomes available again.
function offlineBatch() {
  const value = readLocal(offlineKey);
  if (typeof value?.token === "string" && /^[a-f0-9]{32}$/.test(value.token))
    return { token: value.token, delta: restore(value.delta, catalogue) };
}
function applyWrites(
  snapshot: unknown,
  receipts: unknown,
  writes: Pending[],
  batch?: ReturnType<typeof offlineBatch>,
) {
  let result = restore(snapshot, catalogue);
  const seen = new Set<string>(
    Array.isArray(receipts)
      ? receipts
          .slice(-256)
          .filter((t) => typeof t === "string" && /^[a-f0-9]{32}$/.test(t))
      : [],
  );
  if (batch && !seen.has(batch.token)) {
    result = combine(result, batch.delta);
    seen.add(batch.token);
  }
  for (const { token, id, values, outcome } of writes) {
    if (seen.has(token)) continue;
    const item = catalogue.find((i) => i.id === id);
    if (!item) continue;
    result = record(result, { item, values, outcome });
    seen.add(token);
  }
  return { result, tokens: [...seen].slice(-256) };
}

export function loadLocal() {
  const copy = readLocal(mirrorKey);
  return applyWrites(copy, copy?.tokens, pending(), offlineBatch()).result;
}

function merge(db: IDBDatabase, writes: Pending[]) {
  return new Promise<Progress>((resolve, reject) => {
    // The first load can seed a missing database from a validated local copy.
    const tx = db.transaction("progress", "readwrite");
    const store = tx.objectStore("progress");
    const snapshot = store.get("v1");
    const receipts = store.get("recent-tokens");
    let batch: ReturnType<typeof offlineBatch>;
    let merged: ReturnType<typeof applyWrites>;
    tx.onabort = () => reject(tx.error);
    tx.oncomplete = () => {
      try {
        if (batch && offlineBatch()?.token === batch.token)
          localStorage.removeItem(offlineKey);
        localStorage.setItem(
          mirrorKey,
          JSON.stringify({ ...merged.result, tokens: merged.tokens }),
        );
      } catch {
        // The database transaction is already durable even if the mirror is blocked.
      }
      if (writes.length) {
        const done = new Set(writes.map((w) => w.token));
        retain(pending().filter((w) => !done.has(w.token)));
      }
      resolve(merged.result);
    };
    // Requests in the same transaction complete in submission order. Record
    // receipts atomically with progress in case reload beats oncomplete.
    receipts.onsuccess = () => {
      batch = offlineBatch();
      const previous = snapshot.result ?? readLocal(mirrorKey);
      merged = applyWrites(
        previous,
        receipts.result ?? previous?.tokens,
        writes,
        batch,
      );
      if (!batch && !writes.length && snapshot.result != null) return;
      store.put(merged.result, "v1");
      store.put(merged.tokens, "recent-tokens");
    };
  });
}

export function load(db: IDBDatabase) {
  return merge(db, pending());
}

export function save(
  db: IDBDatabase | undefined,
  { item, values, outcome }: Activity,
  fail: () => void,
) {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
    v.toString(16).padStart(2, "0"),
  ).join("");
  const write = { id: item.id, values, outcome, token };
  function queueOffline() {
    try {
      const delta = record(offlineBatch()?.delta ?? empty, {
        item,
        values,
        outcome,
      });
      localStorage.setItem(offlineKey, JSON.stringify({ token, delta }));
      if (db) retain(pending().filter((w) => w.token !== token));
    } catch {
      fail();
    }
  }
  if (!db) return queueOffline();
  retain([...pending(), write]);
  void merge(db, [write]).catch(() => {
    queueOffline();
    fail();
  });
}
