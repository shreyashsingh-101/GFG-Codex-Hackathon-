import { choice } from "../checks/choice";

// An illustrative comparison has two authored outcomes, without a runtime,
// timer or grading adapter. Debugging uses a separate decision about the case.
type Setting = [label: string, outcome: string];
export function lab(
  topic: string,
  setup: string,
  control: string,
  first: Setting,
  second: Setting,
  prompt: string,
  repair: string,
  alternative: string,
  explanation: string,
) {
  return {
    topic,
    setup,
    control,
    settings: [first, second],
    repair: choice(prompt, repair, alternative, explanation),
  };
}
export type Case = ReturnType<typeof lab>;
