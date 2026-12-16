import { validInputs } from "../engines/core";
import { catalogue } from "../content";
import {
  record,
  restore,
  type Progress,
  type Activity,
} from "../engines/progress";
export function open() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open("playground", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("progress");
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

// A reload can interrupt IndexedDB before its read callback runs. Retain only
// in-flight operations in this tab, never learner text or the whole snapshot.
const key = "playground:pending";
type Pending = Pick<Activity, "values" | "outcome"> & {
  token: string;
  id: string;
};
function pending(): Pending[] {
  try {
    const data: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.slice(-128).filter((a): a is Pending => {
      const item = catalogue.find((i) => i.id === a?.id);
      return (
        !!item &&
        typeof a.token === "string" &&
        /^[a-f0-9]{32}$/.test(a.token) &&
        validInputs(item, a.values) &&
        [undefined, "retry", "guided", "independent"].includes(a.outcome)
      );
    });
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

function merge(db: IDBDatabase, writes: Pending[]) {
  return new Promise<Progress>((resolve, reject) => {
    const tx = db.transaction(
      "progress",
      writes.length ? "readwrite" : "readonly",
    );
    const store = tx.objectStore("progress");
    const snapshot = store.get("v1");
    const receipts = store.get("recent-tokens");
    let result: Progress;
    tx.onabort = () => reject(tx.error);
    tx.oncomplete = () => {
      if (writes.length) {
        const done = new Set(writes.map((w) => w.token));
        retain(pending().filter((w) => !done.has(w.token)));
      }
      resolve(result);
    };
    // Requests in the same transaction complete in submission order. Record
    // receipts atomically with progress in case reload beats oncomplete.
    receipts.onsuccess = () => {
      result = restore(snapshot.result, catalogue);
      if (!writes.length) return;
      const seen = new Set<string>(
        Array.isArray(receipts.result) ? receipts.result.slice(-256) : [],
      );
      for (const { token, id, values, outcome } of writes) {
        if (seen.has(token)) continue;
        const item = catalogue.find((i) => i.id === id);
        if (!item) continue;
        result = record(result, { item, values, outcome });
        seen.add(token);
      }
      store.put(result, "v1");
      store.put([...seen].slice(-256), "recent-tokens");
    };
  });
}

export function load(db: IDBDatabase) {
  return merge(db, pending());
}

export function save(
  db: IDBDatabase,
  { item, values, outcome }: Activity,
  fail: () => void,
) {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
    v.toString(16).padStart(2, "0"),
  ).join("");
  const write = { id: item.id, values, outcome, token };
  retain([...pending(), write]);
  void merge(db, [write]).catch(fail);
}
