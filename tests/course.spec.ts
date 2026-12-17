import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { course, itemsFor } from "../content/library";
import { levels } from "../engines/core";

test("practice in the tutorial, then earn and resume real course progress", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 840 });
  await page.goto("/");
  await page.getByRole("link", { name: "Take the tutorial" }).press("Enter");
  await expect(
    page.getByRole("heading", { name: "Fill two baskets" }),
  ).toBeVisible();
  const check = page.getByRole("button", { name: "Check design" });
  const feedback = page.getByRole("status");
  await check.click();
  await expect(feedback).toContainText("Try again");
  await page.getByRole("button", { name: "Hint" }).click();
  await expect(feedback).toContainText("Subtract");
  async function solve() {
    await page.getByLabel("Adds to A").selectOption({ label: "5" });
    await page.getByLabel("Adds to B").selectOption({ label: "2" });
    await check.click();
    await expect(feedback).toContainText("Passed.");
  }
  await solve();
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByLabel("Adds to A")).toHaveValue("0");
  await page.getByRole("link", { name: "Start course" }).click();
  await expect(page.getByText(/Step 1 of 50/)).toBeVisible();
  await expect(page.locator("main > small")).toContainText("New");
  await solve();
  await page.getByRole("link", { name: "Next experiment" }).press("Enter");
  await expect(
    page.getByRole("heading", { name: course[1].title }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Step 2 of 50/)).toBeVisible();
  await page.getByRole("link", { name: "Previous" }).click();
  await expect(page.locator("main > small")).toContainText("Passed");
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Continue course" }),
  ).toHaveAttribute("href", "#Course/" + course[1].id);
});

test("path preserves steps across filters and topic navigation", async ({
  page,
}) => {
  await page.goto("/#Experiments");
  const links = page.locator(".sequence section a");
  await expect(links).toHaveCount(50);
  expect(
    await links.evaluateAll((rows) => rows.map((a) => a.getAttribute("href"))),
  ).toEqual(course.map((i) => "#Course/" + i.id));
  for (const level of levels) {
    await page.getByLabel("Difficulty").selectOption(level);
    const stage = course.filter((i) => i.difficulty === level);
    await expect(links).toHaveCount(stage.length);
    await expect(links.first().locator(".ordinal")).toContainText(
      String(course.indexOf(stage[0]) + 1).padStart(2, "0"),
    );
  }
  await page.goto("/#Experiments/Full-Stack");
  await page.getByLabel("Difficulty").selectOption("");
  await expect(links).toHaveCount(10);
  const path = itemsFor("Experiments", "Full-Stack");
  await links.first().click();
  await expect(page.getByText(/Step 1 of 10/)).toBeVisible();
  await page.getByRole("link", { name: "Next experiment" }).click();
  await expect(
    page.getByRole("heading", { name: path[1].title }),
  ).toBeVisible();
  await page.goto("/#Course/EXP-003");
  await expect(page.getByText(/Step 50 of 50/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View progress" }),
  ).toHaveAttribute("href", "#Progress");
});
test("desktop keyboard users can skip navigation without losing their experiment", async ({
  page,
}) => {
  await page.goto("/#Course/EXP-004");
  await expect(page.getByText(/Step 1 of 50/)).toBeVisible();
  await page.getByRole("link", { name: "Skip to content" }).press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page).toHaveURL(/#Course\/EXP-004$/);
});
