import { Calculator, Concept, QuestionTemplate } from "../types";
import { fillTemplate, fmt } from "./format";
import { solveFor, SolutionStep } from "./solve";

export type Difficulty = "easy" | "medium" | "hard" | "mixed";

export interface PracticeQuestion {
  kind: "numerical" | "short" | "assertion";
  conceptId: string;
  conceptName: string;
  text: string;
  /** For assertion-reason questions, the four options are standard */
  options?: string[];
  answer: string;
  steps?: SolutionStep[];
  mistakeWarning?: string;
}

/** Mulberry32 — small deterministic PRNG so worksheets are reproducible. */
export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function randStepped(rng: () => number, min: number, max: number, step: number): number {
  const n = Math.floor((max - min) / step);
  const v = min + Math.floor(rng() * (n + 1)) * step;
  // avoid floating point dust like 0.30000000000000004
  return Math.round(v * 1e6) / 1e6;
}

const AR_OPTIONS = [
  "A. Both Assertion and Reason are true, and Reason is the correct explanation of Assertion.",
  "B. Both Assertion and Reason are true, but Reason is not the correct explanation.",
  "C. Assertion is true but Reason is false.",
  "D. Assertion is false but Reason is true.",
];

function generateNumerical(
  rng: () => number,
  concept: Concept,
  calc: Calculator,
  tpl: QuestionTemplate
): PracticeQuestion | null {
  const units: Record<string, string> = {};
  for (const v of calc.variables) units[v.sym] = v.unit;

  // Try a few times in case a guard rejects the random values
  for (let attempt = 0; attempt < 12; attempt++) {
    const vals: Record<string, number> = {};
    for (const v of calc.variables) {
      if (v.sym === tpl.target) continue;
      const r = tpl.ranges?.[v.sym];
      let val = r
        ? randStepped(rng, r.min, r.max, r.step)
        : randStepped(rng, v.min, v.max, v.step);
      if (v.nonZero && val === 0) val = v.step || 1;
      vals[v.sym] = val;
    }
    const sol = solveFor(calc, tpl.target, vals);
    if (!sol.ok || sol.value === undefined) continue;

    const targetVar = calc.variables.find((v) => v.sym === tpl.target)!;
    return {
      kind: "numerical",
      conceptId: concept.id,
      conceptName: concept.name,
      text: fillTemplate(tpl.text, vals, units),
      answer: `${tpl.target} = ${fmt(sol.value)} ${targetVar.unit}`.trim(),
      steps: sol.steps,
      mistakeWarning:
        concept.commonMistakes.length > 0 ? pick(rng, concept.commonMistakes) : undefined,
    };
  }
  return null;
}

export interface GenerateOptions {
  concepts: Concept[];
  count: number;
  difficulty: Difficulty;
  seed?: number;
  /** Which question kinds to include */
  kinds?: Array<"numerical" | "short" | "assertion">;
}

export function generateQuestions(opts: GenerateOptions): PracticeQuestion[] {
  const seed = opts.seed ?? Math.floor(Math.random() * 2 ** 31);
  const rng = makeRng(seed);
  const kinds = opts.kinds ?? ["numerical", "short", "assertion"];
  const out: PracticeQuestion[] = [];

  // Build the pool of generators available across selected concepts
  type Gen = () => PracticeQuestion | null;
  const pool: Gen[] = [];

  for (const c of opts.concepts) {
    for (const calc of c.calculators ?? []) {
      for (const tpl of calc.questions ?? []) {
        if (
          opts.difficulty !== "mixed" &&
          tpl.difficulty !== opts.difficulty
        )
          continue;
        if (kinds.includes("numerical"))
          pool.push(() => generateNumerical(rng, c, calc, tpl));
      }
    }
    if (kinds.includes("short")) {
      for (const sq of c.shortQuestions ?? []) {
        pool.push(() => ({
          kind: "short",
          conceptId: c.id,
          conceptName: c.name,
          text: sq.q,
          answer: sq.a,
        }));
      }
    }
    if (kinds.includes("assertion")) {
      for (const ar of c.assertionReason ?? []) {
        pool.push(() => ({
          kind: "assertion",
          conceptId: c.id,
          conceptName: c.name,
          text: `Assertion: ${ar.assertion}\nReason: ${ar.reason}`,
          options: AR_OPTIONS,
          answer: `${ar.answer} — ${ar.explanation}`,
        }));
      }
    }
  }

  if (pool.length === 0) return out;

  // Shuffle pool deterministically, then walk it (repeating if needed)
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  let i = 0;
  let safety = 0;
  while (out.length < opts.count && safety < opts.count * 20) {
    safety++;
    const q = shuffled[i % shuffled.length]();
    i++;
    if (!q) continue;
    // avoid exact duplicate question text
    if (out.some((existing) => existing.text === q.text)) continue;
    out.push(q);
  }
  return out;
}
