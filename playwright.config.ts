import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: "http://127.0.0.1:3100",
    launchOptions: { executablePath: process.env.CHROMIUM },
  },
  webServer: {
    command: "pnpm start -H 127.0.0.1 -p 3100",
    url: "http://127.0.0.1:3100",
  },
});
