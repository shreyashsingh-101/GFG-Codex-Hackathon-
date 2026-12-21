import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { catalogue } from "../content";
import { topicOf } from "../content/library";

test("prediction and persistence", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "JavaScript 0 / 3 lessons", exact: true })
    .click();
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
  await expect(page.getByText(`2 of ${catalogue.length}`)).toBeVisible();
});
// Derive the groups from the full catalogue so every activity is replayed,
// with a separate timeout and failure report per lab.
for (const category of new Set(catalogue.map(topicOf))) {
  test(
    category +
      " activities have the right introduction and replay on a narrow screen",
    async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: 360, height: 800 });
      for (const item of catalogue.filter(
        (entry) => topicOf(entry) === category,
      )) {
        await page.goto("/#" + item.id);
        await expect(
          page.getByRole("heading", { name: item.title, exact: true }),
        ).toBeVisible();
        if (item.domain === "Experiments") {
          await expect(
            page.getByText(item.guide!.check, { exact: false }),
          ).toBeVisible();
          for (const c of item.controls) {
            const field = page.getByRole(c.options ? "combobox" : "slider", {
              name: c.label,
              exact: true,
            });
            await expect(field).toHaveAccessibleDescription(
              item.guide!.controls[c.label],
            );
          }
          for (const name of ["Theory", "Practical"])
            await expect(
              page.getByRole("heading", { name, exact: true }),
            ).toBeVisible();
          await expect(
            page.getByText(item.guide!.theory, { exact: true }),
          ).toBeVisible();
          await expect(
            page.getByText(item.guide!.practical, { exact: true }),
          ).toBeVisible();
          await expect(
            page.getByRole("button", { name: "Check design" }),
          ).toBeVisible();
        } else if (item.domain !== "Debugging") {
          await expect(
            page.getByRole("heading", { name: "Knowledge check" }),
          ).toBeVisible();
          await expect(page.getByPlaceholder("Your prediction")).toBeVisible();
        }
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
    },
  );
}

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
test("worker executes allowlisted operations, rejects other text and restores valid draft", async ({
  page,
  request,
}) => {
  const response = await request.get("/schedule.js");
  expect(response.headers()["content-security-policy"]).toContain(
    "connect-src 'none'",
  );
  await page.goto("/#JS-001");
  const editor = page.getByLabel("Schedule editor"),
    run = page.getByText("Run in worker");
  await run.click();
  await expect(page.getByText("Observed output · ADCB")).toBeVisible();
  await editor.fill('console.warn("hello")');
  await run.click();
  await expect(page.locator("main").getByRole("alert")).toContainText("Line 1");
  const code =
    'console.log("D")\nqueueMicrotask(() => console.log("B"))\nconsole.log("A")\nsetTimeout(() => console.log("C"), 0)';
  await editor.fill(code);
  await run.click();
  await expect(page.getByText(/Build passed/)).toBeVisible();
  await expect(page.getByText(/Valid draft saved/)).toBeVisible();
  await page.reload();
  await expect(editor).toHaveValue(code);
  await page.getByText("Restore example").click();
  await expect(editor).toHaveValue(/^console.log\("A"\)/);
});
test("observes React batching, functional updates and actual cleanup order", async ({
  page,
}) => {
  await page.goto("/#REACT-001");
  const run = page.getByText("Dispatch updates");
  await run.click();
  await expect(page.getByText("Current count · 1")).toBeVisible();
  await expect(page.getByText("Commit effects · 2")).toBeVisible();
  await page.getByRole("combobox").selectOption("1");
  await run.click();
  await expect(page.getByText("Current count · 3")).toBeVisible();
  await page.goto("/#REACT-002");
  await page.getByText("Next product").click();
  await page.getByText("Unmount", { exact: true }).click();
  await expect(page.locator(".log")).toHaveText([
    "Subscribe to product 0",
    "Unsubscribe from product 0",
    "Subscribe to product 1",
    "Unsubscribe from product 1",
  ]);
});
test("server flushes a Suspense fallback before inventory HTML, blocking mode waits", async ({
  baseURL,
}) => {
  const response = await fetch(
    baseURL + "/orbit?products=0&stock=800&progressive=1",
  );
  expect(response.status).toBe(200);
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let html = "",
    early = false;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    html += decoder.decode(chunk.value, { stream: true });
    if (html.includes("Checking stock") && !html.includes("25 in stock"))
      early = true;
  }
  expect(early).toBe(true);
  expect(html).toContain("25 in stock");
  const blocking = await (
    await fetch(
      baseURL + "/orbit?products=10&stock=20&progressive=0&parallel=0",
    )
  ).text();
  expect(blocking).toContain("25 in stock");
  expect(blocking).not.toContain("Checking stock");
});
test("catalogue controls reach live client reads, with retry and bounded inputs", async ({
  page,
  request,
}) => {
  await page.goto("/#EXP-002");
  await page.getByLabel("Render", { exact: false }).first().selectOption("1");
  const url = await page
    .getByRole("link", { name: /Open live Next/ })
    .getAttribute("href");
  expect(url).toContain("client=1");
  await page.route("**/api/catalogue*", (r) => r.abort(), { times: 1 });
  await page.goto(url!);
  await page.getByText("Retry reads").click();
  await expect(page.getByText(/25 in stock · browser fetch/)).toBeVisible();
  await expect(
    page.getByText(
      /Orbit hat · browser fetch|Orbit hat · \$12 · browser fetch/,
    ),
  ).toBeVisible();
  expect(
    (await request.get("/api/catalogue?resource=stock&ms=901")).status(),
  ).toBe(400);
  await page.getByText(/Return to the lab/).click();
  await expect(
    page.getByRole("heading", { name: "Why is my website slow?" }),
  ).toBeVisible();
});
test("static and revalidated route artifacts hydrate independently", async ({
  page,
}) => {
  for (const path of ["static", "revalidate"]) {
    await page.goto("/orbit/" + path);
    const text = await page.getByText(/^Generated at/).innerText();
    await page.reload();
    if (path === "static")
      await expect(page.getByText(/^Generated at/)).toHaveText(text);
    await page.getByText(/Add hat/).click();
    await expect(page.getByText(/Client total \$12/)).toBeVisible();
  }
});
test("labelled atomic strategy cannot oversell", async ({ page }) => {
  await page.goto("/#EXP-003");
  const mode = page.getByRole("combobox");
  await expect(mode.locator("option:checked")).toHaveText("Batch snapshot");
  await page.getByText("Finish", { exact: true }).click();
  await expect(
    page
      .locator("dt")
      .filter({ hasText: /^Sold$/ })
      .locator("+dd"),
  ).toHaveText("30");
  await mode.selectOption({ label: "Atomic" });
  await page.getByText("Finish", { exact: true }).click();
  await expect(
    page
      .locator("dt")
      .filter({ hasText: /^Sold$/ })
      .locator("+dd"),
  ).toHaveText("25");
  await page.getByText("Check design").click();
  await expect(page.getByText(/Reserve 25 units atomically/)).toContainText(
    "Pass",
  );
  await expect(page.getByText(/p95 at most/)).toContainText("Retry");
});
test("traverse prerequisite graph and open a lesson with the keyboard", async ({
  page,
}) => {
  await page.goto("/#Knowledge%20map/JS-001");
  const topic = page.getByRole("combobox", { name: "Focus topic" });
  await page.getByRole("link", { name: /JS-003.*Promises/ }).press("Enter");
  await expect(topic).toHaveValue("JS-003");
  await page.getByRole("link", { name: /Open activity/ }).press("Enter");
  await expect(
    page.getByRole("heading", { name: /Promises and async/ }),
  ).toBeVisible();
  await page.goBack();
  await expect(topic).toHaveValue("JS-003");
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
});
test("range values remain on one line", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("/#EXP-003");
  await expect(page.locator(".range-control b").first()).toHaveText("60");
  expect(
    await page
      .locator(".range-control b")
      .evaluateAll((nodes) =>
        nodes.every(
          (n) => n.scrollHeight <= n.clientHeight && n.clientHeight < 40,
        ),
      ),
  ).toBe(true);
});
test("apply real typing cadence and follow one input through all simulated layers", async ({
  page,
}) => {
  await page.goto("/#EXP-001");
  const field = page.getByPlaceholder("orbit");
  await field.pressSequentially("orbit", { delay: 60 });
  const apply = page.getByRole("button", { name: /Use \d+ ms in simulation/ });
  const interval = (await apply.innerText()).split(" ")[1];
  await apply.click();
  await expect(
    page.getByRole("slider", { name: "Key interval (ms)" }),
  ).toHaveValue(interval);
  await page.getByText("Finish", { exact: true }).click();
  const path = page.locator(".path");
  await path.getByText(/React ·/).click();
  await expect(
    page.getByRole("heading", { name: /Input “orbit”/ }),
  ).toBeVisible();
  await path.getByText(/Network ·/).click();
  await expect(page.getByRole("heading", { name: /GET orbit/ })).toBeVisible();
  await path.getByText(/DB ·/).click();
  await expect(
    page.getByRole("heading", { name: /Schedule lookup orbit/ }),
  ).toBeVisible();
});
test("slow worker can be stopped and a later run succeeds", async ({
  page,
}) => {
  await page.route(
    "**/schedule.js",
    (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: "self.onmessage = () => {}",
      }),
    { times: 1 },
  );
  await page.goto("/#JS-001");
  await page.getByText("Run in worker").click();
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "timed out",
  );
  await page.getByText("Run in worker").click();
  await expect(page.getByText("Observed output · ADCB")).toBeVisible();
});
test("dark mobile navigation opens and dismisses from keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByText("Your progress")).toBeVisible();
  await page.getByLabel("Toggle theme").click();
  const button = page.getByRole("button", { name: "Navigation" });
  await button.press("Enter");
  await expect(page.getByRole("link", { name: "Overview" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
});
test("leaving mobile navigation keeps the focused action visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 810 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Navigation" });
  const launch = page.getByRole("link", { name: "Launch experiment" });
  await expect(launch).toBeVisible();
  await menu.press("Enter");
  const navigation = page.getByRole("navigation");
  await expect(navigation.getByRole("link").first()).toBeFocused();
  await navigation.getByRole("link").last().press("Tab");
  await expect(menu).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Toggle theme" }),
  ).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(navigation).toBeHidden();
  await launch.press("Enter");
  const title = "The search bar that overwhelmed a server";
  await expect(page.getByRole("main", { name: title })).toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
});

