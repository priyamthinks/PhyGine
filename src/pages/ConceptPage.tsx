import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { conceptById, topicMeta } from "../data";
import { useApp } from "../AppContext";
import CalculatorPanel from "../components/CalculatorPanel";
import QuestionCard from "../components/QuestionCard";
import { generateQuestions, PracticeQuestion } from "../lib/practice";

export default function ConceptPage() {
  const { conceptId } = useParams<{ conceptId: string }>();
  const { bridgeMode } = useApp();
  const concept = conceptById(conceptId ?? "");
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [genCount, setGenCount] = useState(0);

  const meta = useMemo(() => (concept ? topicMeta(concept.topic) : null), [concept]);

  // navigating to a different concept must not carry over generated questions
  useEffect(() => setQuestions([]), [conceptId]);

  if (!concept || !meta) {
    return (
      <main className="container">
        <div className="empty-note">
          Concept not found. <Link to="/">Back to home</Link>
        </div>
      </main>
    );
  }

  const generate = () => {
    setQuestions(
      generateQuestions({
        concepts: [concept],
        count: 3,
        difficulty: "mixed",
        seed: Date.now() + genCount,
      })
    );
    setGenCount((n) => n + 1);
  };

  return (
    // key by concept id so calculator/practice state resets when navigating between concepts
    <main className="container" key={concept.id}>
      <div className="page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / <Link to={`/topic/${concept.topic}`}>{meta.name}</Link> /{" "}
          {concept.name}
        </div>
        <h2>
          <span>{concept.icon}</span> {concept.name}
        </h2>
        <div>
          <span className="badge">{concept.level}</span>
          <span className="badge">{concept.chapter}</span>
          {concept.advancedOnly && <span className="badge bridge-badge">Advanced Bridge</span>}
        </div>
      </div>

      {concept.advancedOnly && (
        <div className="advanced-banner">
          🚀 <strong>Advanced — not required in full depth for ICSE.</strong> This is a Class
          11–12 preview to show where your ICSE physics leads.
        </div>
      )}

      <div className="section">
        <h3><span className="sec-icon">📖</span> Definition (ICSE-ready)</h3>
        <p>{concept.definition}</p>
      </div>

      <div className="section">
        <h3><span className="sec-icon">🧮</span> Formula box</h3>
        {concept.formulas.map((f) => (
          <div className="formula-box" key={f}>{f}</div>
        ))}
      </div>

      <CalculatorPanel concept={concept} />

      <div className="section">
        <h3><span className="sec-icon">⚠️</span> Common mistakes</h3>
        <ul className="mistake-list">
          {concept.commonMistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3><span className="sec-icon">🎯</span> ICSE exam tip</h3>
        <div className="tip-box">{concept.icseTip}</div>
      </div>

      {concept.bridge && bridgeMode && (
        <div className="bridge-box">
          <h3>🚀 Beyond ICSE: {concept.bridge.title}</h3>
          <p>{concept.bridge.text}</p>
          {concept.bridge.formula && <div className="formula-box">{concept.bridge.formula}</div>}
          <p style={{ fontSize: "0.8rem", opacity: 0.75 }}>
            Advanced — not required in full depth for ICSE.
          </p>
        </div>
      )}
      {concept.bridge && !bridgeMode && (
        <div className="section no-print" style={{ fontSize: "0.85rem", color: "var(--ink3)" }}>
          🚀 A Class 11–12 extension of this topic exists — switch on the Bridge toggle in the
          header to see it.
        </div>
      )}

      <div className="section">
        <h3><span className="sec-icon">📝</span> Practice this concept</h3>
        <button className="btn no-print" onClick={generate}>
          {questions.length > 0 ? "Generate new questions" : "Generate practice questions"}
        </button>
        {questions.map((q, i) => (
          <QuestionCard key={`${genCount}-${i}`} q={q} index={i} />
        ))}
        <p style={{ fontSize: "0.82rem", color: "var(--ink3)", marginTop: 10 }}>
          Want a full test? Use <Link to="/practice">Practice mode</Link> to mix topics,
          difficulties and question types.
        </p>
      </div>
    </main>
  );
}
