// Only forward typing of all five letters makes a comparable sample.
export function typingInterval(times: number[]) {
  if (
    times.length !== 5 ||
    times.some((t, i) => !Number.isFinite(t) || t < (times[i - 1] ?? 0))
  )
    return;
  const average = Math.round((times[4] - times[0]) / 4);
  return { average, interval: Math.min(500, average) };
}
