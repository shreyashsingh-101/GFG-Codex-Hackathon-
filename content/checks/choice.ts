// Deterministic so a rerender never moves a selected radio option.
export function choice(
  prompt: string,
  answer: string,
  other: string,
  explanation: string,
) {
  const correct: 0 | 1 = prompt.length % 2 === 0 ? 0 : 1;
  const options: [string, string] =
    correct === 0 ? [answer, other] : [other, answer];
  return { prompt, options, correct, explanation };
}
