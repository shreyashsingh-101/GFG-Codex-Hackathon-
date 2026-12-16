import { catalogue } from "../content";
export type Progress = {
  passed: string[];
  recent: string[];
  values: Record<string, number[]>;
};
export const empty: Progress = { passed: [], recent: [], values: {} };
export function open() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open("playground", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("progress");
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
export function load(db: IDBDatabase) {
  return new Promise<Progress>((resolve, reject) => {
    const r = db.transaction("progress").objectStore("progress").get("v1");
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      try {
        const p: Progress = r.result ?? empty;
        const safe = { ...empty, values: {} as Progress["values"] };
        for (const item of catalogue) {
          const v = p.values[item.id];
          if (
            Array.isArray(v) &&
            v.length === item.controls.length &&
            v.every(
              (n, i) =>
                Number.isInteger(n) && n >= 0 && n <= item.controls[i].max,
            )
          )
            safe.values[item.id] = v;
        }
        const ids = (a: string[]) => [
          ...new Set(a.filter((id) => catalogue.some((i) => i.id === id))),
        ];
        resolve({ ...safe, passed: ids(p.passed), recent: ids(p.recent) });
      } catch (e) {
        reject(e);
      }
    };
  });
}
export function save(db: IDBDatabase, p: Progress, fail: () => void) {
  const t = db.transaction("progress", "readwrite");
  t.onabort = fail;
  t.objectStore("progress").put(p, "v1");
}
