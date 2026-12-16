/* global self, queueMicrotask, setTimeout, performance */
// Fixed operations only. Never interpret source or accept URLs.
self.onmessage = ({ data }) => {
  if (
    !Array.isArray(data) ||
    data.length < 1 ||
    data.length > 8 ||
    !Array.from(data).every((k) =>
      ["sync", "promise", "microtask", "timer"].includes(k),
    )
  )
    return self.close();
  const start = performance.now(),
    events = [];
  for (const [index, kind] of data.entries()) {
    const emit = () => {
      events.push({ index, ms: performance.now() - start });
      if (events.length === data.length) {
        self.postMessage(events);
        self.close();
      }
    };
    switch (kind) {
      case "sync":
        emit();
        break;
      case "promise":
        Promise.resolve().then(emit);
        break;
      case "microtask":
        queueMicrotask(emit);
        break;
      case "timer":
        setTimeout(emit, 0);
        break;
    }
  }
};
