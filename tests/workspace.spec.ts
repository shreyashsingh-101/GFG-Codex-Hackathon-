import { expect, test } from "@playwright/test";

test("reload keeps the dashboard free of focus borders and Tab still identifies controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 810 });
  await page.goto("/");
  await page.reload();
  await expect(page.getByText("Your progress")).toBeVisible();
  const main = page.getByRole("main");
  expect(await main.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe(
    "none",
  );
  await page.keyboard.press("Tab");
  const nav = page.getByRole("button", { name: "Navigation" });
  await expect(nav).toBeFocused();
  await expect(nav).toHaveCSS("outline-style", "solid");
});

test("theme and learning state persist on reload and in a new tab", async ({
  page,
  context,
}) => {
  await page.goto("/#JS-001");
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  await page.getByText("Check answer").click();
  await page.getByLabel("Toggle theme").click();
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(
    await page.evaluate(() => localStorage.getItem("playground:theme")),
  ).toBe("dark");
  const second = await context.newPage();
  await second.goto("/#Progress");
  await expect(second.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(second.getByText(/Checks attempted 1/)).toBeVisible();
  await second.getByLabel("Toggle theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("local storage recovers progress while IndexedDB is unavailable", async ({
  page,
  context,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "indexedDB", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("/#EXP-004");
  await page.getByLabel("Adds to A").selectOption({ label: "5" });
  await page.getByLabel("Adds to B").selectOption({ label: "2" });
  await page.getByText("Check design").click();
  await expect(page.getByRole("status")).toContainText("Passed");
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
  await expect(page.getByLabel("Adds to A")).toHaveValue("2");
  const recovered = await context.newPage();
  await recovered.goto("/#Progress");
  await expect(recovered.getByText(/Checks attempted 1/)).toBeVisible();
  await recovered.reload();
  await expect(recovered.getByText(/Checks attempted 1/)).toBeVisible();
});
test("a queued database open falls back and replays the offline check once", async ({
  page,
  context,
}) => {
  const blocker = await context.newPage();
  await blocker.goto("/orbit/static");
  await blocker.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("playground", 1);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          // Keep the connection alive until this tab closes. Opens queue
          // behind the delete without receiving their own blocked event.
          window.addEventListener("pagehide", () => request.result.close());
          const deletion = indexedDB.deleteDatabase("playground");
          deletion.onblocked = () => resolve();
          deletion.onerror = () => reject(deletion.error);
        };
      }),
  );
  await page.goto("/#JS-001");
  await expect(page.getByText(/Storage unavailable/)).toBeVisible({
    timeout: 10000,
  });
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  await page.getByText("Check answer").click();
  await expect(page.getByRole("status")).toContainText("Passed");
  await blocker.close();
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
  await expect(page.getByText(/Storage unavailable/)).toHaveCount(0);
  await page.goto("/#Progress");
  await page.reload();
  await expect(page.getByText(/Checks attempted 1\b/)).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem("playground:offline")),
  ).toBeNull();
});

test("an open workspace releases the database and keeps lessons usable", async ({
  page,
}) => {
  await page.goto("/#Progress");
  await expect(page.getByText("Skills demonstrated")).toBeVisible();
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const deletion = indexedDB.deleteDatabase("playground");
        deletion.onblocked = () => reject(Error("Workspace blocked deletion"));
        deletion.onerror = () => reject(deletion.error);
        deletion.onsuccess = () => resolve();
      }),
  );
  await expect(page.getByText(/Storage unavailable/)).toBeVisible();
  await page.goto("/#JS-001");
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  await page.getByText("Check answer").click();
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
});

test("a local backup can restore a missing database and ignores invalid saved values", async ({
  page,
}) => {
  await page.goto("/orbit/static");
  await page.evaluate(() => {
    localStorage.setItem(
      "playground:progress:v1",
      JSON.stringify({
        passed: ["JS-001", "OLD-009", "JS-001"],
        values: { "JS-001": [1], "JS-002": [999] },
        recent: ["JS-001", "OLD-009"],
        tokens: ["invalid"],
      }),
    );
    localStorage.setItem("playground:offline", "{");
    localStorage.setItem("playground:theme", "unknown");
  });
  await page.goto("/#JS-001");
  await expect(page.getByRole("combobox")).toHaveValue("1");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const data = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("playground:progress:v1")!),
  );
  expect(data.values).toEqual({ "JS-001": [1] });
  expect(data.passed).toEqual(["JS-001"]);
  await page.evaluate(() => localStorage.removeItem("playground:progress:v1"));
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
});

test("blocked local storage keeps the theme switch usable and does not break IndexedDB", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("/#JS-001");
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  await page.getByText("Check answer").click();
  await page.getByLabel("Toggle theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByText("Theme changes are temporary.")).toBeVisible();
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
});

test("each topic links to separate activity lists with matching counts", async ({
  page,
}) => {
  await page.goto("/");
  const rows = page.locator(".lab-card");
  await expect(rows).toHaveCount(5);
  for (const [index, row] of (await rows.all()).entries()) {
    const links = row.getByRole("link");
    await expect(links).toHaveCount(index === 4 ? 2 : 3);
    const topic = await row.getByRole("heading").innerText();
    for (const [kind, prefix, count] of [
      ["Lessons", "", 3],
      ["Experiments", "EXP-", 10],
      ["Debugging", "DEBUG-", 10],
    ] as const) {
      if (index === 4 && kind === "Lessons") continue;
      await row.locator('a[href="#' + kind + "/" + topic + '"]').click();
      const cards = page.locator("main section");
      await expect(cards).toHaveCount(count);
      const destinations = await cards
        .locator("a:first-child")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
      expect(new Set(destinations).size).toBe(count);
      for (const href of destinations)
        expect(href).toMatch(
          prefix ? new RegExp("^#" + prefix) : /^#(JS|NEXT|REACT|SYS)-/,
        );
      await page.goBack();
    }
  }
});
test("search stays within a library across topic changes", async ({ page }) => {
  await page.goto("/#Experiments");
  const search = page.getByLabel("Search");
  await search.fill("currency");
  await page.getByRole("link", { name: "Next.js 0/10 experiments" }).click();
  await expect(page.getByRole("status")).toHaveText("1 experiment in Next.js");
  await expect(search).toHaveValue("currency");
  await page.getByRole("link", { name: "3 lessons →" }).click();
  await expect(page.getByRole("status")).toHaveText("3 lessons in Next.js");
  await expect(search).toHaveValue("");
});

test("offline progress keeps earlier checks after repeated edits", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "indexedDB", { value: undefined }),
  );
  await page.goto("/#JS-001");
  await page.getByPlaceholder("Your prediction").fill("ADCB");
  await page.getByText("Check answer").click();
  await page.getByRole("combobox").evaluate((node) => {
    const select = node as HTMLSelectElement;
    for (let i = 0; i < 129; i++) {
      select.value = String(1 - (i % 2));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Demonstrated");
  await expect(page.getByRole("combobox")).toHaveValue("1");
});
