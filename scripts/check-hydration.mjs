import assert from "node:assert/strict";
import console from "node:console";
import process from "node:process";
import { chromium } from "@playwright/test";

// Use next dev. Production React omits some attribute mismatch diagnostics.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const inject of [false, true]) {
    const page = await browser.newPage();
    const errors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && /hydrat|server rendered/i.test(msg.text()))
        errors.push(msg.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    if (inject) {
      // Recreate the extra class before React starts, leaving the app tree untouched.
      await page.addInitScript(() => {
        const { document, MutationObserver } = globalThis;
        const observer = new MutationObserver(() => {
          if (!document.documentElement) return;
          document.documentElement.classList.add("hydrated");
          observer.disconnect();
        });
        observer.observe(document, { childList: true });
      });
    }
    const response = await page.goto(
      "http://localhost:" + (process.env.PORT ?? "3000"),
    );
    assert.equal(response.status(), 200);
    assert.doesNotMatch(await response.text(), /<html[^>]*class="hydrated"/);
    await page.getByRole("link", { name: "Launch experiment" }).click();
    await page.getByRole("button", { name: "Step", exact: true }).click();
    assert.equal(
      await page
        .locator("html")
        .evaluate((el) => el.classList.contains("hydrated")),
      inject,
    );
    assert.deepEqual(errors, []);
    await page.getByLabel("Toggle theme").click();
    await page.reload();
    await page.getByRole("button", { name: "Step", exact: true }).waitFor();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    assert.deepEqual(errors, []);
    console.log(inject ? "PASS with injected root class" : "PASS clean page");
    await page.close();
  }
} finally {
  await browser.close();
}
