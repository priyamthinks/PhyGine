import { TopicMeta } from "../types";

export const TOPICS: TopicMeta[] = [
  {
    id: "mechanics",
    name: "Mechanics",
    tagline: "Motion, force, energy, machines, pressure & buoyancy",
    icon: "🛞",
    color: "var(--c-mechanics)",
  },
  {
    id: "heat",
    name: "Heat",
    tagline: "Temperature, calorimetry, change of state & heat transfer",
    icon: "🌡️",
    color: "var(--c-heat)",
  },
  {
    id: "light",
    name: "Light",
    tagline: "Reflection, refraction, mirrors, lenses & dispersion",
    icon: "🔍",
    color: "var(--c-light)",
  },
  {
    id: "sound",
    name: "Sound",
    tagline: "Waves, echo, frequency, pitch & resonance",
    icon: "🔊",
    color: "var(--c-sound)",
  },
  {
    id: "electricity",
    name: "Electricity & Magnetism",
    tagline: "Ohm's law, circuits, power, heating effect & magnets",
    icon: "⚡",
    color: "var(--c-electricity)",
  },
  {
    id: "bridge",
    name: "Advanced Bridge",
    tagline: "Class 11–12 preview — not required in full depth for ICSE",
    icon: "🚀",
    color: "var(--c-bridge)",
  },
];

export function topicMeta(id: string): TopicMeta {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
