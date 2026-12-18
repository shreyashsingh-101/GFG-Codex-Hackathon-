import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { catalogue } from "../content";
import { tracks } from "../content/curriculum";
import { interviews } from "../content/interviews";

async function fits(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
    page.url(),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
}

async function accessible(page: Page) {
  await fits(page);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    page.url(),
  ).toEqual([]);
}

test("the dashboard leads through seven tracks to all 21 independent briefs", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/");
  await page
    .getByRole("link", { name: /Explore the curriculum/ })
    .press("Enter");
  const main = page.getByRole("main");
  await expect(main).toBeFocused();
  const index = page.getByRole("group", { name: "Study tracks" });
  await expect(index.getByRole("link")).toHaveCount(7);
  await accessible(page);
  for (const track of tracks) {
    const link = index.getByRole("link", { name: track.title });
    await link.click();
    await expect(page).toHaveURL("/#Curriculum/" + track.id);
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(
      main.getByRole("heading", { name: track.title, exact: true }),
    ).toBeVisible();
    const module = track.modules.at(-1)!;
    const senior = main.locator("summary").filter({ hasText: module.title });
    await expect(senior).toContainText("Senior interview practice");
    await senior.press("Enter");
    for (const problem of interviews.filter((i) => i.track === track.id)) {
      const row = main.getByRole("link", {
        name: "Interview " + problem.title,
      });
      await expect(row).toHaveAttribute("href", "#" + problem.id);
      await row.press("Enter");
      await expect(
        page.getByRole("main", { name: problem.title }),
      ).toBeFocused();
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(
        problem.title,
      );
      const article = main.getByRole("article");
      await expect(article).toContainText(problem.example);
      await expect(article.getByText(/Original Orbit Shop/)).toBeVisible();
      const sources = article.getByRole("group", { name: "Sources" });
      const links = sources.getByRole("link");
      await expect(links).toHaveCount(problem.sources.length);
      for (const [position, source] of problem.sources.entries()) {
        const reading = links.nth(position);
        await expect(reading).toContainText(source.title);
        await expect(reading).toHaveAttribute("href", source.url);
        await expect(reading).toHaveAttribute("rel", "noopener noreferrer");
        await expect(reading.locator("svg")).toBeVisible();
        await expect(sources).toContainText(source.publisher);
      }
      const rubric = main.getByRole("group", { name: "Review criteria" });
      await expect(rubric.getByRole("checkbox")).toHaveCount(
        problem.rubric.length,
      );
      await expect(main.locator("pre, code, textarea")).toHaveCount(0);
      await expect(
        main.getByRole("button", { name: /hint|reveal|solution/i }),
      ).toHaveCount(0);
      await fits(page);
      await main.getByRole("link", { name: "Back to curriculum" }).click();
      await expect(senior.locator("..")).toHaveJSProperty("open", true);
    }
  }
});

test("mobile curriculum and interview search find every track and brief", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("link", { name: "Take the tutorial" }).click();
  const main = page.getByRole("main");
  await main.getByRole("link", { name: "curriculum", exact: true }).click();
  const search = main.getByRole("searchbox", { name: "Search curriculum" });
  await search.fill("unknown syllabus title");
  await expect(main.getByRole("status")).toContainText("No matching modules");
  await main.getByRole("button", { name: "Clear" }).click();
  await expect(search).toHaveValue("");
  for (const track of tracks) {
    await search.fill(track.title);
    await expect(
      main.getByRole("heading", { name: track.title, exact: true }),
    ).toBeVisible();
  }
  for (const problem of interviews) {
    await search.fill(problem.title);
    await expect(
      main.getByRole("link", { name: "Interview " + problem.title }),
    ).toHaveAttribute("href", "#" + problem.id);
    await fits(page);
  }
  await page.getByRole("button", { name: "Navigation" }).press("Enter");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Interviews" })
    .press("Enter");
  const filter = main.getByRole("searchbox", { name: "Search interviews" });
  await expect(main.getByRole("status")).toHaveText("21 problems · 0 reviewed");
  await accessible(page);
  for (const track of tracks) {
    await filter.fill(track.title);
    await expect(
      main.getByRole("heading", { name: track.title, exact: true }),
    ).toBeVisible();
  }
  for (const problem of interviews) {
    await filter.fill(problem.title);
    const result = main.getByRole("link", { name: new RegExp(problem.id) });
    await expect(result).toContainText(problem.title);
    await result.click();
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      problem.title,
    );
    await fits(page);
    await page.goBack();
  }
  await filter.fill("INT-999");
  await expect(main.getByRole("status")).toContainText("No matching problems");
  await main.getByRole("button", { name: "Clear" }).press("Enter");
  await expect(main.getByRole("status")).toContainText("21 problems");
});

