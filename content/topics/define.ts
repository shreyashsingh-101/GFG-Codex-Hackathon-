import { choice } from "../checks/choice";
import type { Article, Source } from "../sources";

// Topic labels are scoped to a module. “Caching” has different examples
// for a browser, a Next.js page and an ordering service.
export type TopicNote = {
  concept: string;
  prompt: string;
  options: [string, string];
  correct: 0 | 1;
  explanation: string;
  sources: [Source, ...Source[]];
};
export type TopicNotes = Record<string, Record<string, TopicNote>>;

export function topic(
  concept: string,
  prompt: string,
  answer: string,
  alternative: string,
  explanation: string,
  article: Article,
  ...further: Article[]
): TopicNote {
  return {
    concept,
    ...choice(prompt, answer, alternative, explanation),
    sources: [
      { ...article, role: "reference" },
      ...further.map((reading): Source => ({ ...reading, role: "further" })),
    ],
  };
}
