import { Concept } from "../types";

/**
 * Standalone Class 11-12 bridge concepts. All are advancedOnly: hidden unless
 * the global Advanced Bridge toggle is on, and clearly labelled in the UI.
 */
export const BRIDGE: Concept[] = [
  {
    id: "projectile-motion",
    name: "Projectile Motion",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Kinematics in 2D",
    icon: "🏹",
    advancedOnly: true,
    definition:
      "A projectile moves under gravity alone: uniform velocity horizontally and uniform acceleration g vertically. For launch speed u at angle θ: time of flight T = 2u sinθ/g, maximum height H = u²sin²θ/2g, range R = u²sin2θ/g (maximum at θ = 45°).",
    formulas: ["T = 2u sinθ / g", "H = u² sin²θ / 2g", "R = u² sin2θ / g", "R is maximum at θ = 45°"],
    keywords: ["projectile", "range", "trajectory", "parabola", "angle of projection"],
    viz: "projectile",
    calculators: [
      {
        id: "projectile",
        name: "Range of a projectile (R = u²sin2θ/g)",
        formula: "R = u² sin 2θ / g",
        variables: [
          { sym: "R", name: "Range", unit: "m", min: 0, max: 1000, step: 1, default: 40 },
          { sym: "u", name: "Launch speed", unit: "m/s", min: 1, max: 100, step: 1, default: 20, nonZero: true },
          { sym: "th", name: "Angle of projection (θ)", unit: "°", min: 1, max: 89, step: 1, default: 45, nonZero: true },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 10, nonZero: true },
        ],
        solve: {
          R: {
            rearranged: "R = u² sin 2θ / g",
            sub: "R = ({u})² × sin(2 × {th}) ÷ {g}",
            fn: (x) => (x.u * x.u * Math.sin((2 * x.th * Math.PI) / 180)) / x.g,
          },
        },
        note: "The trajectory is a parabola. Air resistance is neglected.",
        questions: [
          { target: "R", difficulty: "hard", text: "A ball is projected with speed {u} at an angle of {th} to the horizontal. Taking g = {g}, find its horizontal range.", ranges: { u: { min: 10, max: 40, step: 10 }, th: { min: 30, max: 60, step: 15 }, g: { min: 10, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Applying the 1-D equations of motion along the curved path — split motion into x and y components first.",
      "Forgetting that horizontal velocity stays constant (no horizontal force).",
    ],
    icseTip:
      "Beyond ICSE: in ICSE you study straight-line motion only. This shows how the same equations of motion, applied per axis, describe curved paths.",
    bridge: {
      title: "Where this leads",
      text: "Projectile motion is the first real use of vectors in kinematics — the foundation for circular motion, orbits and relative velocity in Class 11.",
    },
    shortQuestions: [
      { q: "At what angle of projection is the range maximum?", a: "45° (for a given speed on level ground)." },
      { q: "What is the shape of a projectile's path?", a: "A parabola." },
    ],
  },
  {
    id: "circular-motion",
    name: "Uniform Circular Motion",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Kinematics / Dynamics",
    icon: "🎡",
    advancedOnly: true,
    definition:
      "A body moving in a circle at constant speed is still accelerating because its direction changes continuously. The centripetal acceleration a = v²/r points towards the centre, and requires a centripetal force F = mv²/r.",
    formulas: ["a = v² / r", "F = m v² / r", "v = 2πr / T", "ω = 2π/T, v = rω"],
    keywords: ["circular motion", "centripetal", "angular velocity", "rotation"],
    calculators: [
      {
        id: "centripetal",
        name: "Centripetal force (F = mv²/r)",
        formula: "F = m v² / r",
        variables: [
          { sym: "F", name: "Centripetal force", unit: "N", min: 0, max: 10000, step: 1, default: 200 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.1, max: 200, step: 0.1, default: 2, nonZero: true },
          { sym: "v", name: "Speed", unit: "m/s", min: 0.5, max: 60, step: 0.5, default: 10, nonZero: true },
          { sym: "r", name: "Radius", unit: "m", min: 0.1, max: 100, step: 0.1, default: 1, nonZero: true },
        ],
        solve: {
          F: { rearranged: "F = m v² / r", sub: "F = {m} × ({v})² ÷ {r}", fn: (x) => (x.m * x.v * x.v) / x.r },
          m: { rearranged: "m = F r / v²", sub: "m = {F} × {r} ÷ ({v})²", fn: (x) => (x.F * x.r) / (x.v * x.v) },
          v: { rearranged: "v = √(F r / m)", sub: "v = √({F} × {r} ÷ {m})", fn: (x) => Math.sqrt((x.F * x.r) / x.m) },
          r: { rearranged: "r = m v² / F", sub: "r = {m} × ({v})² ÷ {F}", fn: (x) => (x.m * x.v * x.v) / x.F, guard: (x) => (x.F === 0 ? "Force cannot be zero." : null) },
        },
        questions: [
          { target: "F", difficulty: "hard", text: "A body of mass {m} moves in a circle of radius {r} at a constant speed of {v}. Find the centripetal force acting on it.", ranges: { m: { min: 1, max: 5, step: 1 }, r: { min: 1, max: 5, step: 1 }, v: { min: 4, max: 12, step: 2 } } },
        ],
      },
    ],
    commonMistakes: [
      "Thinking 'constant speed' means zero acceleration — velocity direction changes, so there IS acceleration.",
      "Calling centrifugal force a real force in an inertial frame — it is a pseudo-force.",
    ],
    icseTip:
      "Beyond ICSE: ICSE mentions uniform circular motion qualitatively; the v²/r formula and its uses (banking of roads, satellites) come in Class 11.",
    bridge: {
      title: "Where this leads",
      text: "Centripetal force explains satellite orbits (gravity provides mv²/r), electron orbits in Bohr's atom, and the banking of roads.",
    },
    shortQuestions: [
      { q: "In uniform circular motion, what provides the acceleration if speed is constant?", a: "The continuous change in the DIRECTION of velocity — centripetal acceleration v²/r towards the centre." },
    ],
  },
  {
    id: "shm",
    name: "Simple Harmonic Motion",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Oscillations",
    icon: "🪀",
    advancedOnly: true,
    definition:
      "SHM is oscillatory motion where the restoring force (and acceleration) is proportional to displacement and directed towards the mean position: a = −ω²x. A simple pendulum of length L has time period T = 2π√(L/g), independent of mass and (small) amplitude.",
    formulas: ["a = −ω² x", "T = 2π√(L/g) (simple pendulum)", "T = 2π√(m/k) (spring)"],
    keywords: ["shm", "oscillation", "pendulum", "time period", "restoring force"],
    calculators: [
      {
        id: "pendulum",
        name: "Simple pendulum (T = 2π√(L/g))",
        formula: "T = 2π√(L/g)",
        variables: [
          { sym: "T", name: "Time period", unit: "s", min: 0.1, max: 10, step: 0.05, default: 2 },
          { sym: "L", name: "Length", unit: "m", min: 0.05, max: 10, step: 0.05, default: 1, nonZero: true },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 9.8, nonZero: true },
        ],
        solve: {
          T: { rearranged: "T = 2π√(L/g)", sub: "T = 2π × √({L} ÷ {g})", fn: (x) => 2 * Math.PI * Math.sqrt(x.L / x.g) },
          L: { rearranged: "L = g T² / 4π²", sub: "L = {g} × ({T})² ÷ 4π²", fn: (x) => (x.g * x.T * x.T) / (4 * Math.PI * Math.PI) },
          g: { rearranged: "g = 4π² L / T²", sub: "g = 4π² × {L} ÷ ({T})²", fn: (x) => (4 * Math.PI * Math.PI * x.L) / (x.T * x.T) },
        },
        note: "This pendulum formula is actually IN the ICSE Class 9 syllabus (Measurements) — SHM theory behind it is Class 11.",
        questions: [
          { target: "T", difficulty: "medium", text: "Calculate the time period of a simple pendulum of length {L}. Take g = {g}.", ranges: { L: { min: 0.25, max: 1, step: 0.25 }, g: { min: 9.8, max: 9.8, step: 0.1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Thinking the period depends on the mass of the bob — it does not.",
      "Using the pendulum formula for large swings — it holds only for small amplitudes.",
    ],
    icseTip:
      "The 'seconds pendulum' (T = 2 s, L ≈ 1 m) appears in ICSE Class 9 — remember T ∝ √L: quadruple the length to double the period.",
    bridge: {
      title: "Where this leads",
      text: "SHM is the model for all small oscillations — springs, sound waves, AC circuits and even atoms in a crystal lattice.",
    },
    shortQuestions: [
      { q: "How does the period of a pendulum change if its length is made 4 times?", a: "It doubles (T ∝ √L)." },
    ],
  },
  {
    id: "electrostatics",
    name: "Electrostatics: Coulomb's Law",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Electric Charges and Fields",
    icon: "🎈",
    advancedOnly: true,
    definition:
      "The force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance: F = kq₁q₂/r², with k = 9 × 10⁹ N·m²/C². Like charges repel, unlike attract.",
    formulas: ["F = k q₁q₂ / r²", "k = 9 × 10⁹ N·m²/C²", "Electric field E = F/q"],
    keywords: ["coulomb", "electrostatics", "charge", "electric force", "inverse square"],
    calculators: [
      {
        id: "coulomb",
        name: "Coulomb's law (F = kq₁q₂/r²)",
        formula: "F = k q₁ q₂ / r²",
        variables: [
          { sym: "F", name: "Force", unit: "N", min: 0, max: 1000, step: 0.1, default: 90 },
          { sym: "q1", name: "Charge q₁", unit: "μC", min: 0.1, max: 100, step: 0.1, default: 10, nonZero: true },
          { sym: "q2", name: "Charge q₂", unit: "μC", min: 0.1, max: 100, step: 0.1, default: 10, nonZero: true },
          { sym: "r", name: "Separation", unit: "m", min: 0.05, max: 10, step: 0.05, default: 0.1, nonZero: true },
        ],
        solve: {
          F: {
            rearranged: "F = k q₁ q₂ / r²  (charges converted from μC to C)",
            sub: "F = 9×10⁹ × {q1}×10⁻⁶ × {q2}×10⁻⁶ ÷ ({r})²",
            fn: (x) => (9e9 * x.q1 * 1e-6 * x.q2 * 1e-6) / (x.r * x.r),
          },
        },
        questions: [
          { target: "F", difficulty: "hard", text: "Two point charges of {q1} and {q2} are placed {r} apart in air. Calculate the electrostatic force between them.", ranges: { q1: { min: 1, max: 10, step: 1 }, q2: { min: 1, max: 10, step: 1 }, r: { min: 0.1, max: 0.5, step: 0.1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Forgetting to convert microcoulombs to coulombs (1 μC = 10⁻⁶ C).",
      "Forgetting to square the distance in the denominator.",
    ],
    icseTip:
      "Beyond ICSE: ICSE covers static electricity qualitatively (charging by friction/induction); the quantitative law is Class 12.",
    bridge: {
      title: "Where this leads",
      text: "Coulomb's law mirrors Newton's gravitation — both inverse-square. It leads to electric fields, potential and capacitors in Class 12.",
    },
    shortQuestions: [
      { q: "How does the electrostatic force change if the distance between two charges is doubled?", a: "It becomes one-fourth (inverse-square law)." },
    ],
  },
  {
    id: "emi-ac",
    name: "EMI, AC & Transformers",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Electromagnetic Induction",
    icon: "🔄",
    advancedOnly: true,
    definition:
      "A changing magnetic flux through a coil induces an EMF (Faraday's law). Alternating current (AC) reverses direction periodically (50 Hz in India). A transformer changes AC voltage using two coils on a common core: Vs/Vp = Ns/Np.",
    formulas: ["ε = −dΦ/dt (Faraday)", "Vs/Vp = Ns/Np (ideal transformer)", "For ideal transformer: VpIp = VsIs"],
    keywords: ["electromagnetic induction", "faraday", "transformer", "ac", "generator", "turns ratio"],
    calculators: [
      {
        id: "transformer",
        name: "Transformer (Vs/Vp = Ns/Np)",
        formula: "Vs / Vp = Ns / Np",
        variables: [
          { sym: "Vs", name: "Secondary voltage", unit: "V", min: 1, max: 10000, step: 1, default: 11 },
          { sym: "Vp", name: "Primary voltage", unit: "V", min: 1, max: 10000, step: 1, default: 220, nonZero: true },
          { sym: "Ns", name: "Secondary turns", unit: "", min: 1, max: 10000, step: 1, default: 50, nonZero: true },
          { sym: "Np", name: "Primary turns", unit: "", min: 1, max: 10000, step: 1, default: 1000, nonZero: true },
        ],
        solve: {
          Vs: { rearranged: "Vs = Vp × Ns / Np", sub: "Vs = {Vp} × {Ns} ÷ {Np}", fn: (x) => (x.Vp * x.Ns) / x.Np },
          Vp: { rearranged: "Vp = Vs × Np / Ns", sub: "Vp = {Vs} × {Np} ÷ {Ns}", fn: (x) => (x.Vs * x.Np) / x.Ns },
          Ns: { rearranged: "Ns = Np × Vs / Vp", sub: "Ns = {Np} × {Vs} ÷ {Vp}", fn: (x) => (x.Np * x.Vs) / x.Vp },
        },
        note: "Ns > Np: step-up; Ns < Np: step-down. Transformers work only on AC.",
        questions: [
          { target: "Vs", difficulty: "medium", text: "A transformer has {Np} turns in the primary and {Ns} in the secondary. If the primary is connected to {Vp} AC, find the secondary voltage.", ranges: { Np: { min: 500, max: 2000, step: 500 }, Ns: { min: 50, max: 200, step: 50 }, Vp: { min: 220, max: 220, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Expecting a transformer to work on DC — steady flux induces no EMF.",
      "Inverting the turns ratio when computing the secondary voltage.",
    ],
    icseTip:
      "Beyond ICSE: ICSE Class 10 introduces EMI qualitatively (magnet + coil experiments); the quantitative treatment is Class 12.",
    bridge: {
      title: "Where this leads",
      text: "EMI powers everything: generators make the grid's AC, transformers step it up for transmission (reducing I²R losses) and down for homes.",
    },
    shortQuestions: [
      { q: "Why do transformers not work with DC?", a: "DC gives a constant flux; without changing flux, no EMF is induced in the secondary." },
    ],
  },
  {
    id: "modern-physics",
    name: "Atoms, Nuclei & Semiconductors",
    level: "Class 11-12 Bridge",
    topic: "bridge",
    chapter: "Modern Physics",
    icon: "⚛️",
    advancedOnly: true,
    definition:
      "Matter is made of atoms: a tiny positive nucleus (protons + neutrons) with electrons around it. Radioactivity (ICSE Class 10) involves α, β, γ emission from unstable nuclei. Semiconductors (Si, Ge) conduct between conductors and insulators; doping creates p-type and n-type materials, and a p-n junction acts as a diode.",
    formulas: [
      "α: helium nucleus (charge +2, mass 4u) — stopped by paper",
      "β: fast electron (charge −1) — stopped by aluminium",
      "γ: EM radiation (no charge) — needs thick lead",
      "E = mc² (mass-energy equivalence)",
    ],
    keywords: ["atom", "nucleus", "radioactivity", "alpha", "beta", "gamma", "semiconductor", "diode"],
    commonMistakes: [
      "Confusing the penetrating powers: γ > β > α, but ionising powers are opposite: α > β > γ.",
      "Thinking β particles come from orbital electrons — they come from the NUCLEUS (n → p + e).",
    ],
    icseTip:
      "Radioactivity IS in ICSE Class 10 (properties and uses of α, β, γ; background radiation; safety). Semiconductors and E = mc² details are Class 12.",
    bridge: {
      title: "Where this leads",
      text: "Class 12 covers Bohr's model, nuclear binding energy, fission/fusion (E = mc²) and semiconductor devices — diodes, LEDs and transistors that run all electronics.",
    },
    shortQuestions: [
      { q: "Arrange α, β, γ in increasing order of penetrating power.", a: "α < β < γ" },
      { q: "Which radiation is deflected towards the negative plate in an electric field?", a: "α particles (they are positively charged)." },
    ],
  },
];
