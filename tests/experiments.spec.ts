import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { catalogue } from "../content";
import { categories } from "../content/challenges/case";
import { designs } from "./experiment-answers";

test("discover all experiments, filter by topic and revisit the full-stack URL", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".lab-card")).toHaveCount(5);
  for (const card of await page.locator(".lab-card").all())
    await expect(card).toContainText("0 / 10 experiments");
  await page.getByRole("link", { name: "All 50 experiments" }).press("Enter");
  await expect(page.getByRole("status")).toHaveText("50 experiments");
  await page
    .getByRole("link", { name: "Next.js 0/10 experiments" })
    .press("Enter");
  await page.getByLabel("Search").fill("currency");
  await expect(page.getByRole("status")).toHaveText("1 experiment in Next.js");
  await page
    .getByRole("combobox", { name: "Difficulty" })
    .selectOption("Advanced");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "10 experiments in Next.js",
  );
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.goto("/#Full-Stack");
  await expect(page.getByRole("status")).toHaveText(
    "10 experiments in Full-Stack",
  );
  await expect(
    page.getByRole("link", { name: /Full-Stack · EXP-001 ·/ }),
  ).toBeVisible();
  await page.goto("/#JavaScript");
  await expect(page.locator("main section")).toHaveCount(3);
  await expect(page.getByRole("status")).toHaveText("3 lessons in JavaScript");
  await expect(page.locator('main a[href^="#EXP-"]')).toHaveCount(0);
  await page.getByRole("link", { name: "10 experiments →" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "10 experiments in JavaScript",
  );
});

for (const category of categories) {
  test(
    category + " experiment controls, goals, progress and reset",
    async ({ page }) => {
      test.setTimeout(120000);
      await page.setViewportSize({ width: 375, height: 820 });
      await page.goto("/");
      await page
        .locator(".lab-card")
        .filter({
          has: page.getByRole("heading", { name: category, exact: true }),
        })
        .getByRole("link", { name: /experiments/ })
        .click();
      await expect(page.getByRole("status")).toHaveText(
        "10 experiments in " + category,
      );
      await expect(page.locator("main section")).toHaveCount(10);
      const items = catalogue.filter(
        (i) => i.category === category && i.id in designs,
      );
      for (const [index, item] of items.entries())
        await test.step(item.id, async () => {
          await page.locator('main section a[href="#' + item.id + '"]').click();
          const check = page.getByRole("button", { name: "Check design" });
          await check.click();
          await expect(page.getByRole("status")).toContainText("Try again.");
          const [x, y, key, start, end] = designs[item.id];
          const metric = page.getByRole("progressbar", {
            name: key + " · Current",
            exact: true,
          });
          await expect(metric).toHaveAttribute("value", String(start));
          for (const [i, value] of [x, y].entries())
            await page
              .getByRole("combobox")
              .nth(i)
              .selectOption({ value: String(value) });
          await expect(metric).toHaveAttribute("value", String(end));
          await page.getByRole("button", { name: "Step", exact: true }).click();
          await page
            .getByRole("button", { name: "Finish", exact: true })
            .click();
          await expect(page.getByText("Final results")).toBeVisible();
          await check.press("Enter");
          await expect(page.getByRole("status")).toContainText(
            "Passed. " + item.solution,
          );
          if (index === 0) {
            expect(
              (await new AxeBuilder({ page }).analyze()).violations.map(
                (v) => v.id,
              ),
            ).toEqual([]);
            await page.reload();
            await expect(metric).toHaveAttribute("value", String(end));
            await expect(page.locator("main > small")).toContainText("Passed");
          }
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(375);
          await page
            .getByRole("button", { name: "Reset", exact: true })
            .click();
          await expect(metric).toHaveAttribute("value", String(start));
          await page
            .getByRole("link", { name: "← " + category + " experiments" })
            .click();
          await expect(
            page.getByRole("link", {
              name: category + " " + (index + 1) + "/10 experiments",
            }),
          ).toHaveAttribute("aria-current", "page");
        });
    },
  );
}
