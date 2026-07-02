import { Calculator, VariableDef } from "../types";
import { fillTemplate, fmt, fmtUnit } from "./format";

export interface SolutionStep {
  label: string;
  text: string;
}

export interface Solution {
  ok: boolean;
  error?: string;
  value?: number;
  unit?: string;
  steps: SolutionStep[];
}

/**
 * Solve a calculator for `target` given values for every other variable.
 * Produces the deterministic Given → Formula → Substitution → Answer steps
 * that ICSE examiners expect.
 */
export function solveFor(
  calc: Calculator,
  target: string,
  vals: Record<string, number>
): Solution {
  const def = calc.solve[target];
  const targetVar = calc.variables.find((v) => v.sym === target);
  if (!def || !targetVar) {
    return { ok: false, error: "This variable cannot be solved for.", steps: [] };
  }

  const units: Record<string, string> = {};
  for (const v of calc.variables) units[v.sym] = v.unit;

  const givens = calc.variables.filter((v) => v.sym !== target);
  for (const g of givens) {
    const val = vals[g.sym];
    if (val === undefined || !isFinite(val)) {
      return { ok: false, error: `Enter a value for ${g.name} (${g.sym}).`, steps: [] };
    }
    if (g.nonZero && val === 0) {
      return { ok: false, error: `${g.name} (${g.sym}) cannot be zero here.`, steps: [] };
    }
  }

  if (def.guard) {
    const err = def.guard(vals);
    if (err) return { ok: false, error: err, steps: [] };
  }

  const value = def.fn(vals);
  if (!isFinite(value)) {
    return { ok: false, error: "The result is not defined for these values.", steps: [] };
  }

  const steps: SolutionStep[] = [
    {
      label: "Given",
      text: givens.map((g) => `${g.sym} = ${fmtUnit(vals[g.sym], g.unit)}`).join(",  "),
    },
    { label: "Formula", text: calc.formula },
    { label: "Rearranged", text: def.rearranged },
    { label: "Substitution", text: fillTemplate(def.sub, vals, units) },
    {
      label: "Answer",
      text: `${target} = ${fmt(value)} ${targetVar.unit}`.trim(),
    },
  ];
  // Skip the Rearranged step when it is identical to the base formula
  if (def.rearranged === calc.formula) steps.splice(2, 1);

  return { ok: true, value, unit: targetVar.unit, steps };
}

/** Default values for a calculator's variables. */
export function defaults(calc: Calculator): Record<string, number> {
  const out: Record<string, number> = {};
  for (const v of calc.variables) out[v.sym] = v.default;
  return out;
}

export function varDef(calc: Calculator, sym: string): VariableDef | undefined {
  return calc.variables.find((v) => v.sym === sym);
}
