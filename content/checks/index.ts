import { foundationsChecks } from "./foundations";
import { systemsChecks } from "./systems";
import { webChecks } from "./web";

// Formative checks are local to a syllabus module and award no lab credit.
export type QuickCheck = {
  practice: string;
  prompt: string;
  options: [string, string, string];
  correct: 0 | 1 | 2;
  explanation: string;
};

const byModule = new Map([
  ...Object.entries(webChecks),
  ...Object.entries(systemsChecks),
  ...Object.entries(foundationsChecks),
]);

export function checkFor(unitId: string): QuickCheck | undefined {
  return byModule.get(unitId);
}
