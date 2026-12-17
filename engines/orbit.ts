export type Options = {
  products: number;
  stock: number;
  parallel: boolean;
  progressive: boolean;
  client: boolean;
  warm: boolean;
};
export function delay(value: unknown, fallback: number) {
  return typeof value === "string" &&
    /^\d{1,3}$/.test(value) &&
    Number(value) <= 900
    ? Number(value)
    : fallback;
}
export function options(params: Record<string, unknown>): Options {
  return {
    products: delay(params.products, 300),
    stock: delay(params.stock, 800),
    parallel: params.parallel !== "0",
    progressive: params.progressive !== "0",
    client: params.client === "1",
    warm: params.warm === "1",
  };
}
export function orbitLink(adapter: string, values: number[]) {
  if (adapter === "render") {
    const [strategy, , products] = values;
    if (strategy === 2) return "/orbit/static";
    if (strategy === 3) return "/orbit/revalidate";
    return (
      "/orbit?products=" +
      products +
      "&stock=0&client=" +
      (strategy === 0 ? 1 : 0) +
      "&progressive=0"
    );
  }
  if (adapter !== "catalogue" && adapter !== "productsPrediction")
    return "/orbit";
  const [, products, stock, client, parallel, progressive, warm] = values;
  return (
    "/orbit?" +
    new URLSearchParams({
      products: String(products),
      stock: String(stock),
      client: String(client),
      parallel: String(parallel),
      progressive: String(progressive),
      warm: String(warm),
    })
  );
}
