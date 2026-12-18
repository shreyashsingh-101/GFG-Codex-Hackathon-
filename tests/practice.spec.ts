import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { checkFor } from "../content/checks";
import { tracks } from "../content/curriculum";

test("exercise, retry and reset are isolated in all 61 non-senior modules", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.setViewportSize({ width: 360, height: 810 });
  await page.goto("/");
  await page.getByRole("link", { name: /Explore the curriculum/ }).click();
  const main = page.getByRole("main");
  await expect(main).toBeFocused();
  for (const track of tracks) {
    await page
      .getByRole("group", { name: "Study tracks" })
      .getByRole("link", { name: track.title })
      .press("Enter");
    // JavaScript is already visible before the explicit track route mounts.
    // Wait for the navigation focus handoff before opening its first panel.
    await expect(main).toBeFocused();
    for (const [n, unit] of track.modules.entries()) {
      const summary = page.locator("#module-" + unit.id);
      const panel = summary.locator("..");
      if (n) await summary.press("Enter");
      const toggle = panel.getByRole("button", { name: "Try it yourself" });
      if (unit.level === "Senior") {
        await expect(toggle).toHaveCount(0);
        continue;
      }
      const check = checkFor(unit.id)!;
      await toggle.press("Enter");
      const practice = panel.locator(".practice");
      await expect(practice).toContainText(check.practice);
      const options = practice
        .getByRole("group", { name: check.prompt })
        .getByRole("radio");
      const submit = practice.getByRole("button", { name: "Check answer" });
      await expect(submit).toBeDisabled();
      const feedback = practice.locator("[aria-live]");
      if (n === 0) {
        await options.nth((check.correct + 1) % 3).press("Space");
        await submit.press("Enter");
        await expect(feedback).toContainText("Try again.");
      }
      await options.nth(check.correct).press("Space");
      await expect(feedback).toBeEmpty();
      await submit.press("Enter");
      await expect(feedback).toContainText("Correct. " + check.explanation);
      if (unit.id === "cs-sql") {
        const scan = await new AxeBuilder({ page }).analyze();
        expect(scan.violations.map((v) => v.id)).toEqual([]);
      }
      expect(
        await page.locator("html").evaluate((el) => el.scrollWidth),
        unit.id,
      ).toBeLessThanOrEqual(360);
      await practice.getByRole("button", { name: "Reset" }).click();
      await expect(submit).toBeDisabled();
      await expect(feedback).toBeEmpty();
      await summary.press("Enter");
    }
  }
  await page.goto("/#Progress");
  await expect(page.getByText("0 of 112", { exact: true })).toBeVisible();
  await expect(page.getByText(/0 of 21 reviewed/)).toBeVisible();
});
