import { ReactNode } from "react";
import { VizType } from "../types";
import { fmt } from "../lib/format";

/**
 * All diagrams/graphs are hand-rolled SVG driven by the live calculator
 * values, so dragging a slider updates the picture instantly.
 */
interface VizProps {
  type: VizType;
  values: Record<string, number>;
}

const W = 560;
const H = 300;
const M = { top: 24, right: 24, bottom: 46, left: 58 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

const ink = "var(--ink2)";
const inkMuted = "var(--ink3)";
const grid = "var(--chart-grid)";
const line = "var(--chart-line)";

function niceMax(v: number): number {
  if (v <= 0) return 1;
  const exp = Math.floor(Math.log10(v));
  const f = v / Math.pow(10, exp);
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nf * Math.pow(10, exp);
}

function ticks(max: number, n = 5): number[] {
  const out: number[] = [];
  for (let i = 0; i <= n; i++) out.push((max / n) * i);
  return out;
}

/** Cartesian plot frame with labelled axes; children draw in plot coordinates. */
function Frame({
  xMax,
  yMax,
  yMin = 0,
  xLabel,
  yLabel,
  children,
  caption,
}: {
  xMax: number;
  yMax: number;
  yMin?: number;
  xLabel: string;
  yLabel: string;
  children: (sx: (x: number) => number, sy: (y: number) => number) => ReactNode;
  caption?: string;
}) {
  const sx = (x: number) => M.left + (x / xMax) * PW;
  const sy = (y: number) => M.top + PH - ((y - yMin) / (yMax - yMin)) * PH;
  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${yLabel} against ${xLabel}`}>
        {ticks(xMax).map((t, i) => (
          <line key={`gx${i}`} x1={sx(t)} y1={M.top} x2={sx(t)} y2={M.top + PH} stroke={grid} strokeWidth={1} />
        ))}
        {ticks(yMax - yMin).map((t, i) => (
          <line key={`gy${i}`} x1={M.left} y1={sy(t + yMin)} x2={M.left + PW} y2={sy(t + yMin)} stroke={grid} strokeWidth={1} />
        ))}
        {/* axes */}
        <line x1={M.left} y1={M.top + PH} x2={M.left + PW} y2={M.top + PH} stroke={ink} strokeWidth={1.5} />
        <line x1={M.left} y1={M.top} x2={M.left} y2={M.top + PH} stroke={ink} strokeWidth={1.5} />
        {ticks(xMax).map((t, i) => (
          <text key={`tx${i}`} x={sx(t)} y={M.top + PH + 16} textAnchor="middle" fontSize={10} fill={inkMuted}>
            {fmt(t, 1)}
          </text>
        ))}
        {ticks(yMax - yMin).map((t, i) => (
          <text key={`ty${i}`} x={M.left - 8} y={sy(t + yMin) + 3} textAnchor="end" fontSize={10} fill={inkMuted}>
            {fmt(t + yMin, 1)}
          </text>
        ))}
        <text x={M.left + PW / 2} y={H - 8} textAnchor="middle" fontSize={12} fill={ink} fontWeight={600}>
          {xLabel}
        </text>
        <text x={14} y={M.top + PH / 2} textAnchor="middle" fontSize={12} fill={ink} fontWeight={600} transform={`rotate(-90 14 ${M.top + PH / 2})`}>
          {yLabel}
        </text>
        {children(sx, sy)}
      </svg>
      {caption && <div className="viz-caption">{caption}</div>}
    </div>
  );
}

function MotionDT({ values }: { values: Record<string, number> }) {
  const v = Math.abs(values.v ?? 10);
  const t = Math.max(values.t ?? 20, 1);
  const d = v * t;
  const xMax = niceMax(t);
  const yMax = niceMax(Math.max(d, 1));
  return (
    <Frame xMax={xMax} yMax={yMax} xLabel="Time t (s)" yLabel="Distance d (m)" caption={`Uniform speed: straight line with slope = speed = ${fmt(v)} m/s`}>
      {(sx, sy) => (
        <>
          <line x1={sx(0)} y1={sy(0)} x2={sx(t)} y2={sy(d)} stroke={line} strokeWidth={2} strokeLinecap="round" />
          <circle cx={sx(t)} cy={sy(d)} r={5} fill={line} stroke="var(--surface)" strokeWidth={2} />
          <text x={sx(t) - 8} y={sy(d) - 8} textAnchor="end" fontSize={11} fill={ink}>
            ({fmt(t)} s, {fmt(d)} m)
          </text>
        </>
      )}
    </Frame>
  );
}

function MotionVT({ values }: { values: Record<string, number> }) {
  const u = values.u ?? 0;
  const a = values.a ?? 2;
  const t = Math.max(values.t ?? 10, 1);
  const vEnd = u + a * t;
  const lo = Math.min(0, u, vEnd);
  const hi = Math.max(u, vEnd, 1);
  const yMax = niceMax(hi);
  const yMin = lo < 0 ? -niceMax(-lo) : 0;
  const xMax = niceMax(t);
  const area = ((u + vEnd) / 2) * t;
  return (
    <Frame xMax={xMax} yMax={yMax} yMin={yMin} xLabel="Time t (s)" yLabel="Velocity v (m/s)" caption={`Slope = acceleration = ${fmt(a)} m/s² · shaded area = displacement ≈ ${fmt(area)} m`}>
      {(sx, sy) => (
        <>
          <polygon points={`${sx(0)},${sy(0)} ${sx(0)},${sy(u)} ${sx(t)},${sy(vEnd)} ${sx(t)},${sy(0)}`} fill={line} opacity={0.14} />
          <line x1={sx(0)} y1={sy(u)} x2={sx(t)} y2={sy(vEnd)} stroke={line} strokeWidth={2} strokeLinecap="round" />
          <circle cx={sx(0)} cy={sy(u)} r={5} fill={line} stroke="var(--surface)" strokeWidth={2} />
          <circle cx={sx(t)} cy={sy(vEnd)} r={5} fill={line} stroke="var(--surface)" strokeWidth={2} />
          <text x={sx(0) + 8} y={sy(u) - 8} fontSize={11} fill={ink}>u = {fmt(u)}</text>
          <text x={sx(t) - 8} y={sy(vEnd) - 8} textAnchor="end" fontSize={11} fill={ink}>v = {fmt(vEnd)}</text>
        </>
      )}
    </Frame>
  );
}

function VIGraph({ values }: { values: Record<string, number> }) {
  const R = Math.max(values.R ?? 6, 0.001);
  const I = Math.max(values.I ?? 2, 0.01);
  const xMax = niceMax(I * 1.4);
  const yMax = niceMax(xMax * R);
  return (
    <Frame xMax={xMax} yMax={yMax} xLabel="Current I (A)" yLabel="Potential difference V (V)" caption={`Ohmic conductor: straight line through the origin · slope = R = ${fmt(R)} Ω`}>
      {(sx, sy) => (
        <>
          <line x1={sx(0)} y1={sy(0)} x2={sx(xMax)} y2={sy(xMax * R)} stroke={line} strokeWidth={2} strokeLinecap="round" />
          <line x1={sx(I)} y1={sy(0)} x2={sx(I)} y2={sy(I * R)} stroke={inkMuted} strokeWidth={1} strokeDasharray="4 4" />
          <line x1={sx(0)} y1={sy(I * R)} x2={sx(I)} y2={sy(I * R)} stroke={inkMuted} strokeWidth={1} strokeDasharray="4 4" />
          <circle cx={sx(I)} cy={sy(I * R)} r={5} fill={line} stroke="var(--surface)" strokeWidth={2} />
          <text x={sx(I) + 8} y={sy(I * R) - 8} fontSize={11} fill={ink}>
            ({fmt(I)} A, {fmt(I * R)} V)
          </text>
        </>
      )}
    </Frame>
  );
}

function Wave({ values }: { values: Record<string, number> }) {
  // wavelength: direct (l), from v/f, or from period
  const f = values.f ?? (values.T ? 1 / values.T : 2);
  const lambda = values.l ?? (values.v !== undefined && f ? values.v / f : 1);
  const cycles = 3;
  const amp = PH * 0.36;
  const midY = M.top + PH / 2;
  const pts: string[] = [];
  for (let i = 0; i <= 240; i++) {
    const x = M.left + (i / 240) * PW;
    const y = midY - amp * Math.sin((i / 240) * cycles * 2 * Math.PI);
    pts.push(`${x},${y}`);
  }
  const oneWaveEnd = M.left + PW / cycles;
  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wave showing amplitude and wavelength">
        <line x1={M.left} y1={midY} x2={M.left + PW} y2={midY} stroke={grid} strokeWidth={1.5} />
        <polyline points={pts.join(" ")} fill="none" stroke={line} strokeWidth={2} strokeLinecap="round" />
        {/* amplitude marker at first crest */}
        <line x1={M.left + PW / (cycles * 4)} y1={midY} x2={M.left + PW / (cycles * 4)} y2={midY - amp} stroke={ink} strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={M.left + PW / (cycles * 4) + 6} y={midY - amp / 2} fontSize={11} fill={ink}>amplitude a</text>
        {/* wavelength marker */}
        <line x1={M.left} y1={midY + amp + 16} x2={oneWaveEnd} y2={midY + amp + 16} stroke={ink} strokeWidth={1.5} />
        <line x1={M.left} y1={midY + amp + 10} x2={M.left} y2={midY + amp + 22} stroke={ink} strokeWidth={1.5} />
        <line x1={oneWaveEnd} y1={midY + amp + 10} x2={oneWaveEnd} y2={midY + amp + 22} stroke={ink} strokeWidth={1.5} />
        <text x={(M.left + oneWaveEnd) / 2} y={midY + amp + 34} textAnchor="middle" fontSize={11} fill={ink}>
          wavelength λ = {fmt(lambda)} m
        </text>
        <text x={M.left + PW} y={M.top + 4} textAnchor="end" fontSize={11} fill={inkMuted}>
          f = {fmt(f)} Hz · T = {fmt(1 / f)} s
        </text>
      </svg>
      <div className="viz-caption">One full wave = one wavelength. Higher frequency → more waves per second.</div>
    </div>
  );
}

function HeatingCurve({ values }: { values: Record<string, number> }) {
  // Ice → water → steam curve; plateau lengths hint at latent heats
  const xMax = 100;
  const yMax = 120;
  const yMin = -20;
  const segs = [
    { x0: 0, y0: -20, x1: 10, y1: 0 },
    { x0: 10, y0: 0, x1: 32, y1: 0 },
    { x0: 32, y0: 0, x1: 55, y1: 100 },
    { x0: 55, y0: 100, x1: 92, y1: 100 },
    { x0: 92, y0: 100, x1: 100, y1: 115 },
  ];
  return (
    <Frame xMax={xMax} yMax={yMax} yMin={yMin} xLabel="Heat supplied (arbitrary units)" yLabel="Temperature (°C)" caption="Flat parts = change of state (latent heat, Q = mL). Sloped parts = temperature rise (Q = mcΔT).">
      {(sx, sy) => (
        <>
          {segs.map((s, i) => (
            <line key={i} x1={sx(s.x0)} y1={sy(s.y0)} x2={sx(s.x1)} y2={sy(s.y1)} stroke={line} strokeWidth={2} strokeLinecap="round" />
          ))}
          <text x={sx(21)} y={sy(0) - 8} textAnchor="middle" fontSize={10} fill={ink}>melting (0 °C)</text>
          <text x={sx(73)} y={sy(100) - 8} textAnchor="middle" fontSize={10} fill={ink}>boiling (100 °C)</text>
          <text x={sx(4)} y={sy(-12)} fontSize={10} fill={inkMuted}>ice</text>
          <text x={sx(42)} y={sy(55)} fontSize={10} fill={inkMuted}>water</text>
          <text x={sx(95)} y={sy(112)} textAnchor="end" fontSize={10} fill={inkMuted}>steam</text>
        </>
      )}
    </Frame>
  );
}

/** Shared ray diagram scaffolding for lens & mirror (Cartesian: u negative). */
function RayDiagram({ values, kind }: { values: Record<string, number>; kind: "lens" | "mirror" }) {
  const f = values.f ?? (kind === "lens" ? 10 : -10);
  const u = values.u ?? -30;
  // image distance by the relevant formula
  const v =
    kind === "lens"
      ? Math.abs(u + f) < 1e-9
        ? NaN
        : (u * f) / (u + f)
      : Math.abs(u - f) < 1e-9
        ? NaN
        : (u * f) / (u - f);
  const m = isNaN(v) ? NaN : kind === "lens" ? v / u : -v / u;

  const axisY = H / 2 + 10;
  const cx = W / 2; // optical centre / pole
  const span = Math.max(Math.abs(u), Math.abs(isNaN(v) ? 0 : v), Math.abs(f) * 2.2) * 1.15;
  const scale = (W / 2 - 40) / span;
  const X = (d: number) => cx + d * scale; // Cartesian: negative = left
  const hObj = 52;
  // image height, measured upward as positive (m < 0 → inverted image below axis)
  const hImg = isNaN(m) ? 0 : m * hObj;

  const objX = X(u);
  const imgX = isNaN(v) ? null : X(v);
  const virtual = !isNaN(v) && (kind === "lens" ? v < 0 : v > 0);
  const imgTopY = imgX === null ? axisY : axisY - hImg;

  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${kind} ray diagram`}>
        {/* principal axis */}
        <line x1={16} y1={axisY} x2={W - 16} y2={axisY} stroke={ink} strokeWidth={1.2} />
        {/* element */}
        {kind === "lens" ? (
          <g>
            <line x1={cx} y1={axisY - 92} x2={cx} y2={axisY + 92} stroke={line} strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M ${cx - 9} ${axisY - 92} L ${cx} ${axisY - 102} L ${cx + 9} ${axisY - 92}`} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${cx - 9} ${axisY + 92} L ${cx} ${axisY + 102} L ${cx + 9} ${axisY + 92}`} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : (
          <path d={`M ${cx} ${axisY - 95} Q ${cx + (f < 0 ? -26 : 26)} ${axisY} ${cx} ${axisY + 95}`} fill="none" stroke={line} strokeWidth={3} strokeLinecap="round" />
        )}
        {/* foci */}
        <circle cx={X(f)} cy={axisY} r={3.5} fill={ink} />
        <text x={X(f)} y={axisY + 18} textAnchor="middle" fontSize={11} fill={ink}>F</text>
        <circle cx={X(-f)} cy={axisY} r={3.5} fill={inkMuted} />
        <text x={X(-f)} y={axisY + 18} textAnchor="middle" fontSize={11} fill={inkMuted}>F′</text>
        {/* object */}
        <line x1={objX} y1={axisY} x2={objX} y2={axisY - hObj} stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
        <path d={`M ${objX - 5} ${axisY - hObj + 9} L ${objX} ${axisY - hObj} L ${objX + 5} ${axisY - hObj + 9}`} fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={objX} y={axisY - hObj - 8} textAnchor="middle" fontSize={11} fill={ink}>object</text>
        {/* rays */}
        {imgX !== null && (
          <g>
            {/* ray 1: parallel to axis, then through/from focus */}
            <line x1={objX} y1={axisY - hObj} x2={cx} y2={axisY - hObj} stroke={line} strokeWidth={1.8} />
            <line x1={cx} y1={axisY - hObj} x2={imgX} y2={imgTopY} stroke={line} strokeWidth={1.8} strokeDasharray={virtual ? "5 4" : undefined} />
            {/* ray 2: through optical centre (lens) or to the pole (mirror) */}
            {kind === "lens" ? (
              <line x1={objX} y1={axisY - hObj} x2={imgX} y2={imgTopY} stroke={line} strokeWidth={1.8} strokeDasharray={virtual ? "5 4" : undefined} />
            ) : (
              <>
                <line x1={objX} y1={axisY - hObj} x2={cx} y2={axisY} stroke={line} strokeWidth={1.8} />
                <line x1={cx} y1={axisY} x2={imgX} y2={imgTopY} stroke={line} strokeWidth={1.8} strokeDasharray={virtual ? "5 4" : undefined} />
              </>
            )}
            {/* image arrow */}
            <line x1={imgX} y1={axisY} x2={imgX} y2={imgTopY} stroke={virtual ? inkMuted : ink} strokeWidth={2.5} strokeDasharray={virtual ? "5 4" : undefined} strokeLinecap="round" />
            <text x={imgX} y={imgTopY + (hImg >= 0 ? -8 : 16)} textAnchor="middle" fontSize={11} fill={virtual ? inkMuted : ink}>
              image ({virtual ? "virtual" : "real"})
            </text>
          </g>
        )}
        <text x={W - 20} y={26} textAnchor="end" fontSize={11} fill={inkMuted}>
          {isNaN(v) ? "object at focus → image at infinity" : `v = ${fmt(v, 1)} cm · m = ${fmt(m, 2)}`}
        </text>
      </svg>
      <div className="viz-caption">
        Cartesian convention: distances to the left of the {kind === "lens" ? "lens" : "mirror"} are negative.
        {kind === "mirror" ? " Concave mirror shown for f < 0, convex for f > 0." : " Convex lens for f > 0, concave for f < 0."}
      </div>
    </div>
  );
}