test("keyboard review survives reload, updates other tabs and leaves all 112 saved checks intact", async ({
  page,
  context,
}) => {
  const saved = {
    passed: catalogue.map((i) => i.id),
    values: Object.fromEntries(
      catalogue.map((i) => [i.id, i.controls.map((c) => c.start)]),
    ),
    recent: ["EXP-004"],
  };
  saved.values["EXP-004"] = [2, 1];
  await page.goto("/orbit/static");
  await page.evaluate(
    (snapshot) =>
      localStorage.setItem("playground:progress:v1", JSON.stringify(snapshot)),
    saved,
  );
  await page.goto("/");
  await expect(page.getByText("112 of 112")).toBeVisible();
  await page
    .getByRole("link", { name: /Senior interview problems.*0 of 21/ })
    .click();
  await page.getByRole("link", { name: /INT-001/ }).click();
  const [problem] = interviews;
  const first = page.getByRole("checkbox", { name: problem.rubric[0] });
  await first.press("Space");
  const status = page.getByRole("status");
  await expect(status).toContainText("In review · 1 of");
  await page.getByLabel("Toggle theme").click();
  await page.reload();
  await expect(first).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const other = await context.newPage();
  await other.goto("/#Progress");
  await expect(
    other.getByText(/Continue reviewing Concurrency limiter/),
  ).toBeVisible();
  await first.focus();
  for (const criterion of problem.rubric.slice(1)) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("checkbox", { name: criterion })).toBeFocused();
    await page.keyboard.press("Space");
  }
  await expect(status).toContainText("Reviewed ·");
  await expect(
    page.getByRole("progressbar", { name: "Criteria reviewed" }),
  ).toHaveAttribute("value", String(problem.rubric.length));
  await expect(other.getByText(/1 of 21 reviewed/)).toBeVisible();
  await expect(other.getByText("112 of 112")).toBeVisible();
  await expect(other.getByText(/Continue reviewing/)).toHaveCount(0);
  await page.reload();
  await expect(status).toContainText("Reviewed ·");
  await page.getByRole("link", { name: "Next problem" }).click();
  await expect(status).toContainText("Not reviewed");
  await page.getByRole("link", { name: "Back to curriculum" }).click();
  await expect(
    page.locator("summary").filter({ hasText: "Senior interview practice" }),
  ).toContainText("1 / 3 reviewed");
  await page.goto("/#EXP-004");
  await expect(page.getByLabel("Adds to A")).toHaveValue("2");
  await expect(page.getByLabel("Adds to B")).toHaveValue("1");
  await expect(page.locator("main > small")).toContainText("Passed");
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("playground:progress:v1")!),
    ),
  ).toMatchObject(saved);
});

test("mobile knowledge map connects related interviews and prerequisites in dark mode", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#Knowledge%20map");
  await page.getByLabel("Toggle theme").click();
  await page.getByLabel("Focus topic").selectOption("INT-019");
  await page
    .getByRole("link", { name: "Transaction isolation failures" })
    .press("Enter");
  await expect(page.getByLabel("Focus topic")).toHaveValue("INT-020");
  await page.getByRole("link", { name: /Open interview/ }).press("Enter");
  await expect(
    page.getByRole("main", { name: "Transaction isolation failures" }),
  ).toBeFocused();
  await page.getByRole("checkbox").first().check();
  await accessible(page);
  await page.getByRole("link", { name: "Back to curriculum" }).press("Enter");
  await expect(
    page.getByRole("link", { name: "Database management systems" }),
  ).toBeVisible();
  await accessible(page);
  await page
    .getByRole("link", { name: "Database management systems" })
    .press("Enter");
  await expect(page).toHaveURL("/#Curriculum/cs/cs-dbms");
  const destination = page.locator("#module-cs-dbms");
  await expect(destination).toBeFocused();
  await expect(destination).toBeInViewport();
  await expect(page.getByRole("list", { name: "Topics" })).toContainText(
    "Isolation",
  );
});

test("blocked storage warns and keeps self-review usable until reload", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("/#INT-021");
  const first = page.getByRole("checkbox").first();
  await first.check();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "review is temporary",
  );
  await page.getByRole("link", { name: "All interview problems" }).click();
  await page.getByRole("link", { name: /INT-021.*In review/ }).click();
  await expect(first).toBeChecked();
  await page.reload();
  await expect(first).toBeVisible();
  await expect(first).not.toBeChecked();
});

test("returning to the same prerequisite clears filters, reopens it and restores keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#Curriculum/cs/cs-web");
  const search = page.getByRole("searchbox", { name: "Search curriculum" });
  const destination = page.locator("#module-cs-web");
  const row = destination.locator("..");
  const prerequisite = page.getByRole("link", {
    name: "Web fundamentals",
    exact: true,
  });
  await expect(row).toHaveJSProperty("open", true);
  await search.fill("Software lifecycle");
  await expect(destination).toHaveCount(0);
  await prerequisite.press("Enter");
  await expect(search).toHaveValue("");
  await expect(destination).toBeFocused();
  await expect(destination).toBeInViewport();
  await destination.press("Enter");
  await expect(row).toHaveJSProperty("open", false);
  await page.locator("#module-cs-engineering").press("Enter");
  await prerequisite.press("Enter");
  await expect(row).toHaveJSProperty("open", true);
  await expect(destination).toBeFocused();
  await search.fill("unknown");
  await page.getByRole("button", { name: "Clear" }).press("Enter");
  await expect(search).toBeFocused();
  await page.goto("/#Interviews");
  const filter = page.getByRole("searchbox", { name: "Search interviews" });
  await filter.fill("unknown");
  await page.getByRole("button", { name: "Clear" }).press("Enter");
  await expect(filter).toBeFocused();
});
