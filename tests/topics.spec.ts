import { test, expect, type Locator } from "@playwright/test";
import { labFor } from "../content/cases";
import { tracks } from "../content/curriculum";
import { noteFor } from "../content/topics";

async function retryWithKeyboard(
  panel: Locator,
  question: {
    correct: number;
    options: readonly string[];
    explanation: string;
  },
) {
  const submit = panel.getByRole("button", { name: "Check answer" });
  const feedback = panel.locator(".practice-feedback");
  const answer = (index: number) =>
    panel.getByRole("radio", { name: question.options[index], exact: true });
  await expect(submit).toBeDisabled();
  await answer(1 - question.correct).press("Space");
  await submit.press("Enter");
  await expect(feedback).toContainText("Try again.");
  await answer(question.correct).press("Space");
  await expect(feedback).toHaveCount(0);
  await submit.press("Enter");
  await expect(feedback).toContainText("Correct. " + question.explanation);
}

for (const [index, track] of tracks.entries()) {
  test(
    track.title +
      " lessons, controls and repairs are reachable from the dashboard",
    async ({ page }) => {
      test.setTimeout(90000);
      const width = index % 2 === 0 ? 360 : 1280;
      await page.setViewportSize({ width, height: 810 });
      await page.goto("/");
      await page
        .getByRole("link", { name: /Explore the curriculum/ })
        .press("Enter");
      const main = page.getByRole("main");
      await expect(main).toBeFocused();
      await page
        .getByRole("group", { name: "Study tracks" })
        .getByRole("link", { name: track.title })
        .press("Enter");

      // The default list and the JavaScript track have identical topic buttons.
      await expect(main).toBeFocused();
      for (const [n, unit] of track.modules.entries()) {
        if (unit.level === "Senior") continue;
        await test.step(unit.id, async () => {
          const summary = page.locator("#module-" + unit.id);
          const row = summary.locator("..");
          const panel = row.locator(".topic-lesson");
          const open = (name: string) =>
            row.getByRole("button", { name, exact: true }).press("Enter");
          if (n) await summary.press("Enter");
          for (const label of unit.topics) {
            const note = noteFor(unit, label)!;
            await open(label);
            await expect(panel).toContainText(note.concept);
            await expect(panel).toContainText(note.prompt);
            const readings = panel.getByRole("link");
            await expect(readings).toHaveCount(note.sources.length);
            for (const [i, source] of note.sources.entries()) {
              await expect(readings.nth(i)).toHaveAttribute("href", source.url);
            }
            if (n === 0 && label === unit.topics[0]) {
              await retryWithKeyboard(panel, note);
            } else {
              await expect(
                panel.getByRole("radio", { checked: true }),
              ).toHaveCount(0);
            }
          }

          const lab = labFor(unit.id)!;
          await open("Experiment");
          const control = panel.getByRole("combobox", { name: lab.control });
          await expect(control.getByRole("option")).toHaveText(
            lab.settings.map(([name]) => name),
          );
          const output = panel.locator("[aria-live]");
          await expect(output).toContainText(lab.settings[0][1]);
          await control.selectOption({ label: lab.settings[1][0] });
          await expect(output).toContainText(lab.settings[1][1]);

          await open("Debugging");
          await expect(panel).toContainText(lab.repair.prompt);
          await expect(panel.getByRole("radio")).toHaveCount(2);
          if (n === 0) await retryWithKeyboard(panel, lab.repair);
          expect(
            await page.locator("html").evaluate((el) => el.scrollWidth),
          ).toBeLessThanOrEqual(width);
          await summary.press("Enter");
        });
      }
      await page.goto("/#Progress");
      await expect(page.getByText("0 of 112", { exact: true })).toBeVisible();
      await expect(page.getByText(/0 of 21 reviewed/)).toBeVisible();
    },
  );
}
