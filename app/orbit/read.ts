export async function readInventory() {
  const start = performance.now();
  await new Promise((r) => setTimeout(r, 800));
  return { stock: 25, elapsed: Math.round(performance.now() - start) };
}
