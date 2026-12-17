// Formative checks are local to a syllabus module and award no lab credit.
export type QuickCheck = {
  prompt: string;
  options: [string, string, string];
  correct: 0 | 1 | 2;
  explanation: string;
};
