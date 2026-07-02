/** Deterministic, student-friendly number formatting. */

export function fmt(n: number, maxDp = 4): string {
  if (!isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e6 || abs < 1e-4) {
    // scientific notation for extreme values
    const exp = Math.floor(Math.log10(abs));
    const mant = n / Math.pow(10, exp);
    return `${round(mant, 3)} × 10^${exp}`;
  }
  return String(round(n, maxDp));
}

export function round(n: number, dp: number): number {
  const p = Math.pow(10, dp);
  return Math.round((n + Number.EPSILON) * p) / p;
}

/** Format a value together with its unit, e.g. "9.8 m/s²" */
export function fmtUnit(n: number, unit: string): string {
  return unit ? `${fmt(n)} ${unit}` : fmt(n);
}

/** Replace {sym} placeholders in a template with formatted value + unit. */
export function fillTemplate(
  template: string,
  vals: Record<string, number>,
  units: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (_, sym) => {
    const v = vals[sym];
    if (v === undefined) return `{${sym}}`;
    const u = units[sym];
    return u ? `${fmt(v)} ${u}` : fmt(v);
  });
}
