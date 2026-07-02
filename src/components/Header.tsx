import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import { searchConcepts, topicMeta } from "../data";

export default function Header() {
  const { theme, toggleTheme, bridgeMode, toggleBridge } = useApp();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = query.trim() ? searchConcepts(query, bridgeMode).slice(0, 8) : [];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const go = (id: string) => {
    setQuery("");
    setOpen(false);
    navigate(`/concept/${id}`);
  };

  return (
    <header className="header no-print">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="atom">⚛️</span> PhyGine
        </Link>
        <div className="search-wrap" ref={wrapRef}>
          <span className="search-icon">🔎</span>
          <input
            className="search-input"
            type="search"
            placeholder="Search: Ohm's law, lens formula, torque, buoyancy…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results.length > 0) go(results[0].id);
              if (e.key === "Escape") setOpen(false);
            }}
            aria-label="Search formulas and topics"
          />
          {open && results.length > 0 && (
            <div className="search-results">
              {results.map((c) => (
                <div key={c.id} className="search-result" onClick={() => go(c.id)}>
                  <span>{c.icon}</span>
                  <div>
                    <div>
                      {c.name}
                      {c.advancedOnly && <span className="badge bridge-badge" style={{ marginLeft: 6 }}>Bridge</span>}
                    </div>
                    <div className="sub">
                      {topicMeta(c.topic).name} · {c.level}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {open && query.trim() && results.length === 0 && (
            <div className="search-results">
              <div className="search-result">
                <span>🤔</span>
                <div className="sub">No matches — try “speed”, “lens”, “fuse”, “echo”…</div>
              </div>
            </div>
          )}
        </div>
        <div className="header-spacer" />
        <div className="header-controls">
          <button
            className={`toggle-btn ${bridgeMode ? "active" : ""}`}
            onClick={toggleBridge}
            title="Show Class 11-12 bridge content"
          >
            🚀 Bridge {bridgeMode ? "ON" : "OFF"}
          </button>
          <button className="toggle-btn" onClick={toggleTheme} title="Toggle dark mode">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}
