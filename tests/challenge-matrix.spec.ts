import { expect, test } from "@playwright/test";
import { catalogue } from "../content";
import { sourcesFor } from "../content/sources";
import { categories } from "../content/challenges/case";
import { solutions } from "./solutions";

for (const [round, width] of [1440, 820, 375].entries()) {
  for (const category of categories) {
    test(category + " repairs at " + width + "px", async ({ page }) => {
      test.setTimeout(120000);
      await page.setViewportSize({ width, height: 850 });
      const items = catalogue.filter(
        (item) => item.domain === "Debugging" && item.category === category,
      );
      expect(items).toHaveLength(10);
      for (const item of items)
        await test.step(item.id, async () => {
          await page.goto("/#" + item.id);
          await expect(
            page.getByRole("heading", { name: item.title, exact: true }),
          ).toBeVisible();
          const sources = page.getByRole("group", {
            name: "Sources",
            exact: true,
          });
          await expect(sources).toContainText("Original Orbit Shop activity");
          const links = sources.getByRole("link");
          const entries = sourcesFor(item.id);
          await expect(links).toHaveCount(entries.length);
          for (const [index, source] of entries.entries()) {
            await expect(links.nth(index)).toHaveAttribute("href", source.url);
            await expect(links.nth(index)).toContainText(source.title);
            await expect(sources).toContainText(source.publisher);
          }
          const check = page.getByRole("button", { name: "Check fix" });
          const feedback = page.getByRole("status");
          await check.click();
          await expect(feedback).toContainText("Try again.");
          const options = solutions[item.id];
          const values = options[round % options.length];
          for (const [i, value] of values.entries()) {
            const control = item.controls[i];
            if (!control.options) {
              const slider = page.getByRole("slider", { name: control.label });
              const distance = value - control.start;
              for (let j = 0; j < Math.abs(distance); j++)
                await slider.press(distance > 0 ? "ArrowRight" : "ArrowLeft");
              await expect(slider).toHaveValue(String(value));
            } else if (await page.getByRole("radio").count()) {
              await page
                .getByRole("radio", {
                  name: control.options[value],
                  exact: true,
                })
                .check();
            } else {
              await page
                .getByRole("combobox")
                .selectOption({ label: control.options[value] });
            }
          }
          await check.click();
          await expect(feedback).toContainText("Passed. " + item.solution);
          await page
            .getByRole("button", { name: "Finish", exact: true })
            .click();
          await expect(page.getByText("Final results")).toBeVisible();
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
            item.id,
          ).toBeLessThanOrEqual(width);
          await page
            .getByRole("button", { name: "Reset", exact: true })
            .click();
          await expect(page.getByText("Final results")).toHaveCount(0);
          await check.click();
          await expect(feedback).toContainText("Try again.");
          console.log("MATRIX", width, item.id, "PASS");
        });
    });
  }
}
