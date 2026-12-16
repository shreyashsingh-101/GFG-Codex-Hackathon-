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
