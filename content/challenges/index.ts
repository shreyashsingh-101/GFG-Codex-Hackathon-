import { fullStack } from "./full-stack";
import { systemsCases } from "./system";
import { nextCases } from "./next";
import { reactCases } from "./react";
import { javascript } from "./javascript";
import type { Category } from "./case";
export const originals: Record<string, Category> = {
  "DEBUG-001": "React",
  "DEBUG-002": "React",
  "DEBUG-003": "Full-Stack",
  "DEBUG-004": "Next.js",
  "DEBUG-005": "System Design",
  "DEBUG-006": "System Design",
};
export const studies = [
  ...javascript,
  ...reactCases,
  ...nextCases,
  ...systemsCases,
  ...fullStack,
];
