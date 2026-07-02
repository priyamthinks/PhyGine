import { useState } from "react";
import { Link } from "react-router-dom";
import { CONCEPTS, TOPICS } from "../data";
import { useApp } from "../AppContext";
import { Difficulty, generateQuestions, PracticeQuestion } from "../lib/practice";
import QuestionCard from "../components/QuestionCard";

export default function PracticePage() {
  const { bridgeMode } = useApp();
  const [topic, setTopic] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<Difficulty>("mixed");
  const [count, setCount] = useState(5);
  const [kinds, setKinds] = useState<Array<"numerical" | "short" | "assertion">>([
    "numerical",
    "short",
    "assertion",
  ]);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [genId, setGenId] = useState(0);

  const topics = TOPICS.filter((t) => bridgeMode || t.id !== "bridge");

  const generate = () => {
    const pool = CONCEPTS.filter(
      (c) => (bridgeMode || !c.advancedOnly) && (topic === "all" ? c.topic !== "bridge" || bridgeMode : c.topic === topic)
    );
    setQuestions(
      generateQuestions({
        concepts: pool,
        count,
        difficulty,
        kinds,
        seed: Date.now(),
      })
    );
    setGenId((n) => n + 1);
  };

  const toggleKind = (k: "numerical" | "short" | "assertion") => {
    setKinds((prev) =>
      prev.includes(k) ? (prev.length > 1 ? prev.filter((x) => x !== k) : prev) : [...prev, k]
    );
  };

  return (
    <main className="container">
      <div className="page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / Practice
        </div>
        <h2>📝 Practice mode</h2>
        <p style={{ color: "var(--ink3)" }}>
          ICSE-style questions with Given → Formula → Substitution → Answer solutions and
          common-mistake warnings.
        </p>
      </div>

      <div className="section no-print">
        <div className="practice-controls">
          <label className="field">
            Topic
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="all">All topics</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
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
              max={20}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(20, Number(e.target.value) || 5)))}
            />
          </label>
          <button className="btn" onClick={generate}>Generate</button>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {([
            ["numerical", "Numericals"],
            ["short", "Very short answer"],
            ["assertion", "Assertion–Reason"],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              className={`calc-tab ${kinds.includes(k) ? "active" : ""}`}
              onClick={() => toggleKind(k)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="empty-note">Pick a topic and press Generate to build a question set.</div>
      ) : (
        <>
          {questions.map((q, i) => (
            <QuestionCard key={`${genId}-${i}`} q={q} index={i} />
          ))}
          <div className="no-print" style={{ padding: "8px 0 30px" }}>
            <button className="btn secondary" onClick={() => window.print()}>
              🖨️ Print / save as PDF
            </button>
          </div>
        </>
      )}
    </main>
  );
}