function Circuit({ values, parallel }: { values: Record<string, number>; parallel: boolean }) {
  const rs = [values.R1 ?? 10, values.R2 ?? 20, values.R3 ?? 30];
  const shown = rs.filter((r) => r > 0);
  const midY = H / 2;
  const left = 70;
  const right = W - 70;

  const resistor = (x: number, y: number, label: string) => (
    <g key={label + x + y}>
      <rect x={x - 34} y={y - 12} width={68} height={24} rx={4} fill="var(--surface2)" stroke={line} strokeWidth={2} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={ink} fontWeight={600}>{label}</text>
    </g>
  );

  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={parallel ? "parallel circuit" : "series circuit"}>
        {/* battery */}
        <line x1={left - 20} y1={midY - 16} x2={left - 20} y2={midY + 16} stroke={ink} strokeWidth={3} />
        <line x1={left - 34} y1={midY - 8} x2={left - 34} y2={midY + 8} stroke={ink} strokeWidth={1.6} />
        <text x={left - 27} y={midY + 36} textAnchor="middle" fontSize={11} fill={inkMuted}>battery</text>
        {parallel ? (
          <g>
            {/* vertical bus bars with one branch per resistor */}
            <line x1={left - 20} y1={midY - 16} x2={left - 20} y2={70} stroke={ink} strokeWidth={1.6} />
            <line x1={left - 20} y1={70} x2={left + 40} y2={70} stroke={ink} strokeWidth={1.6} />
            <line x1={left + 40} y1={70} x2={left + 40} y2={70 + (shown.length - 1) * 60} stroke={ink} strokeWidth={1.6} />
            <line x1={right - 40} y1={70} x2={right - 40} y2={70 + (shown.length - 1) * 60} stroke={ink} strokeWidth={1.6} />
            {shown.map((r, i) => {
              const y = 70 + i * 60;
              return (
                <g key={i}>
                  <line x1={left + 40} y1={y} x2={(left + right) / 2 - 34} y2={y} stroke={ink} strokeWidth={1.6} />
                  <line x1={(left + right) / 2 + 34} y1={y} x2={right - 40} y2={y} stroke={ink} strokeWidth={1.6} />
                  {resistor((left + right) / 2, y, `R${i + 1} = ${fmt(r)} Ω`)}
                </g>
              );
            })}
            <line x1={right - 40} y1={70} x2={right} y2={70} stroke={ink} strokeWidth={1.6} />
            <line x1={right} y1={70} x2={right} y2={midY} stroke={ink} strokeWidth={1.6} />
            <line x1={right} y1={midY} x2={left - 34} y2={midY} stroke={ink} strokeWidth={1.6} />
          </g>
        ) : (
          <g>
            <line x1={left - 20} y1={midY - 16} x2={left - 20} y2={80} stroke={ink} strokeWidth={1.6} />
            <line x1={left - 20} y1={80} x2={100} y2={80} stroke={ink} strokeWidth={1.6} />
            {shown.map((r, i) => {
              const x = 140 + i * ((W - 260) / Math.max(shown.length - 1, 1));
              return resistor(x, 80, `R${i + 1} = ${fmt(r)} Ω`);
            })}
            {shown.map((r, i) => {
              if (i === shown.length - 1) return null;
              const x1 = 140 + i * ((W - 260) / Math.max(shown.length - 1, 1)) + 34;
              const x2 = 140 + (i + 1) * ((W - 260) / Math.max(shown.length - 1, 1)) - 34;
              return <line key={`w${i}`} x1={x1} y1={80} x2={x2} y2={80} stroke={ink} strokeWidth={1.6} />;
            })}
            <line x1={100} y1={80} x2={140 - 34} y2={80} stroke={ink} strokeWidth={1.6} />
            <line x1={140 + (shown.length - 1) * ((W - 260) / Math.max(shown.length - 1, 1)) + 34} y1={80} x2={right} y2={80} stroke={ink} strokeWidth={1.6} />
            <line x1={right} y1={80} x2={right} y2={midY} stroke={ink} strokeWidth={1.6} />
            <line x1={right} y1={midY} x2={left - 34} y2={midY} stroke={ink} strokeWidth={1.6} />
          </g>
        )}
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fill={inkMuted}>
          {parallel
            ? "Parallel: same V across each branch; currents add."
            : "Series: same current through every resistor; voltages add."}
        </text>
      </svg>
    </div>
  );
}

