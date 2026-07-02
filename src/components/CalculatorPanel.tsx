import { useMemo, useState } from "react";
import { Calculator, Concept } from "../types";
import { defaults, solveFor } from "../lib/solve";
import { fmt } from "../lib/format";
import Viz from "./Viz";

/**
 * The interactive core of a concept page: pick a formula, pick the unknown,
 * drag sliders for the knowns, and watch the answer, steps and diagram update.
 */
export default function CalculatorPanel({ concept }: { concept: Concept }) {
  const calcs = concept.calculators ?? [];
  const [calcIdx, setCalcIdx] = useState(0);
  const calc: Calculator | undefined = calcs[calcIdx];

  const solvable = useMemo(() => (calc ? Object.keys(calc.solve) : []), [calc]);
  const [target, setTarget] = useState<string>(solvable[0] ?? "");
  const [vals, setVals] = useState<Record<string, number>>(() => (calc ? defaults(calc) : {}));

  // reset state when switching calculators
  const switchCalc = (i: number) => {
    setCalcIdx(i);
    const next = calcs[i];
    setVals(defaults(next));
    setTarget(Object.keys(next.solve)[0]);
  };

  if (!calc) {
    return concept.viz ? (
      <div className="section">
        <h3><span className="sec-icon">📊</span> Diagram</h3>
        <Viz type={concept.viz} values={{}} />
      </div>
    ) : null;
  }

  const activeTarget = calc.solve[target] ? target : Object.keys(calc.solve)[0];
  const solution = solveFor(calc, activeTarget, vals);
  // feed the solved value into the viz so diagrams stay consistent
  const vizValues = { ...vals, ...(solution.ok && solution.value !== undefined ? { [activeTarget]: solution.value } : {}) };

  return (
    <>
      <div className="section">
        <h3><span className="sec-icon">🎛️</span> Interactive calculator</h3>
        {calcs.length > 1 && (
          <div className="calc-tabs">
            {calcs.map((c, i) => (
              <button key={c.id} className={`calc-tab ${i === calcIdx ? "active" : ""}`} onClick={() => switchCalc(i)}>
                {c.name}
              </button>
            ))}
          </div>
        )}
        <div className="formula-box">{calc.formula}</div>
        <div className="solve-for">
          Solve for:
          <select value={activeTarget} onChange={(e) => setTarget(e.target.value)} aria-label="Variable to solve for">
            {solvable.map((s) => {
              const v = calc.variables.find((x) => x.sym === s);
              return (
                <option key={s} value={s}>
                  {s} — {v?.name}
                </option>
              );
            })}
          </select>
        </div>
        <div>
          {calc.variables
            .filter((v) => v.sym !== activeTarget)
            .map((v) => (
              <div className="var-row" key={v.sym}>
                <div className="var-label">
                  <span className="sym">{v.sym}</span> · {v.name}
                </div>
                <input
                  type="range"
                  min={v.min}
                  max={v.max}
                  step={v.step}
                  value={vals[v.sym] ?? v.default}
                  onChange={(e) => setVals({ ...vals, [v.sym]: Number(e.target.value) })}
                  aria-label={`${v.name} slider`}
                />
                <div className="var-num">
                  <input
                    type="number"
                    step={v.step}
                    value={vals[v.sym] ?? v.default}
                    onChange={(e) => setVals({ ...vals, [v.sym]: e.target.value === "" ? NaN : Number(e.target.value) })}
                    aria-label={`${v.name} value`}
                  />
                  <span className="unit">{v.unit}</span>
                </div>
              </div>
            ))}
        </div>

        {solution.ok && solution.value !== undefined ? (
          <div className="result-box">
            <span className="rb-label">Result</span>
            {activeTarget} = {fmt(solution.value)} {solution.unit}
          </div>
        ) : (
          <div className="result-box error">⚠ {solution.error}</div>
        )}

        {solution.ok && solution.steps.length > 0 && (
          <div className="steps">
            {solution.steps.map((s, i) => (
              <div className="step" key={i}>
                <div className="step-label">{s.label}</div>
                <div className="step-text">{s.text}</div>
              </div>
            ))}
          </div>
        )}
        {calc.note && <div className="calc-note">💡 {calc.note}</div>}
      </div>

      {(calc.viz ?? concept.viz) && (
        <div className="section">
          <h3><span className="sec-icon">📊</span> Live diagram / graph</h3>
          <Viz type={(calc.viz ?? concept.viz)!} values={vizValues} />
        </div>
      )}
    </>
  );
}
