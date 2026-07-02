import { useState } from "react";
import { Link } from "react-router-dom";
import { CONCEPTS, TOPICS } from "../data";
import { useApp } from "../AppContext";
import { Difficulty, generateQuestions, PracticeQuestion } from "../lib/practice";
import QuestionCard from "../components/QuestionCard";

export default function TeacherPage() {
  const { bridgeMode } = useApp();
  const [topicIds, setTopicIds] = useState<string[]>(["mechanics"]);
  const [difficulty, setDifficulty] = useState<Difficulty>("mixed");
  const [count, setCount] = useState(10);
  const [includeBridge, setIncludeBridge] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [title, setTitle] = useState("PhyGine Worksheet");
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [seed, setSeed] = useState<number | null>(null);

  const toggleTopic = (id: string) => {
    setTopicIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((t) => t !== id) : prev) : [...prev, id]
    );
  };

  const generate = () => {
    const s = Math.floor(Math.random() * 2 ** 31);
    const pool = CONCEPTS.filter(
      (c) =>
        topicIds.includes(c.topic) &&
        (includeBridge || !c.advancedOnly)
    );
    setQuestions(generateQuestions({ concepts: pool, count, difficulty, seed: s }));
    setSeed(s);
    setShowKey(false);
  };

  return (
    <main className="container">
      <div className="page-head no-print">
        <div className="crumbs">
          <Link to="/">Home</Link> / Teacher mode
        </div>
        <h2>👩‍🏫 Teacher mode — worksheet generator</h2>
        <p style={{ color: "var(--ink3)" }}>
          Build a worksheet, toggle the answer key, then print or save as PDF. Worksheets are
          seeded, so the same seed reproduces the same paper.
        </p>
      </div>

      <div className="section no-print">
        <h3>1 · Choose topics</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {TOPICS.filter((t) => t.id !== "bridge").map((t) => (
            <button
              key={t.id}
              className={`calc-tab ${topicIds.includes(t.id) ? "active" : ""}`}
              onClick={() => toggleTopic(t.id)}
            >
              {t.icon} {t.name}
            </button>
          ))}
          <button
            className={`calc-tab ${includeBridge ? "active" : ""}`}
            onClick={() => setIncludeBridge((b) => !b)}
            title="Include Class 11-12 bridge questions"
          >
            🚀 Include Advanced Bridge
          </button>
        </div>
        {includeBridge && (
          <p style={{ fontSize: "0.82rem", color: "var(--bridge-ink)", marginTop: 8 }}>
            Bridge questions will be mixed in — they are beyond the ICSE syllabus.
            {!bridgeMode && " (You can keep the student-facing Bridge toggle off; this only affects the worksheet.)"}
          </p>
        )}

        <h3 style={{ marginTop: 18 }}>2 · Configure</h3>
        <div className="practice-controls">
          <label className="field">
            Worksheet title
            <input value={title} onChange={(e) => setTitle(e.target.value)} style={{ minWidth: 200 }} />
          </label>
          <label className="field">
            Difficulty
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
              <option value="mixed">Mixed</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>
          <label className="field">
            Questions
            <input
              type="number"
              min={1}
              max={30}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(30, Number(e.target.value) || 10)))}
            />
          </label>
          <button className="btn" onClick={generate}>Generate worksheet</button>
        </div>
      </div>

      {questions.length > 0 && (
        <>
          <div className="section" style={{ textAlign: "center" }}>
            <h2 style={{ justifyContent: "center" }}>{title}</h2>
            <p style={{ color: "var(--ink3)", fontSize: "0.85rem" }}>
              {questions.length} questions · Difficulty: {difficulty} ·{" "}
              {showKey ? "WITH ANSWER KEY" : "Question paper (no answers)"}
              {seed !== null && ` · Paper code ${seed.toString(36).toUpperCase()}`}
            </p>
            <div className="no-print" style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn secondary" onClick={() => setShowKey((k) => !k)}>
                {showKey ? "Hide answer key" : "Show answer key"}
              </button>
              <button className="btn" onClick={() => window.print()}>
                🖨️ Export as PDF (print)
              </button>
            </div>
          </div>
          {questions.map((q, i) => (
            <QuestionCard key={`${seed}-${i}`} q={q} index={i} showAnswer={showKey} />
          ))}
        </>
      )}
    </main>
  );
}
