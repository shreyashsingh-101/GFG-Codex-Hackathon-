import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    coverage: {
      thresholds: { lines: 80, branches: 80 },
      include: ["engines/**/*.ts"],
    },
  },
});
