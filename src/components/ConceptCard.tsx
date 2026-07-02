import { Link } from "react-router-dom";
import { Concept } from "../types";
import { topicMeta } from "../data";

export default function ConceptCard({ concept }: { concept: Concept }) {
  const meta = topicMeta(concept.topic);
  return (
    <Link to={`/concept/${concept.id}`} className="card">
      <div className="topic-accent" style={{ background: meta.color }} />
      <div className="icon">{concept.icon}</div>
      <h3>{concept.name}</h3>
      <div style={{ margin: "4px 0 6px" }}>
        <span className="badge">{concept.level}</span>
        {concept.calculators && concept.calculators.length > 0 && (
          <span className="badge calc-badge">Interactive</span>
        )}
        {concept.advancedOnly && <span className="badge bridge-badge">Bridge</span>}
      </div>
      <div className="desc">{concept.chapter}</div>
    </Link>
  );
}