function Lever({ values }: { values: Record<string, number> }) {
  // works for lever calc (L, Ld, E, Ed) and moment calc (F, d)
  const load = values.L ?? values.F ?? 300;
  const loadArm = values.Ld ?? values.d ?? 0.5;
  const effortArm = values.Ed ?? 1.5;
  // when the calculator has no effort input (moment concept), show the balancing effort
  const effort = values.E ?? (load * loadArm) / effortArm;
  const total = loadArm + effortArm;
  const beamL = W - 140;
  const fulcrumX = 70 + (loadArm / total) * beamL;
  const beamY = H / 2 - 10;
  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="lever diagram">
        {/* beam */}
        <line x1={70} y1={beamY} x2={70 + beamL} y2={beamY} stroke={line} strokeWidth={5} strokeLinecap="round" />
        {/* fulcrum */}
        <path d={`M ${fulcrumX} ${beamY + 3} L ${fulcrumX - 20} ${beamY + 46} L ${fulcrumX + 20} ${beamY + 46} Z`} fill="var(--surface2)" stroke={ink} strokeWidth={2} />
        <text x={fulcrumX} y={beamY + 62} textAnchor="middle" fontSize={11} fill={ink}>fulcrum</text>
        {/* load arrow (down) at left end */}
        <line x1={70} y1={beamY - 6} x2={70} y2={beamY - 62} stroke={ink} strokeWidth={2.5} />
        <path d={`M 64 ${beamY - 16} L 70 ${beamY - 6} L 76 ${beamY - 16}`} fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={70} y={beamY - 70} textAnchor="middle" fontSize={11} fill={ink}>load {fmt(load)} N</text>
        {/* effort arrow (down) at right end */}
        <line x1={70 + beamL} y1={beamY - 6} x2={70 + beamL} y2={beamY - 62} stroke={line} strokeWidth={2.5} />
        <path d={`M ${64 + beamL} ${beamY - 16} L ${70 + beamL} ${beamY - 6} L ${76 + beamL} ${beamY - 16}`} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={70 + beamL} y={beamY - 70} textAnchor="middle" fontSize={11} fill={ink}>effort {fmt(effort)} N</text>
        {/* arm labels */}
        <line x1={70} y1={beamY + 78} x2={fulcrumX} y2={beamY + 78} stroke={inkMuted} strokeWidth={1.4} />
        <text x={(70 + fulcrumX) / 2} y={beamY + 94} textAnchor="middle" fontSize={10.5} fill={inkMuted}>load arm {fmt(loadArm)} m</text>
        <line x1={fulcrumX} y1={beamY + 78} x2={70 + beamL} y2={beamY + 78} stroke={inkMuted} strokeWidth={1.4} strokeDasharray="4 3" />
        <text x={(fulcrumX + 70 + beamL) / 2} y={beamY + 94} textAnchor="middle" fontSize={10.5} fill={inkMuted}>effort arm {fmt(effortArm)} m</text>
      </svg>
      <div className="viz-caption">Balanced when load × load arm = effort × effort arm (principle of moments).</div>
    </div>
  );
}

