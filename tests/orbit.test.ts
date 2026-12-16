import { expect, it } from "vitest";
import { delay, options, orbitLink } from "../engines/orbit";
import { shop } from "../engines/shop";
it("bounds waits and transfers catalogue settings without modelled network time", () => {
  for (const v of ["9000", -1, "-1", null, "1e2", ["500"], "901"])
    expect(delay(v, 7)).toBe(7);
  const url = new URL(
    orbitLink("catalogue", [150, 300, 900, 1, 0, 1, 0]),
    "https://example.org",
  );
  expect(options(Object.fromEntries(url.searchParams))).toEqual({
    client: true,
    products: 300,
    stock: 900,
    parallel: false,
    progressive: true,
    warm: false,
  });
  expect(orbitLink("render", [0, 10, 20])).toContain("client=1");
  expect(orbitLink("render", [1, 10, 20])).toContain("client=0");
  expect(orbitLink("render", [2])).toBe("/orbit/static");
  expect(orbitLink("render", [3])).toBe("/orbit/revalidate");
  expect(orbitLink("boundary", [])).toBe("/orbit");
});
it("separates earlier visibility from end-to-end completion", () => {
  const v = [150, 300, 500, 0, 1, 0, 0];
  expect(shop.catalogue(v).metrics).toMatchObject({
    "Shell ms": 650,
    "Products ms": 650,
    "Full ms": 650,
  });
  expect(shop.catalogue(v.with(5, 1)).metrics).toMatchObject({
    "Shell ms": 150,
    "Products ms": 450,
    "Full ms": 650,
  });
  expect(shop.catalogue(v.with(3, 1).with(4, 0)).metrics["Full ms"]).toBe(1100);
});
