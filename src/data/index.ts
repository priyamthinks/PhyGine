import { Concept, TopicId } from "../types";
import { MECHANICS } from "./mechanics";
import { HEAT } from "./heat";
import { LIGHT } from "./light";
import { SOUND } from "./sound";
import { ELECTRICITY } from "./electricity";
import { BRIDGE } from "./bridge";

export { TOPICS, topicMeta } from "./topics";

export const CONCEPTS: Concept[] = [
  ...MECHANICS,
  ...HEAT,
  ...LIGHT,
  ...SOUND,
  ...ELECTRICITY,
  ...BRIDGE,
];

export function conceptById(id: string): Concept | undefined {
  return CONCEPTS.find((c) => c.id === id);
}

export function conceptsByTopic(topic: TopicId, includeAdvanced: boolean): Concept[] {
  return CONCEPTS.filter(
    (c) => c.topic === topic && (includeAdvanced || !c.advancedOnly)
  );
}

/** Simple ranked substring search across names, keywords, formulas and chapters. */
export function searchConcepts(query: string, includeAdvanced: boolean): Concept[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);

  const scored = CONCEPTS.filter((c) => includeAdvanced || !c.advancedOnly)
    .map((c) => {
      const name = c.name.toLowerCase();
      const hay = [
        name,
        c.chapter.toLowerCase(),
        c.definition.toLowerCase(),
        c.keywords.join(" ").toLowerCase(),
        c.formulas.join(" ").toLowerCase(),
        ...(c.calculators ?? []).map((k) => (k.name + " " + k.formula).toLowerCase()),
      ].join(" | ");

      let score = 0;
      for (const t of terms) {
        if (name === t) score += 10;
        else if (name.includes(t)) score += 5;
        if (hay.includes(t)) score += 2;
      }
      return { c, score };
    })
    .filter((x) => x.score > 0);

  scored.sort((a, b) => b.score - a.score);
  return scored.map((x) => x.c);
}
