import type { Options } from "../../engines/orbit";
export const items = { products: "Orbit hat · $12", stock: "25 in stock" };
export type Resource = keyof typeof items;
export async function read(resource: Resource, ms: number) {
  if (ms > 0) await new Promise((r) => setTimeout(r, ms));
  return items[resource];
}
export function startReads(options: Options) {
  const start = performance.now();
  async function measure(name: Resource) {
    const began = Math.round(performance.now() - start);
    const value = await read(name, options.warm ? 0 : options[name]);
    return { value, began, end: Math.round(performance.now() - start) };
  }
  const products = measure("products");
  const stock = options.parallel
    ? measure("stock")
    : products.then(() => measure("stock"));
  return { products, stock };
}
export function generatedAt() {
  return new Date().toISOString();
}
