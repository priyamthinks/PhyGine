import { Concept } from "../types";

export const MECHANICS: Concept[] = [
  {
    id: "measurements-units",
    name: "Measurements & Units",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Measurements and Experimentation",
    icon: "📏",
    definition:
      "Measurement is the comparison of an unknown quantity with a known standard quantity called a unit. SI units form the internationally accepted system: metre (m) for length, kilogram (kg) for mass, second (s) for time.",
    formulas: [
      "1 m = 100 cm = 1000 mm",
      "1 kg = 1000 g",
      "1 km/h = 5/18 m/s",
      "1 litre = 1000 cm³ = 10⁻³ m³",
    ],
    keywords: ["units", "SI", "measurement", "metre", "kilogram", "second", "conversion"],
    commonMistakes: [
      "Writing units with capital letters incorrectly (e.g. 'Kg' instead of 'kg').",
      "Forgetting to convert km/h to m/s before substituting in formulas.",
      "Mixing cm and m in the same calculation.",
    ],
    icseTip:
      "In numericals, always convert every quantity to SI units first, then substitute. Marks are deducted for missing or wrong units in the final answer.",
    bridge: {
      title: "Dimensional analysis",
      text: "In Class 11 you will use dimensions like [M L T⁻²] for force to check equations and derive relations between physical quantities.",
    },
    shortQuestions: [
      { q: "Name the SI unit of mass.", a: "kilogram (kg)" },
      { q: "Convert 72 km/h into m/s.", a: "72 × 5/18 = 20 m/s" },
      { q: "What is the SI unit of time?", a: "second (s)" },
    ],
  },
  {
    id: "scalars-vectors",
    name: "Scalars & Vectors",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Motion in One Dimension",
    icon: "➡️",
    definition:
      "A scalar quantity has only magnitude (e.g. distance, speed, mass, time). A vector quantity has both magnitude and direction (e.g. displacement, velocity, acceleration, force).",
    formulas: ["Scalar: magnitude only", "Vector: magnitude + direction"],
    keywords: ["scalar", "vector", "displacement", "distance", "direction"],
    commonMistakes: [
      "Calling speed a vector — speed is a scalar; velocity is the vector.",
      "Assuming distance and displacement are always equal — displacement can be shorter (or zero for a round trip).",
    ],
    icseTip:
      "A classic 1-mark question: 'Is pressure a scalar or vector?' Pressure, work and energy are scalars even though force is a vector.",
    bridge: {
      title: "Vectors in 2D",
      text: "In Class 11, vectors are added using the parallelogram/triangle law and resolved into components: Ax = A cos θ, Ay = A sin θ. Resultant R = √(A² + B² + 2AB cos θ).",
      formula: "R = √(A² + B² + 2AB cos θ)",
    },
    shortQuestions: [
      { q: "Give one example each of a scalar and a vector quantity.", a: "Scalar: mass. Vector: force." },
      { q: "A body completes one full circle of radius r. What is its displacement?", a: "Zero (start and end points coincide)." },
    ],
    assertionReason: [
      {
        assertion: "Displacement of a body can be zero even when distance covered is not zero.",
        reason: "Displacement is the shortest straight-line distance between initial and final positions.",
        answer: "A",
        explanation: "Both are true and the reason correctly explains why a round trip gives zero displacement.",
      },
    ],
  },
  {
    id: "speed-distance-time",
    name: "Speed, Distance & Time",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Motion in One Dimension",
    icon: "🏃",
    definition:
      "Speed is the distance travelled per unit time. Velocity is the displacement per unit time in a stated direction. SI unit: m/s.",
    formulas: ["Speed = Distance / Time", "Velocity = Displacement / Time", "1 km/h = 5/18 m/s"],
    keywords: ["speed", "velocity", "distance", "time", "motion", "uniform"],
    viz: "motion-dt",
    calculators: [
      {
        id: "speed",
        name: "Speed calculator",
        formula: "v = d / t",
        variables: [
          { sym: "v", name: "Speed", unit: "m/s", min: 0, max: 60, step: 0.5, default: 10 },
          { sym: "d", name: "Distance", unit: "m", min: 0, max: 1000, step: 5, default: 200 },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 120, step: 1, default: 20, nonZero: true },
        ],
        solve: {
          v: { rearranged: "v = d / t", sub: "v = {d} ÷ {t}", fn: (x) => x.d / x.t },
          d: { rearranged: "d = v × t", sub: "d = {v} × {t}", fn: (x) => x.v * x.t },
          t: { rearranged: "t = d / v", sub: "t = {d} ÷ {v}", fn: (x) => x.d / x.v },
        },
        questions: [
          { target: "v", difficulty: "easy", text: "A cyclist covers a distance of {d} in {t}. Calculate the speed of the cyclist.", ranges: { d: { min: 50, max: 500, step: 50 }, t: { min: 10, max: 50, step: 5 } } },
          { target: "d", difficulty: "easy", text: "A train moves with a uniform speed of {v} for {t}. Find the distance covered.", ranges: { v: { min: 10, max: 40, step: 5 }, t: { min: 20, max: 100, step: 10 } } },
          { target: "t", difficulty: "medium", text: "How much time will a car travelling at {v} take to cover a distance of {d}?", ranges: { v: { min: 10, max: 30, step: 5 }, d: { min: 300, max: 900, step: 100 } } },
        ],
      },
    ],
    commonMistakes: [
      "Not converting km/h to m/s (multiply by 5/18) before substituting.",
      "Using distance in km with time in seconds — units must match.",
      "Confusing average speed (total distance ÷ total time) with average of speeds.",
    ],
    icseTip:
      "On a distance–time graph, the slope gives speed. A straight line means uniform speed; a curve means the speed is changing.",
    bridge: {
      title: "Instantaneous velocity",
      text: "In Class 11, instantaneous velocity is defined using calculus: v = ds/dt, the slope of the tangent to the displacement–time curve at that instant.",
      formula: "v = ds/dt",
    },
    shortQuestions: [
      { q: "What does the slope of a distance–time graph represent?", a: "The speed of the body." },
      { q: "A body moves with uniform velocity. What is the shape of its distance–time graph?", a: "A straight line inclined to the time axis." },
    ],
  },
  {
    id: "acceleration",
    name: "Acceleration",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Motion in One Dimension",
    icon: "📈",
    definition:
      "Acceleration is the rate of change of velocity with time. A negative acceleration (velocity decreasing) is called retardation or deceleration. SI unit: m/s².",
    formulas: ["a = (v − u) / t", "Retardation = decrease in velocity / time"],
    keywords: ["acceleration", "retardation", "deceleration", "velocity change"],
    viz: "motion-vt",
    calculators: [
      {
        id: "acceleration",
        name: "Acceleration calculator",
        formula: "a = (v − u) / t",
        variables: [
          { sym: "a", name: "Acceleration", unit: "m/s²", min: -10, max: 10, step: 0.5, default: 2 },
          { sym: "u", name: "Initial velocity", unit: "m/s", min: 0, max: 50, step: 1, default: 5 },
          { sym: "v", name: "Final velocity", unit: "m/s", min: 0, max: 60, step: 1, default: 25 },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 60, step: 1, default: 10, nonZero: true },
        ],
        solve: {
          a: { rearranged: "a = (v − u) / t", sub: "a = ({v} − {u}) ÷ {t}", fn: (x) => (x.v - x.u) / x.t },
          v: { rearranged: "v = u + at", sub: "v = {u} + {a} × {t}", fn: (x) => x.u + x.a * x.t },
          u: { rearranged: "u = v − at", sub: "u = {v} − {a} × {t}", fn: (x) => x.v - x.a * x.t },
          t: { rearranged: "t = (v − u) / a", sub: "t = ({v} − {u}) ÷ {a}", fn: (x) => (x.v - x.u) / x.a, guard: (x) => (x.a === 0 ? "Acceleration cannot be zero when solving for time." : null) },
        },
        questions: [
          { target: "a", difficulty: "easy", text: "The velocity of a car increases from {u} to {v} in {t}. Calculate its acceleration.", ranges: { u: { min: 0, max: 10, step: 2 }, v: { min: 20, max: 40, step: 5 }, t: { min: 5, max: 20, step: 5 } } },
          { target: "v", difficulty: "medium", text: "A scooter moving at {u} accelerates uniformly at {a} for {t}. Find its final velocity.", ranges: { u: { min: 2, max: 10, step: 2 }, a: { min: 1, max: 4, step: 0.5 }, t: { min: 4, max: 12, step: 2 } } },
        ],
      },
    ],
    commonMistakes: [
      "Forgetting the unit m/s² and writing m/s instead.",
      "Taking retardation as positive acceleration — for retardation, a is negative.",
      "Subtracting in the wrong order: it is (final − initial) velocity.",
    ],
    icseTip:
      "On a velocity–time graph, the slope gives acceleration and the area under the graph gives distance travelled — both are frequently asked.",
    bridge: {
      title: "Acceleration as a derivative",
      text: "In Class 11: a = dv/dt = d²s/dt². Acceleration is also treated as a vector, so a body moving in a circle at constant speed still accelerates (direction changes).",
      formula: "a = dv/dt",
    },
    shortQuestions: [
      { q: "What does the area under a velocity–time graph give?", a: "The distance (displacement) travelled." },
      { q: "What is retardation?", a: "Negative acceleration — the rate of decrease of velocity with time." },
    ],
  },
  {
    id: "equations-of-motion",
    name: "Equations of Motion",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Motion in One Dimension",
    icon: "🧮",
    definition:
      "For a body moving in a straight line with uniform acceleration a, initial velocity u, final velocity v, time t and displacement s, three equations connect the quantities: v = u + at, s = ut + ½at², and v² = u² + 2as.",
    formulas: ["v = u + at", "s = ut + ½at²", "v² = u² + 2as"],
    keywords: ["equations of motion", "kinematics", "uniform acceleration", "suvat"],
    viz: "motion-vt",
    calculators: [
      {
        id: "eom1",
        name: "First equation: v = u + at",
        formula: "v = u + at",
        variables: [
          { sym: "v", name: "Final velocity", unit: "m/s", min: 0, max: 60, step: 1, default: 25 },
          { sym: "u", name: "Initial velocity", unit: "m/s", min: 0, max: 40, step: 1, default: 5 },
          { sym: "a", name: "Acceleration", unit: "m/s²", min: -10, max: 10, step: 0.5, default: 2 },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 60, step: 1, default: 10, nonZero: true },
        ],
        solve: {
          v: { rearranged: "v = u + at", sub: "v = {u} + {a} × {t}", fn: (x) => x.u + x.a * x.t },
          u: { rearranged: "u = v − at", sub: "u = {v} − {a} × {t}", fn: (x) => x.v - x.a * x.t },
          a: { rearranged: "a = (v − u) / t", sub: "a = ({v} − {u}) ÷ {t}", fn: (x) => (x.v - x.u) / x.t },
          t: { rearranged: "t = (v − u) / a", sub: "t = ({v} − {u}) ÷ {a}", fn: (x) => (x.v - x.u) / x.a, guard: (x) => (x.a === 0 ? "Acceleration cannot be zero when solving for time." : null) },
        },
        questions: [
          { target: "v", difficulty: "easy", text: "A body starts with a velocity of {u} and accelerates uniformly at {a} for {t}. Find its final velocity.", ranges: { u: { min: 0, max: 10, step: 2 }, a: { min: 1, max: 5, step: 1 }, t: { min: 3, max: 10, step: 1 } } },
        ],
      },
      {
        id: "eom2",
        name: "Second equation: s = ut + ½at²",
        formula: "s = ut + ½at²",
        variables: [
          { sym: "s", name: "Displacement", unit: "m", min: 0, max: 1000, step: 5, default: 150 },
          { sym: "u", name: "Initial velocity", unit: "m/s", min: 0, max: 40, step: 1, default: 5 },
          { sym: "a", name: "Acceleration", unit: "m/s²", min: -10, max: 10, step: 0.5, default: 2 },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 60, step: 1, default: 10, nonZero: true },
        ],
        solve: {
          s: { rearranged: "s = ut + ½at²", sub: "s = {u} × {t} + ½ × {a} × ({t})²", fn: (x) => x.u * x.t + 0.5 * x.a * x.t * x.t },
          u: { rearranged: "u = (s − ½at²) / t", sub: "u = ({s} − ½ × {a} × ({t})²) ÷ {t}", fn: (x) => (x.s - 0.5 * x.a * x.t * x.t) / x.t },
          a: { rearranged: "a = 2(s − ut) / t²", sub: "a = 2 × ({s} − {u} × {t}) ÷ ({t})²", fn: (x) => (2 * (x.s - x.u * x.t)) / (x.t * x.t) },
        },
        questions: [
          { target: "s", difficulty: "medium", text: "A body starts from rest ( u = 0 m/s ) and moves with uniform acceleration {a}. Find the distance covered in {t}.", ranges: { u: { min: 0, max: 0, step: 1 }, a: { min: 1, max: 5, step: 1 }, t: { min: 4, max: 10, step: 2 } } },
        ],
      },
      {
        id: "eom3",
        name: "Third equation: v² = u² + 2as",
        formula: "v² = u² + 2as",
        variables: [
          { sym: "v", name: "Final velocity", unit: "m/s", min: 0, max: 60, step: 1, default: 20 },
          { sym: "u", name: "Initial velocity", unit: "m/s", min: 0, max: 40, step: 1, default: 0 },
          { sym: "a", name: "Acceleration", unit: "m/s²", min: -10, max: 10, step: 0.5, default: 2 },
          { sym: "s", name: "Displacement", unit: "m", min: 0, max: 1000, step: 5, default: 100, nonZero: true },
        ],
        solve: {
          v: { rearranged: "v = √(u² + 2as)", sub: "v = √(({u})² + 2 × {a} × {s})", fn: (x) => Math.sqrt(x.u * x.u + 2 * x.a * x.s), guard: (x) => (x.u * x.u + 2 * x.a * x.s < 0 ? "u² + 2as is negative — the body stops before covering this displacement." : null) },
          u: { rearranged: "u = √(v² − 2as)", sub: "u = √(({v})² − 2 × {a} × {s})", fn: (x) => Math.sqrt(x.v * x.v - 2 * x.a * x.s), guard: (x) => (x.v * x.v - 2 * x.a * x.s < 0 ? "v² − 2as is negative — check the values." : null) },
          a: { rearranged: "a = (v² − u²) / 2s", sub: "a = (({v})² − ({u})²) ÷ (2 × {s})", fn: (x) => (x.v * x.v - x.u * x.u) / (2 * x.s) },
          s: { rearranged: "s = (v² − u²) / 2a", sub: "s = (({v})² − ({u})²) ÷ (2 × {a})", fn: (x) => (x.v * x.v - x.u * x.u) / (2 * x.a), guard: (x) => (x.a === 0 ? "Acceleration cannot be zero when solving for displacement here." : null) },
        },
        questions: [
          { target: "a", difficulty: "hard", text: "A car moving at {u} is brought to rest ( v = 0 m/s ) over a distance of {s}. Calculate the retardation.", ranges: { u: { min: 10, max: 30, step: 5 }, v: { min: 0, max: 0, step: 1 }, s: { min: 25, max: 100, step: 25 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using these equations when acceleration is NOT uniform — they only hold for constant a.",
      "Forgetting that 'starts from rest' means u = 0 and 'comes to rest' means v = 0.",
      "Sign errors: for retardation take a negative while substituting.",
    ],
    icseTip:
      "Underline the given values as u, v, a, s, t first; choose the equation that connects exactly those four quantities.",
    bridge: {
      title: "Equations from calculus & graphs",
      text: "In Class 11 these are derived by integrating a = dv/dt, and extended to projectile motion by applying them separately along x and y.",
    },
    shortQuestions: [
      { q: "Which equation of motion connects v, u, a and s (without time)?", a: "v² = u² + 2as" },
      { q: "Under what condition are the equations of motion valid?", a: "Only for uniform (constant) acceleration in a straight line." },
    ],
  },
  {
    id: "force-newtons-laws",
    name: "Force & Newton's Laws",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Laws of Motion",
    icon: "💪",
    definition:
      "Force is a push or pull that changes (or tends to change) the state of rest or uniform motion of a body. Newton's second law: the force on a body equals mass × acceleration. SI unit: newton (N). 1 N gives a 1 kg mass an acceleration of 1 m/s².",
    formulas: ["F = ma", "1 N = 1 kg·m/s²", "F = rate of change of momentum"],
    keywords: ["force", "newton", "second law", "inertia", "f=ma", "laws of motion"],
    calculators: [
      {
        id: "fma",
        name: "Force calculator (F = ma)",
        formula: "F = m × a",
        variables: [
          { sym: "F", name: "Force", unit: "N", min: 0, max: 500, step: 1, default: 20 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.5, max: 100, step: 0.5, default: 10, nonZero: true },
          { sym: "a", name: "Acceleration", unit: "m/s²", min: 0, max: 20, step: 0.5, default: 2, nonZero: true },
        ],
        solve: {
          F: { rearranged: "F = m × a", sub: "F = {m} × {a}", fn: (x) => x.m * x.a },
          m: { rearranged: "m = F / a", sub: "m = {F} ÷ {a}", fn: (x) => x.F / x.a },
          a: { rearranged: "a = F / m", sub: "a = {F} ÷ {m}", fn: (x) => x.F / x.m },
        },
        questions: [
          { target: "F", difficulty: "easy", text: "What force is needed to give a body of mass {m} an acceleration of {a}?", ranges: { m: { min: 2, max: 20, step: 2 }, a: { min: 1, max: 5, step: 1 } } },
          { target: "a", difficulty: "medium", text: "A force of {F} acts on a body of mass {m}. Calculate the acceleration produced.", ranges: { F: { min: 10, max: 100, step: 10 }, m: { min: 2, max: 10, step: 2 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using mass in grams — convert to kg before applying F = ma.",
      "Confusing mass (amount of matter, kg) with weight (force, N).",
      "Forgetting that F in F = ma is the net (resultant) force.",
    ],
    icseTip:
      "State Newton's first law as the definition of inertia and force. For the second law, mention 'net force' and quote 1 N = 1 kg m/s².",
    bridge: {
      title: "Momentum form of the second law",
      text: "Class 11 states the second law as F = dp/dt (rate of change of momentum), which also handles systems whose mass changes, like rockets.",
      formula: "F = dp/dt",
    },
    shortQuestions: [
      { q: "Define 1 newton.", a: "The force which produces an acceleration of 1 m/s² in a body of mass 1 kg." },
      { q: "Which law of motion defines inertia?", a: "Newton's first law of motion." },
    ],
    assertionReason: [
      {
        assertion: "A passenger jerks forward when a moving bus stops suddenly.",
        reason: "The upper part of the body continues in motion due to inertia of motion.",
        answer: "A",
        explanation: "Both statements are true and inertia of motion is exactly why the passenger lurches forward.",
      },
    ],
  },
  {
    id: "mass-weight",
    name: "Mass & Weight",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Gravitation / Fluids",
    icon: "⚖️",
    definition:
      "Mass is the quantity of matter in a body (scalar, measured in kg) and is constant everywhere. Weight is the force with which the earth attracts a body: W = mg (vector, measured in N) and changes with location because g changes.",
    formulas: ["W = m × g", "g (earth) ≈ 9.8 m/s²", "g (moon) ≈ 1.6 m/s² ≈ g(earth)/6"],
    keywords: ["mass", "weight", "gravity", "gravitational acceleration", "kgf", "newton"],
    calculators: [
      {
        id: "weight",
        name: "Weight calculator (W = mg)",
        formula: "W = m × g",
        variables: [
          { sym: "W", name: "Weight", unit: "N", min: 0, max: 2000, step: 1, default: 490 },
          { sym: "m", name: "Mass", unit: "kg", min: 1, max: 200, step: 1, default: 50, nonZero: true },
          { sym: "g", name: "Gravitational acceleration", unit: "m/s²", min: 1, max: 25, step: 0.1, default: 9.8, nonZero: true },
        ],
        solve: {
          W: { rearranged: "W = m × g", sub: "W = {m} × {g}", fn: (x) => x.m * x.g },
          m: { rearranged: "m = W / g", sub: "m = {W} ÷ {g}", fn: (x) => x.W / x.g },
          g: { rearranged: "g = W / m", sub: "g = {W} ÷ {m}", fn: (x) => x.W / x.m },
        },
        note: "Try g = 9.8 m/s² for Earth and g = 1.6 m/s² for the Moon to see why astronauts feel lighter.",
        questions: [
          { target: "W", difficulty: "easy", text: "Find the weight of a body of mass {m} on Earth. Take g = {g}.", ranges: { m: { min: 5, max: 80, step: 5 }, g: { min: 9.8, max: 9.8, step: 0.1 } } },
          { target: "m", difficulty: "medium", text: "The weight of a body is {W} on Earth where g = {g}. Find its mass.", ranges: { W: { min: 98, max: 980, step: 98 }, g: { min: 9.8, max: 9.8, step: 0.1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Saying weight is measured in kg — weight is a force, so its SI unit is the newton (N).",
      "Assuming mass changes on the moon — mass is constant; only weight changes.",
      "Using g = 10 m/s² when the question specifies 9.8 m/s² (or vice versa).",
    ],
    icseTip:
      "A favourite 2-mark question: distinguish mass and weight in a table (definition, unit, instrument, variation with place).",
    bridge: {
      title: "Variation of g",
      text: "In Class 11, g = GM/R² — it decreases with altitude and depth, and varies slightly with latitude due to the earth's rotation and shape.",
      formula: "g = GM/R²",
    },
    shortQuestions: [
      { q: "Name the instrument used to measure weight.", a: "Spring balance." },
      { q: "A body has mass 60 kg on Earth. What is its mass on the Moon?", a: "60 kg — mass does not change with place." },
    ],
  },
  {
    id: "gravitation",
    name: "Gravitation Basics",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Gravitation",
    icon: "🌍",
    definition:
      "Every object attracts every other object with a gravitational force. Near the earth's surface, a freely falling body accelerates downwards with acceleration due to gravity g ≈ 9.8 m/s², independent of its mass.",
    formulas: ["g ≈ 9.8 m/s²", "For free fall: v = gt, h = ½gt², v² = 2gh"],
    keywords: ["gravitation", "free fall", "acceleration due to gravity", "g"],
    calculators: [
      {
        id: "freefall",
        name: "Free-fall calculator (h = ½gt²)",
        formula: "h = ½ g t²",
        variables: [
          { sym: "h", name: "Height fallen", unit: "m", min: 0, max: 500, step: 1, default: 45 },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 10, nonZero: true },
          { sym: "t", name: "Time of fall", unit: "s", min: 0.5, max: 10, step: 0.5, default: 3, nonZero: true },
        ],
        solve: {
          h: { rearranged: "h = ½ g t²", sub: "h = ½ × {g} × ({t})²", fn: (x) => 0.5 * x.g * x.t * x.t },
          t: { rearranged: "t = √(2h / g)", sub: "t = √(2 × {h} ÷ {g})", fn: (x) => Math.sqrt((2 * x.h) / x.g) },
          g: { rearranged: "g = 2h / t²", sub: "g = 2 × {h} ÷ ({t})²", fn: (x) => (2 * x.h) / (x.t * x.t) },
        },
        note: "The body is dropped from rest (u = 0). Air resistance is neglected.",
        questions: [
          { target: "h", difficulty: "medium", text: "A stone is dropped from rest from the top of a tower and takes {t} to reach the ground. Taking g = {g}, find the height of the tower.", ranges: { t: { min: 2, max: 5, step: 1 }, g: { min: 10, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Thinking heavier bodies fall faster — in vacuum, all bodies fall with the same g.",
      "Using u ≠ 0 for a body that is 'dropped' — dropped means u = 0.",
      "Mixing up the sign of g for upward vs downward motion.",
    ],
    icseTip:
      "For a body thrown up: velocity at the highest point is zero, but the acceleration there is still g (downwards) — a very common trick question.",
    bridge: {
      title: "Newton's law of gravitation",
      text: "Class 11: F = Gm₁m₂/r², with G = 6.67 × 10⁻¹¹ N m²/kg². This one law explains falling apples, the moon's orbit and satellite motion.",
      formula: "F = G m₁m₂ / r²",
    },
    shortQuestions: [
      { q: "What is the value of g on the surface of the earth?", a: "About 9.8 m/s² (often taken as 10 m/s² in numericals)." },
      { q: "A ball is thrown vertically up. What is its velocity at the highest point?", a: "Zero (but acceleration is still g downwards)." },
    ],
  },
  {
    id: "momentum",
    name: "Momentum",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Laws of Motion",
    icon: "🎳",
    definition:
      "Momentum is the quantity of motion in a body, equal to the product of its mass and velocity: p = mv. It is a vector quantity. SI unit: kg·m/s.",
    formulas: ["p = m × v", "Force = change in momentum / time"],
    keywords: ["momentum", "mv", "collision", "impulse"],
    calculators: [
      {
        id: "momentum",
        name: "Momentum calculator (p = mv)",
        formula: "p = m × v",
        variables: [
          { sym: "p", name: "Momentum", unit: "kg·m/s", min: 0, max: 2000, step: 1, default: 100 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.5, max: 100, step: 0.5, default: 10, nonZero: true },
          { sym: "v", name: "Velocity", unit: "m/s", min: 0, max: 60, step: 0.5, default: 10, nonZero: true },
        ],
        solve: {
          p: { rearranged: "p = m × v", sub: "p = {m} × {v}", fn: (x) => x.m * x.v },
          m: { rearranged: "m = p / v", sub: "m = {p} ÷ {v}", fn: (x) => x.p / x.v },
          v: { rearranged: "v = p / m", sub: "v = {p} ÷ {m}", fn: (x) => x.p / x.m },
        },
        questions: [
          { target: "p", difficulty: "easy", text: "Calculate the momentum of a body of mass {m} moving with a velocity of {v}.", ranges: { m: { min: 2, max: 20, step: 2 }, v: { min: 5, max: 30, step: 5 } } },
        ],
      },
    ],
    commonMistakes: [
      "Writing the unit as kg m/s² (that is force) instead of kg·m/s.",
      "Forgetting momentum is a vector — direction matters when bodies move oppositely.",
    ],
    icseTip:
      "Momentum links the second law to everyday examples: catching a ball by pulling hands back increases time, reducing the force.",
    bridge: {
      title: "Conservation of momentum & collisions",
      text: "Class 11: in the absence of external force, total momentum is conserved: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. Elastic collisions also conserve kinetic energy.",
      formula: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂",
    },
    shortQuestions: [
      { q: "State the SI unit of momentum.", a: "kg·m/s (kilogram metre per second)." },
      { q: "Is momentum a scalar or a vector?", a: "Vector — it has the direction of the velocity." },
    ],
  },
  {
    id: "work-power-energy",
    name: "Work, Power & Energy",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Work, Energy and Power",
    icon: "🔋",
    definition:
      "Work is done when a force moves its point of application in the direction of the force: W = F × S. Power is the rate of doing work: P = W/t. Energy is the capacity to do work. SI units: joule (J) for work/energy, watt (W) for power.",
    formulas: [
      "Work W = F × S",
      "Power P = W / t",
      "Kinetic energy = ½mv²",
      "Potential energy = mgh",
      "1 kWh = 3.6 × 10⁶ J",
    ],
    keywords: ["work", "power", "energy", "kinetic", "potential", "joule", "watt", "kwh"],
    calculators: [
      {
        id: "work",
        name: "Work calculator (W = F × S)",
        formula: "W = F × S",
        variables: [
          { sym: "W", name: "Work done", unit: "J", min: 0, max: 5000, step: 5, default: 400 },
          { sym: "F", name: "Force", unit: "N", min: 0, max: 500, step: 5, default: 40, nonZero: true },
          { sym: "S", name: "Displacement", unit: "m", min: 0, max: 100, step: 1, default: 10, nonZero: true },
        ],
        solve: {
          W: { rearranged: "W = F × S", sub: "W = {F} × {S}", fn: (x) => x.F * x.S },
          F: { rearranged: "F = W / S", sub: "F = {W} ÷ {S}", fn: (x) => x.W / x.S },
          S: { rearranged: "S = W / F", sub: "S = {W} ÷ {F}", fn: (x) => x.W / x.F },
        },
        note: "The displacement must be along the direction of the force. If the body does not move, no work is done.",
        questions: [
          { target: "W", difficulty: "easy", text: "A force of {F} moves a body through {S} in its own direction. Calculate the work done.", ranges: { F: { min: 10, max: 100, step: 10 }, S: { min: 2, max: 20, step: 2 } } },
        ],
      },
      {
        id: "power",
        name: "Power calculator (P = W / t)",
        formula: "P = W / t",
        variables: [
          { sym: "P", name: "Power", unit: "W", min: 0, max: 5000, step: 5, default: 100 },
          { sym: "W", name: "Work done", unit: "J", min: 0, max: 20000, step: 10, default: 2000, nonZero: true },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 600, step: 1, default: 20, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = W / t", sub: "P = {W} ÷ {t}", fn: (x) => x.W / x.t },
          W: { rearranged: "W = P × t", sub: "W = {P} × {t}", fn: (x) => x.P * x.t },
          t: { rearranged: "t = W / P", sub: "t = {W} ÷ {P}", fn: (x) => x.W / x.P },
        },
        questions: [
          { target: "P", difficulty: "easy", text: "A machine does {W} of work in {t}. Calculate its power.", ranges: { W: { min: 500, max: 5000, step: 500 }, t: { min: 10, max: 100, step: 10 } } },
        ],
      },
      {
        id: "ke",
        name: "Kinetic energy (KE = ½mv²)",
        formula: "KE = ½ m v²",
        variables: [
          { sym: "KE", name: "Kinetic energy", unit: "J", min: 0, max: 100000, step: 10, default: 500 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.5, max: 200, step: 0.5, default: 10, nonZero: true },
          { sym: "v", name: "Velocity", unit: "m/s", min: 0, max: 60, step: 0.5, default: 10, nonZero: true },
        ],
        solve: {
          KE: { rearranged: "KE = ½ m v²", sub: "KE = ½ × {m} × ({v})²", fn: (x) => 0.5 * x.m * x.v * x.v },
          m: { rearranged: "m = 2 KE / v²", sub: "m = 2 × {KE} ÷ ({v})²", fn: (x) => (2 * x.KE) / (x.v * x.v) },
          v: { rearranged: "v = √(2 KE / m)", sub: "v = √(2 × {KE} ÷ {m})", fn: (x) => Math.sqrt((2 * x.KE) / x.m) },
        },
        questions: [
          { target: "KE", difficulty: "medium", text: "Find the kinetic energy of a body of mass {m} moving with a speed of {v}.", ranges: { m: { min: 2, max: 20, step: 2 }, v: { min: 4, max: 20, step: 2 } } },
        ],
      },
      {
        id: "pe",
        name: "Potential energy (PE = mgh)",
        formula: "PE = m g h",
        variables: [
          { sym: "PE", name: "Potential energy", unit: "J", min: 0, max: 100000, step: 10, default: 4900 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.5, max: 200, step: 0.5, default: 50, nonZero: true },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 9.8, nonZero: true },
          { sym: "h", name: "Height", unit: "m", min: 0, max: 200, step: 0.5, default: 10, nonZero: true },
        ],
        solve: {
          PE: { rearranged: "PE = m g h", sub: "PE = {m} × {g} × {h}", fn: (x) => x.m * x.g * x.h },
          m: { rearranged: "m = PE / (g h)", sub: "m = {PE} ÷ ({g} × {h})", fn: (x) => x.PE / (x.g * x.h) },
          h: { rearranged: "h = PE / (m g)", sub: "h = {PE} ÷ ({m} × {g})", fn: (x) => x.PE / (x.m * x.g) },
        },
        questions: [
          { target: "PE", difficulty: "easy", text: "A body of mass {m} is raised to a height of {h}. Taking g = {g}, find the potential energy gained.", ranges: { m: { min: 5, max: 50, step: 5 }, h: { min: 2, max: 20, step: 2 }, g: { min: 10, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Saying work is done when holding a heavy bag stationary — no displacement means no work.",
      "Forgetting to square the velocity in KE = ½mv².",
      "Confusing the unit of power (watt) with work (joule).",
      "Using height along a slope instead of vertical height in PE = mgh.",
    ],
    icseTip:
      "Energy conversions are heavily tested: state the energy change (e.g. electrical → light + heat in a bulb) precisely. Also remember 1 kWh = 3.6 × 10⁶ J.",
    bridge: {
      title: "Work as a dot product",
      text: "Class 11 defines W = F·S cos θ, so force perpendicular to motion (like gravity on a horizontally moving body) does zero work. The work–energy theorem states W(net) = ΔKE.",
      formula: "W = F S cos θ",
    },
    shortQuestions: [
      { q: "Define 1 joule of work.", a: "Work done when a force of 1 N displaces a body by 1 m along the direction of the force." },
      { q: "Name the commercial unit of electrical energy.", a: "kilowatt-hour (kWh); 1 kWh = 3.6 × 10⁶ J." },
      { q: "What energy conversion takes place in a loudspeaker?", a: "Electrical energy → sound energy." },
    ],
    assertionReason: [
      {
        assertion: "A coolie carrying a load on his head and walking on a level road does no work against gravity.",
        reason: "The displacement is perpendicular to the force of gravity.",
        answer: "A",
        explanation: "Both true; work against gravity needs vertical displacement, which is absent on a level road.",
      },
    ],
  },
  {
    id: "conservation-of-energy",
    name: "Conservation of Energy",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Work, Energy and Power",
    icon: "♻️",
    definition:
      "Energy can neither be created nor destroyed; it only changes from one form to another. The total energy of an isolated system remains constant. For a freely falling body, PE + KE = constant at every point.",
    formulas: ["Total mechanical energy = KE + PE = constant (no friction)", "mgh = ½mv² (falling from rest through height h)"],
    keywords: ["conservation of energy", "energy transformation", "pendulum", "free fall energy"],
    commonMistakes: [
      "Saying energy is 'lost' due to friction — it is converted to heat/sound, not destroyed.",
      "Forgetting that at the mid-point of a fall, energy is partly kinetic and partly potential.",
    ],
    icseTip:
      "The pendulum and freely falling body are the standard examples — be ready to state the energy at the top, bottom and mid-point.",
    bridge: {
      title: "Conservative forces",
      text: "Class 11 distinguishes conservative forces (gravity, spring) where mechanical energy is conserved, from non-conservative forces (friction) where it is dissipated as heat.",
    },
    shortQuestions: [
      { q: "State the law of conservation of energy.", a: "Energy can neither be created nor destroyed; it can only change from one form to another. Total energy remains constant." },
      { q: "At the lowest point of a pendulum's swing, which energy is maximum?", a: "Kinetic energy (potential energy is minimum)." },
    ],
  },
  {
    id: "machines",
    name: "Machines: MA, VR & Efficiency",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Machines",
    icon: "⚙️",
    definition:
      "A machine is a device that lets a small effort overcome a large load, or changes the point/direction of application of a force. Mechanical advantage MA = Load/Effort, velocity ratio VR = distance moved by effort / distance moved by load, and efficiency η = (useful work output / work input) × 100% = (MA/VR) × 100%.",
    formulas: [
      "MA = Load / Effort",
      "VR = distance moved by effort / distance moved by load",
      "Efficiency η = (MA / VR) × 100%",
      "For an ideal machine: MA = VR, η = 100%",
    ],
    keywords: ["machine", "mechanical advantage", "velocity ratio", "efficiency", "pulley", "load", "effort"],
    calculators: [
      {
        id: "ma",
        name: "Mechanical advantage (MA = L / E)",
        formula: "MA = L / E",
        variables: [
          { sym: "MA", name: "Mechanical advantage", unit: "", min: 0, max: 20, step: 0.1, default: 4 },
          { sym: "L", name: "Load", unit: "N", min: 0, max: 2000, step: 10, default: 400, nonZero: true },
          { sym: "E", name: "Effort", unit: "N", min: 1, max: 500, step: 5, default: 100, nonZero: true },
        ],
        solve: {
          MA: { rearranged: "MA = L / E", sub: "MA = {L} ÷ {E}", fn: (x) => x.L / x.E },
          L: { rearranged: "L = MA × E", sub: "L = {MA} × {E}", fn: (x) => x.MA * x.E },
          E: { rearranged: "E = L / MA", sub: "E = {L} ÷ {MA}", fn: (x) => x.L / x.MA },
        },
        note: "MA has no unit — it is a pure ratio of two forces.",
        questions: [
          { target: "MA", difficulty: "easy", text: "A machine raises a load of {L} with an effort of {E}. Calculate its mechanical advantage.", ranges: { L: { min: 200, max: 1000, step: 100 }, E: { min: 50, max: 200, step: 50 } } },
        ],
      },
      {
        id: "efficiency",
        name: "Efficiency (η = MA / VR × 100%)",
        formula: "η = (MA / VR) × 100%",
        variables: [
          { sym: "n", name: "Efficiency", unit: "%", min: 0, max: 100, step: 1, default: 80 },
          { sym: "MA", name: "Mechanical advantage", unit: "", min: 0.1, max: 20, step: 0.1, default: 4, nonZero: true },
          { sym: "VR", name: "Velocity ratio", unit: "", min: 0.1, max: 20, step: 0.1, default: 5, nonZero: true },
        ],
        solve: {
          n: { rearranged: "η = (MA / VR) × 100%", sub: "η = ({MA} ÷ {VR}) × 100%", fn: (x) => (x.MA / x.VR) * 100 },
          MA: { rearranged: "MA = (η / 100) × VR", sub: "MA = ({n} ÷ 100) × {VR}", fn: (x) => (x.n / 100) * x.VR },
          VR: { rearranged: "VR = MA × 100 / η", sub: "VR = {MA} × 100 ÷ {n}", fn: (x) => (x.MA * 100) / x.n, guard: (x) => (x.n === 0 ? "Efficiency cannot be zero." : null) },
        },
        questions: [
          { target: "n", difficulty: "medium", text: "A machine has a mechanical advantage of {MA} and a velocity ratio of {VR}. Calculate its efficiency.", ranges: { MA: { min: 2, max: 8, step: 1 }, VR: { min: 4, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Writing a unit for MA or VR — both are ratios with no units.",
      "Assuming MA > VR is possible — for a real machine MA < VR because of friction, so η < 100%.",
      "Confusing which distance goes on top in VR (effort distance is the numerator).",
    ],
    icseTip:
      "For a single fixed pulley MA ≈ 1 (it only changes direction); for a single movable pulley the ideal MA = 2. Block-and-tackle with n strands: VR = n.",
    bridge: {
      title: "Machines and energy",
      text: "Efficiency is really energy conservation in disguise: work output = work input − work against friction. No machine can be more than 100% efficient — that would create energy.",
    },
    shortQuestions: [
      { q: "Why is MA of a real machine always less than its VR?", a: "Because some effort is wasted against friction, so η = MA/VR × 100% is less than 100%." },
      { q: "What is the ideal mechanical advantage of a single movable pulley?", a: "2" },
    ],
  },
  {
    id: "levers",
    name: "Levers & Principle of Moments",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Machines / Force",
    icon: "🎚️",
    definition:
      "A lever is a rigid bar that can turn about a fixed point called the fulcrum. By the principle of moments, at equilibrium: Load × load arm = Effort × effort arm. Levers are classified by the relative positions of fulcrum (F), load (L) and effort (E): Class I (F between L and E, e.g. scissors), Class II (L between F and E, e.g. wheelbarrow), Class III (E between F and L, e.g. forceps).",
    formulas: ["L × Ld = E × Ed (principle of moments)", "MA of lever = effort arm / load arm"],
    keywords: ["lever", "fulcrum", "load arm", "effort arm", "principle of moments", "class of lever"],
    viz: "lever",
    calculators: [
      {
        id: "lever",
        name: "Lever balance (L × Ld = E × Ed)",
        formula: "L × Ld = E × Ed",
        variables: [
          { sym: "L", name: "Load", unit: "N", min: 1, max: 1000, step: 5, default: 300, nonZero: true },
          { sym: "Ld", name: "Load arm", unit: "m", min: 0.1, max: 3, step: 0.1, default: 0.5, nonZero: true },
          { sym: "E", name: "Effort", unit: "N", min: 1, max: 500, step: 5, default: 100, nonZero: true },
          { sym: "Ed", name: "Effort arm", unit: "m", min: 0.1, max: 3, step: 0.1, default: 1.5, nonZero: true },
        ],
        solve: {
          E: { rearranged: "E = (L × Ld) / Ed", sub: "E = ({L} × {Ld}) ÷ {Ed}", fn: (x) => (x.L * x.Ld) / x.Ed },
          L: { rearranged: "L = (E × Ed) / Ld", sub: "L = ({E} × {Ed}) ÷ {Ld}", fn: (x) => (x.E * x.Ed) / x.Ld },
          Ed: { rearranged: "Ed = (L × Ld) / E", sub: "Ed = ({L} × {Ld}) ÷ {E}", fn: (x) => (x.L * x.Ld) / x.E },
          Ld: { rearranged: "Ld = (E × Ed) / L", sub: "Ld = ({E} × {Ed}) ÷ {L}", fn: (x) => (x.E * x.Ed) / x.L },
        },
        questions: [
          { target: "E", difficulty: "medium", text: "A crowbar has its fulcrum {Ed} from the effort end and the load arm is {Ld}. What effort is needed to lift a load of {L}?", ranges: { L: { min: 200, max: 800, step: 100 }, Ld: { min: 0.2, max: 0.5, step: 0.1 }, Ed: { min: 1, max: 2, step: 0.5 } } },
        ],
      },
    ],
    commonMistakes: [
      "Measuring arms from the wrong point — both arms are measured from the fulcrum.",
      "Forgetting that a Class III lever always has MA < 1 (it multiplies speed, not force).",
      "Mixing units — keep both arms in the same unit (m or cm).",
    ],
    icseTip:
      "Be ready to classify everyday levers (scissors, nutcracker, forceps, wheelbarrow, tongs) and draw the F-L-E positions for each class.",
    bridge: {
      title: "Rotational equilibrium",
      text: "Class 11 generalises the principle of moments to rigid-body equilibrium: net force = 0 AND net torque = 0 about any point.",
    },
    shortQuestions: [
      { q: "Give one example of a Class II lever.", a: "Wheelbarrow (or nutcracker, bottle opener)." },
      { q: "Which class of lever always has MA less than 1?", a: "Class III (effort between fulcrum and load), e.g. forceps." },
    ],
  },
  {
    id: "moment-of-force",
    name: "Moment of Force (Torque)",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Force",
    icon: "🔧",
    definition:
      "The moment of a force (turning effect) about a point equals the force multiplied by the perpendicular distance of its line of action from that point. SI unit: N·m. It is taken positive for anticlockwise and negative for clockwise turning (by convention).",
    formulas: ["Moment = Force × perpendicular distance", "At equilibrium: sum of anticlockwise moments = sum of clockwise moments"],
    keywords: ["moment", "torque", "turning effect", "couple", "perpendicular distance"],
    viz: "lever",
    calculators: [
      {
        id: "moment",
        name: "Moment calculator (τ = F × d)",
        formula: "τ = F × d",
        variables: [
          { sym: "T", name: "Moment of force", unit: "N·m", min: 0, max: 500, step: 1, default: 40 },
          { sym: "F", name: "Force", unit: "N", min: 0, max: 500, step: 1, default: 20, nonZero: true },
          { sym: "d", name: "Perpendicular distance", unit: "m", min: 0, max: 5, step: 0.1, default: 2, nonZero: true },
        ],
        solve: {
          T: { rearranged: "τ = F × d", sub: "τ = {F} × {d}", fn: (x) => x.F * x.d },
          F: { rearranged: "F = τ / d", sub: "F = {T} ÷ {d}", fn: (x) => x.T / x.d },
          d: { rearranged: "d = τ / F", sub: "d = {T} ÷ {F}", fn: (x) => x.T / x.F },
        },
        questions: [
          { target: "T", difficulty: "easy", text: "A force of {F} is applied on a spanner at a perpendicular distance of {d} from the nut. Calculate the moment of force.", ranges: { F: { min: 10, max: 100, step: 10 }, d: { min: 0.1, max: 0.5, step: 0.1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using the slant distance instead of the PERPENDICULAR distance from the pivot.",
      "Writing the unit as J — although N·m looks like a joule, moment is not energy; write N·m.",
      "Ignoring the sense (clockwise/anticlockwise) when balancing moments.",
    ],
    icseTip:
      "Why are door handles far from the hinges? Larger perpendicular distance means the same force produces a larger moment — a classic reasoning question.",
    bridge: {
      title: "Torque as a vector",
      text: "In Class 11, torque is a vector: τ = r F sin θ (τ = r × F), pointing along the axis by the right-hand rule. It causes angular acceleration: τ = Iα.",
      formula: "τ = r F sin θ",
    },
    shortQuestions: [
      { q: "State the SI unit of moment of force.", a: "newton metre (N·m)" },
      { q: "What is a couple?", a: "Two equal, opposite, parallel forces with different lines of action; moment of couple = one force × perpendicular distance between them." },
    ],
  },
  {
    id: "centre-of-gravity",
    name: "Centre of Gravity & Equilibrium",
    level: "ICSE Class 10",
    topic: "mechanics",
    chapter: "Force",
    icon: "🎯",
    definition:
      "The centre of gravity (CG) is the point through which the whole weight of a body appears to act, whatever the body's position. A body is in stable equilibrium when a slight tilt raises its CG and it returns; unstable when the CG falls and it topples; neutral when the CG height is unchanged.",
    formulas: [
      "Uniform rod: CG at midpoint",
      "Triangle (lamina): CG at centroid (intersection of medians)",
      "Circle/sphere: CG at centre",
    ],
    keywords: ["centre of gravity", "equilibrium", "stability", "centroid", "toppling"],
    commonMistakes: [
      "Thinking the CG must lie inside the material of the body — for a ring or L-shape it lies outside.",
      "Confusing stable/unstable: judge by whether the CG rises or falls on tilting.",
    ],
    icseTip:
      "Stability improves with a lower CG and a wider base — this explains why racing cars are low and buses carry heavy luggage at the bottom.",
    bridge: {
      title: "Centre of mass",
      text: "Class 11 defines the centre of mass mathematically (x_cm = Σmᵢxᵢ/Σmᵢ) and shows the CM of a system moves as if all external force acts on it.",
    },
    shortQuestions: [
      { q: "Where is the centre of gravity of a uniform metre rule?", a: "At its 50 cm mark (midpoint)." },
      { q: "State two factors on which the stability of a body depends.", a: "Height of centre of gravity (lower = more stable) and area of the base (wider = more stable)." },
    ],
  },
  {
    id: "pressure",
    name: "Pressure in Solids & Fluids",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Pressure in Fluids and Atmospheric Pressure",
    icon: "🌊",
    definition:
      "Pressure is the thrust (normal force) acting per unit area: P = F/A. SI unit: pascal (Pa) = N/m². Inside a liquid, pressure increases with depth: P = hρg, and acts equally in all directions at a point.",
    formulas: ["P = F / A", "Liquid pressure P = h ρ g", "1 Pa = 1 N/m²", "1 atm ≈ 1.013 × 10⁵ Pa"],
    keywords: ["pressure", "pascal", "thrust", "liquid pressure", "atmospheric pressure", "hrg"],
    calculators: [
      {
        id: "pressure",
        name: "Pressure calculator (P = F / A)",
        formula: "P = F / A",
        variables: [
          { sym: "P", name: "Pressure", unit: "Pa", min: 0, max: 100000, step: 10, default: 2000 },
          { sym: "F", name: "Force (thrust)", unit: "N", min: 0, max: 5000, step: 10, default: 400, nonZero: true },
          { sym: "A", name: "Area", unit: "m²", min: 0.01, max: 10, step: 0.01, default: 0.2, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = F / A", sub: "P = {F} ÷ {A}", fn: (x) => x.F / x.A },
          F: { rearranged: "F = P × A", sub: "F = {P} × {A}", fn: (x) => x.P * x.A },
          A: { rearranged: "A = F / P", sub: "A = {F} ÷ {P}", fn: (x) => x.F / x.P },
        },
        questions: [
          { target: "P", difficulty: "easy", text: "A force of {F} acts normally on a surface of area {A}. Calculate the pressure exerted.", ranges: { F: { min: 100, max: 1000, step: 100 }, A: { min: 0.1, max: 1, step: 0.1 } } },
        ],
      },
      {
        id: "liquid-pressure",
        name: "Liquid pressure (P = hρg)",
        formula: "P = h ρ g",
        variables: [
          { sym: "P", name: "Pressure", unit: "Pa", min: 0, max: 500000, step: 100, default: 98000 },
          { sym: "h", name: "Depth", unit: "m", min: 0, max: 100, step: 0.5, default: 10, nonZero: true },
          { sym: "r", name: "Density of liquid (ρ)", unit: "kg/m³", min: 100, max: 14000, step: 50, default: 1000, nonZero: true },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 9.8, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = h ρ g", sub: "P = {h} × {r} × {g}", fn: (x) => x.h * x.r * x.g },
          h: { rearranged: "h = P / (ρ g)", sub: "h = {P} ÷ ({r} × {g})", fn: (x) => x.P / (x.r * x.g) },
          r: { rearranged: "ρ = P / (h g)", sub: "ρ = {P} ÷ ({h} × {g})", fn: (x) => x.P / (x.h * x.g) },
        },
        note: "ρ (water) = 1000 kg/m³. This is the pressure due to the liquid column alone — add atmospheric pressure for total pressure.",
        questions: [
          { target: "P", difficulty: "medium", text: "Calculate the pressure due to a water column of depth {h}. Density of water ρ = {r}, g = {g}.", ranges: { h: { min: 2, max: 20, step: 2 }, r: { min: 1000, max: 1000, step: 1 }, g: { min: 10, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using area in cm² without converting to m² (1 m² = 10⁴ cm²).",
      "Thinking liquid pressure depends on the shape or width of the container — it depends only on depth, density and g.",
      "Forgetting that pressure is a scalar even though force is a vector.",
    ],
    icseTip:
      "Classic reasoning: a sharp knife cuts better (small area → large pressure); dam walls are thicker at the bottom (pressure increases with depth).",
    bridge: {
      title: "Pascal's law & hydraulics",
      text: "Class 11 fluid mechanics: pressure applied to an enclosed fluid is transmitted undiminished (Pascal's law) — the basis of hydraulic brakes and lifts: F₂/F₁ = A₂/A₁.",
      formula: "F₂/A₂ = F₁/A₁",
    },
    shortQuestions: [
      { q: "State the SI unit of pressure.", a: "pascal (Pa), where 1 Pa = 1 N/m²." },
      { q: "On what three factors does liquid pressure at a point depend?", a: "Depth (h), density of the liquid (ρ), and acceleration due to gravity (g)." },
    ],
  },
  {
    id: "density",
    name: "Density & Relative Density",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Upthrust in Fluids",
    icon: "🧊",
    definition:
      "Density is the mass per unit volume of a substance: ρ = M/V (SI unit kg/m³). Relative density (RD) is the ratio of the density of a substance to the density of water at 4°C — a pure number with no unit.",
    formulas: ["ρ = M / V", "RD = density of substance / density of water", "ρ (water) = 1000 kg/m³ = 1 g/cm³"],
    keywords: ["density", "relative density", "specific gravity", "mass", "volume"],
    calculators: [
      {
        id: "density",
        name: "Density calculator (ρ = M / V)",
        formula: "ρ = M / V",
        variables: [
          { sym: "p", name: "Density (ρ)", unit: "kg/m³", min: 0, max: 20000, step: 10, default: 1000 },
          { sym: "M", name: "Mass", unit: "kg", min: 0, max: 1000, step: 0.5, default: 500, nonZero: true },
          { sym: "V", name: "Volume", unit: "m³", min: 0.001, max: 10, step: 0.001, default: 0.5, nonZero: true },
        ],
        solve: {
          p: { rearranged: "ρ = M / V", sub: "ρ = {M} ÷ {V}", fn: (x) => x.M / x.V },
          M: { rearranged: "M = ρ × V", sub: "M = {p} × {V}", fn: (x) => x.p * x.V },
          V: { rearranged: "V = M / ρ", sub: "V = {M} ÷ {p}", fn: (x) => x.M / x.p },
        },
        questions: [
          { target: "p", difficulty: "easy", text: "A block has a mass of {M} and volume {V}. Calculate its density.", ranges: { M: { min: 100, max: 900, step: 100 }, V: { min: 0.1, max: 0.5, step: 0.1 } } },
        ],
      },
      {
        id: "rd",
        name: "Relative density (RD = ρs / ρw)",
        formula: "RD = ρ(substance) / ρ(water)",
        variables: [
          { sym: "RD", name: "Relative density", unit: "", min: 0, max: 20, step: 0.01, default: 2.7 },
          { sym: "ps", name: "Density of substance", unit: "kg/m³", min: 0, max: 20000, step: 10, default: 2700, nonZero: true },
          { sym: "pw", name: "Density of water", unit: "kg/m³", min: 1000, max: 1000, step: 1, default: 1000, nonZero: true },
        ],
        solve: {
          RD: { rearranged: "RD = ρs / ρw", sub: "RD = {ps} ÷ {pw}", fn: (x) => x.ps / x.pw },
          ps: { rearranged: "ρs = RD × ρw", sub: "ρs = {RD} × {pw}", fn: (x) => x.RD * x.pw },
        },
        note: "RD has no unit. RD < 1 → floats in water; RD > 1 → sinks.",
        questions: [
          { target: "RD", difficulty: "easy", text: "The density of a metal is {ps} and the density of water is {pw}. Find the relative density of the metal.", ranges: { ps: { min: 2000, max: 9000, step: 1000 }, pw: { min: 1000, max: 1000, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Writing a unit for relative density — it is a pure ratio, so it has NO unit.",
      "Mixing g/cm³ and kg/m³ (1 g/cm³ = 1000 kg/m³).",
    ],
    icseTip:
      "RD numerically equals density in g/cm³ — a quick check for your answers.",
    bridge: {
      title: "Why density matters",
      text: "In Class 11 fluid mechanics, density differences drive buoyancy, convection and the equation of continuity (ρAv = constant for incompressible flow).",
    },
    shortQuestions: [
      { q: "Why has relative density no unit?", a: "It is a ratio of two densities, so the units cancel." },
      { q: "The RD of ice is 0.92. Will it float or sink in water?", a: "Float — its RD is less than 1." },
    ],
  },
  {
    id: "buoyancy",
    name: "Upthrust & Archimedes' Principle",
    level: "ICSE Class 9",
    topic: "mechanics",
    chapter: "Upthrust in Fluids",
    icon: "🛟",
    definition:
      "When a body is fully or partly immersed in a fluid, it experiences an upward force called upthrust (buoyant force). Archimedes' principle: the upthrust equals the weight of the fluid displaced by the body. A body floats when upthrust = its weight.",
    formulas: [
      "Upthrust U = V ρ g (V = volume immersed, ρ = fluid density)",
      "Apparent weight = true weight − upthrust",
      "Floating: weight of body = weight of fluid displaced",
    ],
    keywords: ["upthrust", "buoyancy", "archimedes", "floatation", "apparent weight", "displaced"],
    viz: "buoyancy",
    calculators: [
      {
        id: "upthrust",
        name: "Upthrust calculator (U = Vρg)",
        formula: "U = V × ρ × g",
        variables: [
          { sym: "U", name: "Upthrust", unit: "N", min: 0, max: 10000, step: 1, default: 98 },
          { sym: "V", name: "Volume immersed", unit: "m³", min: 0.0005, max: 1, step: 0.0005, default: 0.01, nonZero: true },
          { sym: "r", name: "Density of fluid (ρ)", unit: "kg/m³", min: 100, max: 14000, step: 50, default: 1000, nonZero: true },
          { sym: "g", name: "g", unit: "m/s²", min: 1, max: 15, step: 0.1, default: 9.8, nonZero: true },
        ],
        solve: {
          U: { rearranged: "U = V ρ g", sub: "U = {V} × {r} × {g}", fn: (x) => x.V * x.r * x.g },
          V: { rearranged: "V = U / (ρ g)", sub: "V = {U} ÷ ({r} × {g})", fn: (x) => x.U / (x.r * x.g) },
          r: { rearranged: "ρ = U / (V g)", sub: "ρ = {U} ÷ ({V} × {g})", fn: (x) => x.U / (x.V * x.g) },
        },
        questions: [
          { target: "U", difficulty: "medium", text: "A body of volume {V} is fully immersed in a liquid of density {r}. Taking g = {g}, calculate the upthrust on it.", ranges: { V: { min: 0.001, max: 0.01, step: 0.001 }, r: { min: 1000, max: 1000, step: 1 }, g: { min: 10, max: 10, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using the body's density instead of the FLUID's density in U = Vρg.",
      "Using total volume when the body is only partly immersed — use the immersed volume.",
      "Thinking upthrust depends on the depth of immersion — once fully immersed, it does not.",
    ],
    icseTip:
      "A floating body: weight = upthrust, so fraction immersed = density of body / density of fluid. This explains why ice floats with ~9/10 of its volume under water.",
    bridge: {
      title: "Origin of upthrust",
      text: "Class 11 shows upthrust arises from the pressure difference between the bottom (higher P = hρg) and top of the immersed body — integrating pressure over the surface gives exactly Vρg.",
    },
    shortQuestions: [
      { q: "State Archimedes' principle.", a: "When a body is fully or partly immersed in a fluid, the upthrust on it equals the weight of the fluid displaced." },
      { q: "When does a body float in a liquid?", a: "When its weight equals the upthrust, i.e. its density ≤ density of the liquid." },
    ],
    assertionReason: [
      {
        assertion: "An iron ship floats although a solid iron nail sinks in water.",
        reason: "The ship's hollow shape displaces a volume of water whose weight equals the ship's weight.",
        answer: "A",
        explanation: "Both true; the hull's large displaced volume makes average density less than water's.",
      },
    ],
  },
];
