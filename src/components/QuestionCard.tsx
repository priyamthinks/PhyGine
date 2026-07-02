import { useState } from "react";
import { PracticeQuestion } from "../lib/practice";

const KIND_LABEL: Record<PracticeQuestion["kind"], string> = {
  numerical: "Numerical",
  short: "Very short answer",
  assertion: "Assertion–Reason",
};

export default function QuestionCard({
  q,
  index,
  showAnswer,
}: {
  q: PracticeQuestion;
  index: number;
  /** undefined = per-card reveal button; true/false = controlled (worksheets) */
  showAnswer?: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const show = showAnswer ?? revealed;

  return (
    <div className="question-card">
      <div className="q-meta">
        Q{index + 1} · {KIND_LABEL[q.kind]} · {q.conceptName}
      </div>
      <div className="q-text">{q.text}</div>
      {q.options && (
        <ul className="q-options">
          {q.options.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      )}
      {showAnswer === undefined && (
        <button className="reveal-btn no-print" onClick={() => setRevealed(!revealed)}>
          {revealed ? "Hide solution" : "Show solution"}
        </button>
      )}
      {show && (
        <div className="answer-block">
          {q.steps ? (
            <div className="steps">
              {q.steps.map((s, i) => (
                <div className="step" key={i}>
                  <div className="step-label">{s.label}</div>
                  <div className="step-text">{s.text}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="final">{q.answer}</div>
          )}
          {q.steps && <div className="final">Answer: {q.answer}</div>}
          {q.mistakeWarning && (
            <div className="mistake-warning">⚠ Watch out: {q.mistakeWarning}</div>
          )}
        </div>
      )}
    </div>
  );
}
