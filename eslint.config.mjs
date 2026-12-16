import next from "@next/eslint-plugin-next";
import hooks from "eslint-plugin-react-hooks";
import ts from "typescript-eslint";
import js from "@eslint/js";
const config = [
  {
    ignores: [
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      ".next/**",
      "next-env.d.ts",
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ["**/*.tsx"],
    plugins: { "@next/next": next, "react-hooks": hooks },
    rules: {
      ...next.configs["core-web-vitals"].rules,
      ...next.configs.recommended.rules,
      ...hooks.configs.recommended.rules,
    },
  },
];
export default config;
