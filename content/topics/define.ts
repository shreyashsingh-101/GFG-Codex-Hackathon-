import type { Article, Source } from "../sources";

// Topic labels are scoped to a module. “Caching” has different examples
// for a browser, a Next.js page and an ordering service.
export type TopicNote = {
  concept: string;
  prompt: string;
  options: [string, string];
  correct: 0 | 1;
  explanation: string;
  source: Source;
};
export type TopicNotes = Record<string, Record<string, TopicNote>>;

export function topic(
  concept: string,
  prompt: string,
  answer: string,
  alternative: string,
  explanation: string,
  article: Article,
): TopicNote {
  // Stable ordering across renders without putting every answer first.
  const correct = prompt.length % 2 === 0 ? 0 : 1;
  return {
    concept,
    prompt,
    options: correct === 0 ? [answer, alternative] : [alternative, answer],
    correct,
    explanation,
    source: { ...article, role: "reference" },
  };
}
