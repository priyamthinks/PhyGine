/** Core data model for the PhyGine concept database. */

export type TopicId =
  | "mechanics"
  | "heat"
  | "light"
  | "sound"
  | "electricity"
  | "bridge";

export type ClassLevel = "ICSE Class 9" | "ICSE Class 10" | "Class 11-12 Bridge";

export interface VariableDef {
  /** Symbol used in formulas, e.g. "v" */
  sym: string;
  /** Human name, e.g. "Speed" */
  name: string;
  /** Display unit, e.g. "m/s" */
  unit: string;
  /** Slider range and default for interactive mode */
  min: number;
  max: number;
  step: number;
  default: number;
  /** Values that are not allowed (e.g. zero for divisors) */
  nonZero?: boolean;
}

export interface SolveDef {
  /** Rearranged formula shown to the student, e.g. "t = (v − u) / a" */
  rearranged: string;
  /**
   * Substitution template. Symbols in braces are replaced with values+units,
   * e.g. "t = ({v} − {u}) / {a}"
   */
  sub: string;
  fn: (vals: Record<string, number>) => number;
  /** Guard: return an error message when inputs are physically invalid */
  guard?: (vals: Record<string, number>) => string | null;
}

export interface QuestionTemplate {
  /** Target variable this question asks for */
  target: string;
  /** Question text template, symbols in braces replaced with value+unit */
  text: string;
  difficulty: "easy" | "medium" | "hard";
  /** Optional overrides for randomised ranges, keyed by symbol */
  ranges?: Record<string, { min: number; max: number; step: number }>;
}

export type VizType =
  | "motion-dt"
  | "motion-vt"
  | "vi-graph"
  | "wave"
  | "heating-curve"
  | "lens-ray"
  | "mirror-ray"
  | "series-circuit"
  | "parallel-circuit"
  | "lever"
  | "buoyancy"
  | "projectile";

export interface Calculator {
  id: string;
  name: string;
  /** Display formula, e.g. "v = u + at" */
  formula: string;
  variables: VariableDef[];
  /** Which variables can be solved for, and how */
  solve: Record<string, SolveDef>;
  /** Templates for the practice-question generator */
  questions?: QuestionTemplate[];
  /** Extra note shown under the calculator (sign conventions etc.) */
  note?: string;
  /** Override the concept-level viz while this calculator is active */
  viz?: VizType;
}

export interface ShortQA {
  q: string;
  a: string;
}

export interface AssertionReason {
  assertion: string;
  reason: string;
  /** correct option: "A" both true R explains A, "B" both true R doesn't explain, "C" A true R false, "D" A false R true */
  answer: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface Concept {
  id: string;
  name: string;
  level: ClassLevel;
  topic: TopicId;
  chapter: string;
  icon: string;
  /** Short ICSE-ready definition */
  definition: string;
  /** All formulas for the formula box (may include ones without calculators) */
  formulas: string[];
  /** Keywords for search */
  keywords: string[];
  calculators?: Calculator[];
  viz?: VizType;
  commonMistakes: string[];
  icseTip: string;
  /** Shown only when Advanced Bridge mode is on */
  bridge?: { title: string; text: string; formula?: string };
  /** Very-short-answer question pool for practice mode */
  shortQuestions?: ShortQA[];
  assertionReason?: AssertionReason[];
  /** True for standalone Class 11-12 bridge concepts (hidden unless bridge mode on) */
  advancedOnly?: boolean;
}

export interface TopicMeta {
  id: TopicId;
  name: string;
  tagline: string;
  icon: string;
  color: string;
}
