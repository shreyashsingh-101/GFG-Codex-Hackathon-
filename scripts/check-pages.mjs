import { chromium, expect } from "@playwright/test";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { once } from "node:events";
import process from "node:process";
import console from "node:console";
import { URL } from "node:url";

// Exercise the export at a repository subpath, with no Next.js server.
const repo =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "GFG-Codex-Hackathon-";
const prefix = "/" + repo + "/";
const root = resolve(".next/pages-project/out");
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};
const server = createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = resolve(
    root,
    path.slice(prefix.length) + (path.endsWith("/") ? "index.html" : ""),
  );
  if (path.startsWith(prefix) && file.startsWith(root + sep)) {
    try {
      const data = await readFile(file);
      res.writeHead(200, {
        "Content-Type":
          (mime[extname(file)] ?? "text/plain") + "; charset=utf-8",
      });
      res.end(data);
      return;
    } catch {
      /* No dynamic fallback. */
    }
  }
  res.writeHead(404).end();
});
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  if (!process.env.PAGES_URL) {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
  }
  const url =
    process.env.PAGES_URL ??
    "http://127.0.0.1:" + server.address().port + prefix;
  const page = await browser.newPage({ viewport: { width: 390, height: 820 } });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  await page.goto(url);
  await page.getByText("Take the tutorial").click();
  await expect(
    page.getByRole("heading", { name: "Fill two baskets" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Start course" }).click();
  await expect(
    page.getByRole("heading", { name: "Two baskets, two closures" }),
  ).toBeVisible();
  await page.getByLabel("Adds to A").selectOption({ label: "5" });
  await page.getByLabel("Adds to B").selectOption({ label: "2" });
  await page.getByRole("button", { name: "Check design" }).click();
  await expect(page.getByRole("status")).toContainText("Passed.");
  await page.reload();
  await expect(page.locator("main > small")).toContainText("Passed");
  await page.goto(url + "#Experiments");
  await expect(page.locator(".sequence section")).toHaveCount(50);
  await page.goto(url + "#JS-001");
  await page.getByText("Run in worker").click();
  await expect(page.getByText("Observed output · ADCB")).toBeVisible();
  await page.goto(url + "#EXP-001");
  await page.getByPlaceholder("orbit").fill("orbit");
  await expect(page.getByText("Orbit hat", { exact: true })).toBeVisible();
  await page.goto(url + "#NEXT-003");
  const staticLink = await page
    .getByRole("link", { name: /Open static catalogue/ })
    .getAttribute("href");
  await page.goto(new URL(staticLink, url).href);
  await page.getByText(/Add hat/).click();
  await expect(page.getByText(/Client total \$12/)).toBeVisible();
  await page.getByText(/Return to rendering/).click();
  await expect(
    page.getByRole("heading", { name: "Rendering strategies" }),
  ).toBeVisible();
  // Return through the exported root, then follow the same links as a learner.
  await page.goto(url);
  await page.getByRole("link", { name: /Explore the curriculum/ }).click();
  const tracks = page.getByRole("group", { name: "Study tracks" });
  await expect(tracks.getByRole("link")).toHaveCount(7);
  await tracks.getByRole("link", { name: /Coding & DSA/ }).click();
  // Verify lazy-loaded topic assets under the repository prefix.
  const row = page.locator("#module-dsa-complexity").locator("..");
  const panel = row.locator(".topic-lesson");
  await row
    .getByRole("button", { name: "Time complexity", exact: true })
    .press("Enter");
  await panel.getByRole("radio", { name: "It triples" }).check();
  await panel.getByRole("button", { name: "Check answer" }).click();
  await expect(panel).toContainText("Correct.");
  await row.getByRole("button", { name: "Experiment", exact: true }).click();
  await panel
    .getByRole("combobox", { name: "Available couriers" })
    .selectOption({ label: "Five" });
  await expect(panel).toContainText("30 quotes");
  await row.getByRole("button", { name: "Debugging", exact: true }).click();
  await panel
    .getByRole("radio", { name: /Multiply the product count/ })
    .check();
  await panel.getByRole("button", { name: "Check answer" }).click();
  await expect(panel).toContainText("Correct.");
  await page.getByRole("link", { name: "Interview problems" }).click();
  await expect(page.getByRole("status")).toContainText("3 problems");
  await page
    .getByRole("searchbox", { name: "Search interviews" })
    .fill("Top-K");
  await page.getByRole("link", { name: /Top-K products/ }).click();
  await expect(page).toHaveURL(url + "#INT-017");
  const checks = page
    .getByRole("group", { name: "Review criteria" })
    .getByRole("checkbox");
  await checks.first().press("Space");
  await page.getByLabel("Toggle theme").click();
  await page.reload();
  await expect(checks.first()).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(
    await page.locator("html").evaluate((el) => el.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const box of (await checks.all()).slice(1)) await box.check();
  await expect(page.getByRole("status")).toContainText("Reviewed ·");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Progress" })
    .click();
  await expect(page).toHaveURL(url + "#Progress");
  await expect(page.getByText("1 of 112", { exact: true })).toBeVisible();
  await expect(page.getByText(/1 of 21 reviewed/)).toBeVisible();
  expect(errors).toEqual([]);
  console.log(
    "Passed Pages navigation, 50 experiments, reload, worker, search, cart, curriculum, topic checks, experiment, repair and independent interview review on mobile and desktop at " +
      url,
  );
} finally {
  await browser.close();
  if (server.listening) server.close();
}
