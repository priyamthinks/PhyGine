import { Link } from "react-router-dom";
import { TOPICS, CONCEPTS } from "../data";
import { useApp } from "../AppContext";

const QUICK_MODES = [
  { icon: "📖", name: "Learn", sub: "Definitions & formulas", to: "/topic/mechanics" },
  { icon: "🧪", name: "Simulate", sub: "Diagrams & graphs", to: "/concept/ohms-law" },
  { icon: "🧮", name: "Calculate", sub: "Any variable, any formula", to: "/concept/speed-distance-time" },
  { icon: "📝", name: "Practice", sub: "ICSE-style questions", to: "/practice" },
];

export default function Home() {
  const { bridgeMode } = useApp();

  const counts = (id: string) =>
    CONCEPTS.filter((c) => c.topic === id && (bridgeMode || !c.advancedOnly)).length;

  return (
    <main>
      <div className="hero">
        <h1>PhyGine</h1>
        <div className="subtitle">Interactive Physics Engine for ICSE 9–10</div>
        <div className="tagline">
          A virtual physics lab + formula engine. Change values, drag sliders, and watch the
          formulas, graphs and step-by-step solutions respond instantly.
        </div>
      </div>

      <div className="quick-modes no-print">
        {QUICK_MODES.map((m) => (
          <Link key={m.name} to={m.to} className="quick-mode">
            <span className="qm-icon">{m.icon}</span>
            {m.name}
            <span className="qm-sub">{m.sub}</span>
          </Link>
        ))}
      </div>

      <div className="container">
        <div className="grid topics">
          {TOPICS.map((t) => {
            const hidden = t.id === "bridge" && !bridgeMode;
            return (
              <Link key={t.id} to={`/topic/${t.id}`} className="card">
                <div className="topic-accent" style={{ background: t.color }} />
                <div className="icon">{t.icon}</div>
                <h3>{t.name}</h3>
                <div className="desc">{t.tagline}</div>
                <div style={{ marginTop: 8 }}>
                  <span className="badge">{counts(t.id)} concepts</span>
                  {t.id === "bridge" && (
                    <span className="badge bridge-badge">
                      {hidden ? "Enable Bridge toggle" : "Advanced"}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="section" style={{ textAlign: "center" }}>
          <h3 style={{ justifyContent: "center" }}>👩‍🏫 Teacher mode</h3>
          <p style={{ color: "var(--ink3)", fontSize: "0.9rem" }}>
            Generate a printable worksheet with an answer key — choose topics, difficulty and
            question count, then export as PDF via print.
          </p>
          <Link to="/teacher" className="btn" style={{ display: "inline-block", marginTop: 8 }}>
            Open worksheet generator
          </Link>
        </div>
      </div>

      <div className="footer">
        PhyGine · Built for ICSE Class 9–10 physics · Toggle 🚀 Bridge mode for Class 11–12 previews
      </div>
    </main>
  );
}