function Buoyancy({ values }: { values: Record<string, number> }) {
  const V = values.V ?? 0.01;
  const rho = values.r ?? 1000;
  const g = values.g ?? 9.8;
  const U = V * rho * g;
  const bx = W / 2;
  const waterTop = 90;
  return (
    <div className="viz-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="buoyancy diagram">
        {/* beaker */}
        <path d={`M ${bx - 130} 60 L ${bx - 130} ${H - 30} L ${bx + 130} ${H - 30} L ${bx + 130} 60`} fill="none" stroke={ink} strokeWidth={2} />
        <rect x={bx - 128} y={waterTop} width={256} height={H - 30 - waterTop - 2} fill={line} opacity={0.15} />
        <line x1={bx - 128} y1={waterTop} x2={bx + 128} y2={waterTop} stroke={line} strokeWidth={1.6} />
        <text x={bx + 122} y={waterTop - 8} textAnchor="end" fontSize={10.5} fill={inkMuted}>fluid ρ = {fmt(rho)} kg/m³</text>
        {/* block */}
        <rect x={bx - 40} y={waterTop + 34} width={80} height={64} rx={6} fill="var(--surface2)" stroke={ink} strokeWidth={2} />
        <text x={bx} y={waterTop + 70} textAnchor="middle" fontSize={10.5} fill={ink}>V = {fmt(V)} m³</text>
        {/* upthrust arrow */}
        <line x1={bx - 60} y1={waterTop + 98} x2={bx - 60} y2={waterTop + 20} stroke={line} strokeWidth={2.5} />
        <path d={`M ${bx - 66} ${waterTop + 30} L ${bx - 60} ${waterTop + 20} L ${bx - 54} ${waterTop + 30}`} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={bx - 70} y={waterTop + 14} textAnchor="middle" fontSize={11} fill={ink}>U = {fmt(U)} N</text>
        {/* weight arrow */}
        <line x1={bx + 60} y1={waterTop + 34} x2={bx + 60} y2={waterTop + 112} stroke={ink} strokeWidth={2.5} />
        <path d={`M ${bx + 54} ${waterTop + 102} L ${bx + 60} ${waterTop + 112} L ${bx + 66} ${waterTop + 102}`} fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <text x={bx + 62} y={waterTop + 128} textAnchor="middle" fontSize={11} fill={ink}>weight W</text>
      </svg>
      <div className="viz-caption">Upthrust = weight of fluid displaced (Archimedes). Floats if U ≥ W, sinks if U &lt; W.</div>
    </div>
  );
}

