import { useId, useState } from "react";
import { Check, PencilLine, RotateCcw } from "lucide-react";
import { checkFor } from "../content/checks";

export type Question = {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
};

// No form submission, progress write or attempt journal for formative practice.
export function QuestionCard({ question }: { question: Question }) {
  const group = useId();
  const [choice, choose] = useState<number>();
  const [checked, show] = useState(false);
  const right = choice === question.correct;
  return (
    <div className="question-card">
      <fieldset className="variants">
        <legend>{question.prompt}</legend>
        {question.options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name={group}
              checked={choice === index}
              onChange={() => {
                choose(index);
                show(false);
              }}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="primary"
          disabled={choice === undefined}
          onClick={() => show(true)}
        >
          <Check aria-hidden /> Check answer
        </button>
        <button
          onClick={() => {
            choose(undefined);
            show(false);
          }}
        >
          <RotateCcw aria-hidden /> Reset
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {checked && (
          <p className="practice-feedback">
            <strong>{right ? "Correct." : "Try again."}</strong>{" "}
            {question.explanation}
          </p>
        )}
      </div>
    </div>
  );
}

export function Practice({ id }: { id: string }) {
  const check = checkFor(id);
  const [open, toggle] = useState(false);
  if (!check) return null;
  return (
    <div className="practice">
      <button
        className="practice-toggle"
        aria-expanded={open}
        aria-controls={"practice-" + id}
        onClick={() => toggle(!open)}
      >
        <PencilLine aria-hidden />
        {open ? "Close practice" : "Try it yourself"}
      </button>
      <div id={"practice-" + id} hidden={!open}>
        <h3>Independent practice</h3>
        <p>{check.practice}</p>
        <h3>Quick check</h3>
        <p>
          Try a different example. This check leaves your progress unchanged.
        </p>
        <QuestionCard question={check} />
      </div>
    </div>
  );
}
