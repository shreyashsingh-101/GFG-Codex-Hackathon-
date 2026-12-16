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
export function load(db: IDBDatabase) {
  return new Promise<Progress>((resolve, reject) => {
    const r = db.transaction("progress").objectStore("progress").get("v1");
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      try {
        resolve(restore(r.result, catalogue));
      } catch (e) {
        reject(e);
      }
    };
  });
}
export function save(db: IDBDatabase, activity: Activity, fail: () => void) {
  const t = db.transaction("progress", "readwrite");
  t.onabort = fail;
  // Read inside the same serialized transaction so stale tabs cannot erase other wins.
  const store = t.objectStore("progress");
  const read = store.get("v1");
  read.onsuccess = () => {
    store.put(record(restore(read.result, catalogue), activity), "v1");
  };
}