function Projectile({ values }: { values: Record<string, number> }) {
  const u = values.u ?? 20;
  const th = ((values.th ?? 45) * Math.PI) / 180;
  const g = values.g ?? 10;
  const R = (u * u * Math.sin(2 * th)) / g;
  const Hmax = (u * u * Math.sin(th) ** 2) / (2 * g);
  const xMax = niceMax(Math.max(R, 1));
  const yMax = niceMax(Math.max(Hmax * 1.3, 1));
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 100; i++) {
    const x = (R * i) / 100;
    const y = x * Math.tan(th) - (g * x * x) / (2 * u * u * Math.cos(th) ** 2);
    pts.push([x, Math.max(y, 0)]);
  }
  return (
    <Frame xMax={xMax} yMax={yMax} xLabel="Horizontal distance (m)" yLabel="Height (m)" caption={`Range R = ${fmt(R)} m · Max height H = ${fmt(Hmax)} m`}>
      {(sx, sy) => (
        <>
          <polyline points={pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} fill="none" stroke={line} strokeWidth={2} strokeLinecap="round" />
          <circle cx={sx(R / 2)} cy={sy(Hmax)} r={5} fill={line} stroke="var(--surface)" strokeWidth={2} />
          <text x={sx(R / 2)} y={sy(Hmax) - 10} textAnchor="middle" fontSize={11} fill={ink}>highest point</text>
        </>
      )}
    </Frame>
  );
}

export default function Viz({ type, values }: VizProps) {
  switch (type) {
    case "motion-dt": return <MotionDT values={values} />;
    case "motion-vt": return <MotionVT values={values} />;
    case "vi-graph": return <VIGraph values={values} />;
    case "wave": return <Wave values={values} />;
    case "heating-curve": return <HeatingCurve values={values} />;
    case "lens-ray": return <RayDiagram values={values} kind="lens" />;
    case "mirror-ray": return <RayDiagram values={values} kind="mirror" />;
    case "series-circuit": return <Circuit values={values} parallel={false} />;
    case "parallel-circuit": return <Circuit values={values} parallel={true} />;
    case "lever": return <Lever values={values} />;
    case "buoyancy": return <Buoyancy values={values} />;
    case "projectile": return <Projectile values={values} />;
    default: return null;
  }
}