test("filter case studies, deep link and restore a repair", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 810 });
  await page.goto("/#Debugging");
  await expect(page.getByRole("status")).toHaveText("50 cases");
  await page.getByRole("link", { name: "System Design 0/10 solved" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "10 cases in System Design",
  );
  await page.reload();
  await expect(page.locator("main section")).toHaveCount(10);
  await page.getByLabel("Search").fill("debug-050");
  await expect(
    page.getByText("No matching activities.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("link", { name: "JavaScript 0/10 solved" }).click();
  await page.getByLabel("Difficulty").selectOption("Starter");
  await page.getByLabel("Search").fill("free shipping");
  await expect(page.getByRole("status")).toHaveText("1 case in JavaScript");
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.getByText("The disappearing zero →").click();
  const starter = page.getByRole("radio").first();
  await starter.focus();
  await starter.press("ArrowDown");
  await page.getByText("Check fix").click();
  await expect(page.getByRole("status")).toContainText("Passed.");
  await page.reload();
  await expect(page.getByRole("radio", { name: "fee ?? 9" })).toBeChecked();
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.getByText("← JavaScript challenges").click();
  await expect(
    page.getByRole("link", { name: "JavaScript 1/10 solved" }),
  ).toHaveAttribute("aria-current", "page");
});
test("a repair survives navigation in the same task as submit", async ({
  page,
}) => {
  await page.goto("/#DEBUG-008");
  await page.getByRole("radio", { name: "fee ?? 9" }).check();
  // Hold a competing write open in another tab through the navigation.
  const other = await page.context().newPage();
  await other.goto("/orbit/static");
  await other.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("playground");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("progress", "readwrite");
          const store = tx.objectStore("progress");
          const end = performance.now() + 1200;
          function hold() {
            store.get("v1").onsuccess = () => {
              resolve();
              if (performance.now() < end) hold();
            };
          }
          tx.oncomplete = () => db.close();
          hold();
        };
      }),
  );
  const loaded = page.waitForEvent("load");
  await page.getByRole("button", { name: "Check fix" }).evaluate((button) => {
    (button as HTMLButtonElement).click();
    window.location.reload();
  });
  await loaded;
  await expect(page.locator("main > small")).toContainText("Demonstrated");
  await expect(page.getByRole("radio", { name: "fee ?? 9" })).toBeChecked();
});

