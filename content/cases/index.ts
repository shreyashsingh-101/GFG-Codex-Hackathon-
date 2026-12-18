import { csCases } from "./cs-cases";
import { dsaCases } from "./dsa-cases";
import { fullCases } from "./full-cases";
import { nextCases } from "./next-cases";
import { systemCases } from "./system-cases";
import { webCases } from "./web-cases";
import type { Case } from "./define";

export const cases = [
  webCases,
  nextCases,
  fullCases,
  systemCases,
  dsaCases,
  csCases,
];
const byModule = new Map<string, Case>(
  cases.flatMap((group) => Object.entries(group)),
);
export const labFor = (id: string) => byModule.get(id);
