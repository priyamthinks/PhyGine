import { useParams, Link } from "react-router-dom";
import { conceptsByTopic, topicMeta } from "../data";
import { TopicId } from "../types";
import { useApp } from "../AppContext";
import ConceptCard from "../components/ConceptCard";

export default function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const { bridgeMode } = useApp();
  const meta = topicMeta(topicId ?? "mechanics");
  const concepts = conceptsByTopic(meta.id as TopicId, bridgeMode);

  return (
    <main className="container">
      <div className="page-head">
        <div className="crumbs">
          <Link to="/">Home</Link> / {meta.name}
        </div>
        <h2>
          <span>{meta.icon}</span> {meta.name}
        </h2>
        <p style={{ color: "var(--ink3)" }}>{meta.tagline}</p>
      </div>

      {meta.id === "bridge" && (
        <div className="advanced-banner">
          🚀 <strong>Advanced — not required in full depth for ICSE.</strong> These Class 11–12
          bridge concepts are previews for curious students. Master the ICSE topics first!
        </div>
      )}

      {meta.id === "bridge" && !bridgeMode && (
        <div className="empty-note">
          Advanced Bridge mode is off. Turn on the 🚀 Bridge toggle in the header to view these
          concepts.
        </div>
      )}

      <div className="grid concepts">
        {concepts.map((c) => (
          <ConceptCard key={c.id} concept={c} />
        ))}
      </div>
    </main>
  );
}
