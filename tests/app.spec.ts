import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("prediction and persistence", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "JavaScript", exact: true }).click();
  await page.getByText("Event loop →").click();
  await page.getByRole("combobox").selectOption("1");
  await page.getByPlaceholder("Your prediction").fill("bad");
  await page.getByText("Check answer").click();
  await expect(page.getByRole("status")).toContainText("Try again");
  await page.getByText("Step", { exact: true }).click();
  await expect(page.getByText("Stack", { exact: true })).toBeVisible();
  await page.getByPlaceholder("Your prediction").fill("ADBC");
  await page.getByText("Check answer").click();
  await expect(page.getByRole("status")).toContainText("Passed");
  await page.reload();
  await expect(page.getByText(/min .*Passed/)).toBeVisible();
  await page.getByText("Reset", { exact: true }).click();
  await expect(page.getByRole("combobox")).toHaveValue("0");
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
});
test("dashboard, search design, real fetch and recovery", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.getByText("Your progress")).toBeVisible();
  await page.screenshot({ path: "test-results/home.png", fullPage: true });
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.getByText("Launch experiment").click();
  await page.getByText("Run", { exact: true }).click();
  await page.getByText("Pause", { exact: true }).click();
  await page.getByText("Finish", { exact: true }).click();
  await expect(page.getByText("Final results")).toBeVisible();
  await page.getByRole("slider", { name: /Debounce/ }).press("End");
  await page.getByRole("combobox").selectOption("1");
  await page.getByText("Check design").click();
  await expect(page.getByText(/Passed\. Debounce/)).toBeVisible();
  const field = page.getByPlaceholder("orbit");
  await page.route("**/api/products*", (r) => r.abort(), { times: 1 });
  await field.fill("or");
  await expect(page.getByText(/Could not fetch/)).toBeVisible();
  await page.getByText("Clear search").click();
  await field.fill("orbit");
  await expect(page.getByText("Orbit hat", { exact: true })).toBeVisible();
  expect((await request.get("/api/products?prefix=invalid")).status()).toBe(
    400,
  );
});
test("mobile repair, theme and map", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByLabel("Toggle theme").click();
  await page.getByRole("button", { name: "Navigation" }).click();
  await page.getByText("Debug challenges").click();
  await page.getByText("The search race condition →").click();
  await page.getByText("Check fix").click();
  await expect(page.getByRole("status")).toContainText("Try again");
  await page.getByRole("combobox").selectOption("2");
  await page.getByText("Check fix").click();
  await expect(page.getByRole("status")).toContainText("Passed");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  await page.goto("/#Knowledge%20map");
  await expect(
    page.getByText("Requires Promises and async execution").first(),
  ).toBeVisible();
});
test("measured React commits and streamed server example", async ({ page }) => {
  await page.goto("/#REACT-003");
  await page.getByRole("combobox").selectOption("1");
  await page.getByText("Finish", { exact: true }).click();
  await page.getByText(/Update parent/).click();
  await expect(page.getByText(/commits 2/)).toHaveCount(1);
  await expect(page.getByText(/commits 1/)).toHaveCount(1);
  await page.goto("/orbit");
  await expect(page.getByText(/25 in stock/)).toBeVisible();
  await page.getByRole("button", { name: /Add hat/ }).click();
  await expect(page.getByText(/Client total \$12/)).toBeVisible();
});
test("independent tabs preserve both achievements", async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  await page.goto("/#JS-001");
  await other.goto("/#JS-002");
  await other.getByPlaceholder("Your prediction").fill("5");
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  for (const tab of [page, other]) {
    await tab.getByText("Check answer").click();
    await expect(tab.getByRole("status")).toContainText("Passed");
  }
  await page.goto("/");
  await page.reload();
  await expect(page.getByText("2 of 21")).toBeVisible();
});
import { catalogue } from "../content";
test("all lessons render and replay on a narrow screen", async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 360, height: 800 });
  for (const item of catalogue) {
    await page.goto("/#" + item.id);
    await expect(
      page.getByRole("heading", { name: item.title, exact: true }),
    ).toBeVisible();
    await page.getByText("Finish", { exact: true }).click();
    await expect(page.getByText("Final results")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      item.id,
    ).toBeLessThanOrEqual(360);
    if (["EXP-001", "DEBUG-006", "REACT-003", "EXP-003"].includes(item.id))
      expect
        .soft(
          (await new AxeBuilder({ page }).analyze()).violations.map(
            (v) => v.id,
          ),
          item.id,
        )
        .toEqual([]);
  }
});
test("production response headers and store failure fallback", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      get() {
        throw new Error("blocked");
      },
    });
  });
  const response = await page.goto("/#JS-001");
  expect(response?.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  await expect(page.getByText(/Storage unavailable/)).toBeVisible();
  await page.getByPlaceholder("Your prediction").fill("A D C B");
  await page.getByText("Check answer").press("Enter");
  await expect(page.getByRole("status")).toContainText("Passed");
});
test("failed, guided and independent checks survive reload", async ({
  page,
}) => {
  await page.goto("/#JS-001");
  const check = async (value: string) => {
    await page.getByPlaceholder("Your prediction").fill(value);
    await page.getByText("Check answer").click();
  };
  await check("wrong");
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Needs practice");
  await page.getByText("Finish", { exact: true }).click();
  await check("ADCB");
  await expect(page.locator("main > small")).not.toContainText("Demonstrated");
  await page.getByText("Reset", { exact: true }).click();
  await check("ADCB");
  await expect(page.locator("main > small")).toContainText("Demonstrated");
  await page.getByRole("combobox").selectOption("1");
  await check("ADBC");
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Mastered");
  await page.goto("/#Progress");
  await expect(page.getByText(/Checks attempted 4/)).toBeVisible();
});