test("legacy progress survives a burst of attempts and repeated reloads", async ({
  page,
}) => {
  await page.goto("/orbit/static");
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const r = indexedDB.open("playground", 1);
        r.onupgradeneeded = () =>
          r.result
            .createObjectStore("progress")
            .put({ passed: ["DEBUG-001"] }, "v1");
        r.onsuccess = () => {
          r.result.close();
          resolve();
        };
        r.onerror = () => reject(r.error);
      }),
  );
  await page.goto("/#DEBUG-008");
  await page.getByRole("button", { name: "Check fix" }).evaluate((button) => {
    for (let i = 0; i < 33; i++) (button as HTMLButtonElement).click();
  });
  await page.goto("/#Progress");
  for (let attempt = 0; attempt < 2; attempt++) {
    await page.reload();
    await expect(
      page.getByText("Checks attempted 33", { exact: false }),
    ).toBeVisible();
    await expect(page.getByText(`1 of ${catalogue.length}`)).toBeVisible();
  }
});

test("restoring a pending receipt cannot count a committed attempt twice", async ({
  page,
}) => {
  await page.goto("/#DEBUG-008");
  await page.getByRole("radio", { name: "fee ?? 9" }).check();
  await page.getByRole("button", { name: "Check fix" }).evaluate((button) => {
    (button as HTMLButtonElement).click();
    sessionStorage.setItem(
      "test-pending",
      sessionStorage.getItem("playground:pending")!,
    );
  });
  await expect
    .poll(() =>
      page.evaluate(() => sessionStorage.getItem("playground:pending")),
    )
    .toBeNull();
  await page.evaluate(() => {
    const copy = sessionStorage.getItem("test-pending")!;
    if (!JSON.parse(copy)?.length) throw new Error("Missing pending attempt");
    sessionStorage.setItem("playground:pending", copy);
  });
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Demonstrated");
  await page.goto("/#Progress");
  await expect(
    page.getByText("Checks attempted 1", { exact: false }),
  ).toBeVisible();
});
