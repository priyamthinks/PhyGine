import { Concept } from "../types";

export const ELECTRICITY: Concept[] = [
  {
    id: "current-charge",
    name: "Electric Charge & Current",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Current Electricity",
    icon: "🔌",
    definition:
      "Electric current is the rate of flow of electric charge: I = Q/t. SI unit: ampere (A); 1 A = 1 coulomb per second. Conventional current flows from + to − terminal outside the cell (opposite to electron flow).",
    formulas: ["I = Q / t", "1 A = 1 C/s", "Charge on one electron e = 1.6 × 10⁻¹⁹ C"],
    keywords: ["current", "charge", "coulomb", "ampere", "electron"],
    calculators: [
      {
        id: "iqt",
        name: "Current calculator (I = Q/t)",
        formula: "I = Q / t",
        variables: [
          { sym: "I", name: "Current", unit: "A", min: 0, max: 20, step: 0.1, default: 2 },
          { sym: "Q", name: "Charge", unit: "C", min: 0, max: 1000, step: 1, default: 120, nonZero: true },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 600, step: 1, default: 60, nonZero: true },
        ],
        solve: {
          I: { rearranged: "I = Q / t", sub: "I = {Q} ÷ {t}", fn: (x) => x.Q / x.t },
          Q: { rearranged: "Q = I × t", sub: "Q = {I} × {t}", fn: (x) => x.I * x.t },
          t: { rearranged: "t = Q / I", sub: "t = {Q} ÷ {I}", fn: (x) => x.Q / x.I },
        },
        questions: [
          { target: "I", difficulty: "easy", text: "A charge of {Q} flows through a wire in {t}. Calculate the current.", ranges: { Q: { min: 30, max: 300, step: 30 }, t: { min: 10, max: 60, step: 10 } } },
        ],
      },
    ],
    commonMistakes: [
      "Confusing electron flow direction with conventional current — they are opposite.",
      "Using minutes directly — convert time to seconds first.",
    ],
    icseTip:
      "Direction matters in circuit diagrams: draw the current arrow from the + terminal of the cell through the external circuit.",
    bridge: {
      title: "Drift velocity",
      text: "Class 12: I = nAev_d — current in terms of electron density n, wire area A and drift velocity v_d (surprisingly slow, ~mm/s).",
      formula: "I = n A e v_d",
    },
    shortQuestions: [
      { q: "Define one ampere.", a: "The current when one coulomb of charge flows through a conductor in one second." },
      { q: "In which direction does conventional current flow?", a: "From the positive to the negative terminal in the external circuit (opposite to electron flow)." },
    ],
  },
  {
    id: "ohms-law",
    name: "Ohm's Law",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Current Electricity",
    icon: "⚡",
    definition:
      "Ohm's law: the current flowing through a conductor is directly proportional to the potential difference across its ends, provided the temperature and other physical conditions remain constant. V = IR, where R is the resistance (ohm, Ω).",
    formulas: ["V = I R", "1 Ω = 1 V/A", "V–I graph of an ohmic conductor: straight line through the origin"],
    keywords: ["ohm", "ohm's law", "resistance", "potential difference", "voltage", "current", "VIR"],
    viz: "vi-graph",
    calculators: [
      {
        id: "ohm",
        name: "Ohm's law calculator (V = IR)",
        formula: "V = I × R",
        variables: [
          { sym: "V", name: "Potential difference", unit: "V", min: 0, max: 250, step: 0.5, default: 12 },
          { sym: "I", name: "Current", unit: "A", min: 0, max: 20, step: 0.1, default: 2, nonZero: true },
          { sym: "R", name: "Resistance", unit: "Ω", min: 0.5, max: 1000, step: 0.5, default: 6, nonZero: true },
        ],
        solve: {
          V: { rearranged: "V = I R", sub: "V = {I} × {R}", fn: (x) => x.I * x.R },
          I: { rearranged: "I = V / R", sub: "I = {V} ÷ {R}", fn: (x) => x.V / x.R },
          R: { rearranged: "R = V / I", sub: "R = {V} ÷ {I}", fn: (x) => x.V / x.I },
        },
        questions: [
          { target: "I", difficulty: "easy", text: "A potential difference of {V} is applied across a resistor of {R}. Calculate the current flowing through it.", ranges: { V: { min: 6, max: 24, step: 6 }, R: { min: 2, max: 12, step: 2 } } },
          { target: "R", difficulty: "medium", text: "A current of {I} flows through a conductor when the potential difference across it is {V}. Find its resistance.", ranges: { I: { min: 0.5, max: 5, step: 0.5 }, V: { min: 5, max: 30, step: 5 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using mA directly — convert milliamperes to amperes (÷1000) first.",
      "Forgetting the condition 'temperature remains constant' when stating the law.",
      "Assuming Ohm's law applies to all devices — a bulb's filament heats up, so its V–I graph curves.",
    ],
    icseTip:
      "The V–I graph for an ohmic conductor is a straight line through the origin; its slope gives the resistance. Drawing and reading this graph is a frequent exam task.",
    bridge: {
      title: "Resistivity & microscopic Ohm's law",
      text: "Class 12: R = ρL/A (resistivity ρ is a material property) and J = σE — Ohm's law at the microscopic level.",
      formula: "R = ρL/A",
    },
    shortQuestions: [
      { q: "State Ohm's law.", a: "At constant temperature, the current through a conductor is directly proportional to the potential difference across its ends: V = IR." },
      { q: "What does the slope of a V–I graph represent?", a: "The resistance of the conductor (V on y-axis, I on x-axis)." },
    ],
    assertionReason: [
      {
        assertion: "The V–I graph of a filament bulb is not a straight line.",
        reason: "The resistance of the filament increases as its temperature rises.",
        answer: "A",
        explanation: "Both true; heating changes R, so the bulb is non-ohmic and the graph bends.",
      },
    ],
  },
  {
    id: "resistance-combination",
    name: "Series & Parallel Resistances",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Current Electricity",
    icon: "🔗",
    definition:
      "In series, the same current flows through all resistors and resistances add: R = R₁ + R₂ + R₃. In parallel, the potential difference is the same across each and the reciprocals add: 1/R = 1/R₁ + 1/R₂ + 1/R₃ — the combined resistance is LESS than the smallest branch.",
    formulas: ["Series: R = R₁ + R₂ + R₃", "Parallel: 1/R = 1/R₁ + 1/R₂ + 1/R₃", "Two in parallel: R = R₁R₂/(R₁ + R₂)"],
    keywords: ["series", "parallel", "resistance", "combination", "equivalent resistance", "circuit"],
    viz: "series-circuit",
    calculators: [
      {
        id: "series",
        name: "Series combination (R = R₁ + R₂ + R₃)",
        formula: "R = R₁ + R₂ + R₃",
        variables: [
          { sym: "R", name: "Equivalent resistance", unit: "Ω", min: 0, max: 3000, step: 1, default: 60 },
          { sym: "R1", name: "Resistance R₁", unit: "Ω", min: 0, max: 1000, step: 1, default: 10 },
          { sym: "R2", name: "Resistance R₂", unit: "Ω", min: 0, max: 1000, step: 1, default: 20 },
          { sym: "R3", name: "Resistance R₃ (0 if absent)", unit: "Ω", min: 0, max: 1000, step: 1, default: 30 },
        ],
        solve: {
          R: { rearranged: "R = R₁ + R₂ + R₃", sub: "R = {R1} + {R2} + {R3}", fn: (x) => x.R1 + x.R2 + x.R3 },
        },
        questions: [
          { target: "R", difficulty: "easy", text: "Three resistors of {R1}, {R2} and {R3} are connected in series. Find the equivalent resistance.", ranges: { R1: { min: 2, max: 10, step: 2 }, R2: { min: 4, max: 20, step: 4 }, R3: { min: 6, max: 30, step: 6 } } },
        ],
      },
      {
        id: "parallel",
        name: "Parallel combination (1/R = 1/R₁ + 1/R₂ + 1/R₃)",
        formula: "1/R = 1/R₁ + 1/R₂ + 1/R₃",
        viz: "parallel-circuit",
        variables: [
          { sym: "R", name: "Equivalent resistance", unit: "Ω", min: 0, max: 1000, step: 0.1, default: 5.45 },
          { sym: "R1", name: "Resistance R₁", unit: "Ω", min: 0.5, max: 1000, step: 0.5, default: 10, nonZero: true },
          { sym: "R2", name: "Resistance R₂", unit: "Ω", min: 0.5, max: 1000, step: 0.5, default: 20, nonZero: true },
          { sym: "R3", name: "Resistance R₃", unit: "Ω", min: 0.5, max: 1000, step: 0.5, default: 30, nonZero: true },
        ],
        solve: {
          R: {
            rearranged: "R = 1 / (1/R₁ + 1/R₂ + 1/R₃)",
            sub: "1/R = 1/{R1} + 1/{R2} + 1/{R3}",
            fn: (x) => 1 / (1 / x.R1 + 1 / x.R2 + 1 / x.R3),
          },
        },
        note: "Check: the answer must be smaller than the smallest individual resistance.",
        questions: [
          { target: "R", difficulty: "medium", text: "Resistors of {R1}, {R2} and {R3} are connected in parallel. Calculate the equivalent resistance.", ranges: { R1: { min: 2, max: 6, step: 2 }, R2: { min: 3, max: 12, step: 3 }, R3: { min: 4, max: 12, step: 4 } } },
        ],
      },
    ],
    commonMistakes: [
      "Forgetting to take the reciprocal at the end of a parallel calculation — 1/R is not R!",
      "Getting a parallel answer LARGER than the smallest resistance — impossible; recheck.",
      "Assuming current divides equally in parallel branches — it divides inversely to resistance.",
    ],
    icseTip:
      "Household appliances are wired in parallel so each gets the full mains voltage and can be switched independently — a guaranteed reasoning question.",
    bridge: {
      title: "Kirchhoff's laws",
      text: "Class 12 generalises with Kirchhoff's junction rule (charge conservation) and loop rule (energy conservation), which handle circuits no series-parallel reduction can.",
    },
    shortQuestions: [
      { q: "Why are domestic appliances connected in parallel?", a: "Each appliance gets the full supply voltage and can operate/switch independently; if one fails, others keep working." },
      { q: "Two 4 Ω resistors are in parallel. What is the combined resistance?", a: "2 Ω (half of one resistor)." },
    ],
  },
  {
    id: "electric-power",
    name: "Electrical Power & Energy",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Electrical Power",
    icon: "💡",
    definition:
      "Electrical power is the rate at which electrical energy is consumed: P = VI = I²R = V²/R (watt). Electrical energy consumed E = P × t; the commercial unit is the kilowatt-hour: 1 kWh = 3.6 × 10⁶ J (one 'unit' on the electricity bill).",
    formulas: ["P = V I", "P = I² R", "P = V² / R", "E = P × t", "1 kWh = 3.6 × 10⁶ J"],
    keywords: ["power", "electrical energy", "watt", "kilowatt hour", "kwh", "unit", "bill"],
    calculators: [
      {
        id: "pvi",
        name: "Power calculator (P = VI)",
        formula: "P = V × I",
        variables: [
          { sym: "P", name: "Power", unit: "W", min: 0, max: 5000, step: 1, default: 60 },
          { sym: "V", name: "Potential difference", unit: "V", min: 0, max: 250, step: 1, default: 220, nonZero: true },
          { sym: "I", name: "Current", unit: "A", min: 0, max: 20, step: 0.05, default: 0.27, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = V I", sub: "P = {V} × {I}", fn: (x) => x.V * x.I },
          V: { rearranged: "V = P / I", sub: "V = {P} ÷ {I}", fn: (x) => x.P / x.I },
          I: { rearranged: "I = P / V", sub: "I = {P} ÷ {V}", fn: (x) => x.P / x.V },
        },
        questions: [
          { target: "I", difficulty: "medium", text: "An electric iron rated {P} works on a {V} supply. Calculate the current drawn.", ranges: { P: { min: 440, max: 2200, step: 440 }, V: { min: 220, max: 220, step: 1 } } },
        ],
      },
      {
        id: "pv2r",
        name: "Power from resistance (P = V²/R)",
        formula: "P = V² / R",
        variables: [
          { sym: "P", name: "Power", unit: "W", min: 0, max: 5000, step: 1, default: 484 },
          { sym: "V", name: "Potential difference", unit: "V", min: 0, max: 250, step: 1, default: 220, nonZero: true },
          { sym: "R", name: "Resistance", unit: "Ω", min: 0.5, max: 2000, step: 0.5, default: 100, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = V² / R", sub: "P = ({V})² ÷ {R}", fn: (x) => (x.V * x.V) / x.R },
          R: { rearranged: "R = V² / P", sub: "R = ({V})² ÷ {P}", fn: (x) => (x.V * x.V) / x.P, guard: (x) => (x.P === 0 ? "Power cannot be zero." : null) },
          V: { rearranged: "V = √(P R)", sub: "V = √({P} × {R})", fn: (x) => Math.sqrt(x.P * x.R) },
        },
        questions: [
          { target: "R", difficulty: "hard", text: "Find the resistance of the filament of a bulb rated {P} at {V}.", ranges: { P: { min: 40, max: 100, step: 20 }, V: { min: 220, max: 220, step: 1 } } },
        ],
      },
      {
        id: "energy-kwh",
        name: "Energy consumed (E = Pt)",
        formula: "E = P × t",
        variables: [
          { sym: "E", name: "Energy", unit: "kWh", min: 0, max: 500, step: 0.1, default: 9 },
          { sym: "P", name: "Power", unit: "kW", min: 0.01, max: 10, step: 0.01, default: 1.5, nonZero: true },
          { sym: "t", name: "Time", unit: "h", min: 0.5, max: 720, step: 0.5, default: 6, nonZero: true },
        ],
        solve: {
          E: { rearranged: "E = P t", sub: "E = {P} × {t}", fn: (x) => x.P * x.t },
          P: { rearranged: "P = E / t", sub: "P = {E} ÷ {t}", fn: (x) => x.E / x.t },
          t: { rearranged: "t = E / P", sub: "t = {E} ÷ {P}", fn: (x) => x.E / x.P },
        },
        note: "With P in kW and t in hours, E comes out directly in kWh — the 'units' on an electricity bill.",
        questions: [
          { target: "E", difficulty: "medium", text: "A {P} geyser runs for {t} every day. How much electrical energy (in kWh) does it consume in one day?", ranges: { P: { min: 1, max: 3, step: 0.5 }, t: { min: 1, max: 4, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Mixing W with kW when computing kWh — convert watts to kilowatts (÷1000).",
      "Using P = V²/R with the RATED voltage when the bulb runs at a different voltage.",
      "Forgetting 1 kWh = 3.6 × 10⁶ J in unit-conversion questions.",
    ],
    icseTip:
      "Bill questions: units consumed = kW × hours × days; cost = units × rate. Show each step separately for full marks.",
    bridge: {
      title: "EMF vs terminal voltage",
      text: "Class 12 adds internal resistance r: terminal voltage V = ε − Ir, so a battery delivers less than its EMF while supplying current.",
      formula: "V = ε − I r",
    },
    shortQuestions: [
      { q: "Define 1 kilowatt-hour.", a: "The energy consumed by a 1 kW appliance in 1 hour; 1 kWh = 3.6 × 10⁶ J." },
      { q: "A bulb is rated 60 W, 220 V. What does this mean?", a: "It consumes 60 J of electrical energy per second when operated at 220 V." },
    ],
  },
  {
    id: "heating-effect",
    name: "Heating Effect of Current",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Electrical Power",
    icon: "♨️",
    definition:
      "When current flows through a resistor, electrical energy is converted to heat (Joule heating). Heat produced H = I²Rt joules — Joule's law: H ∝ I², H ∝ R, and H ∝ t. This effect runs heaters, irons, fuses and filament bulbs.",
    formulas: ["H = I² R t", "H = V I t", "H = (V²/R) t"],
    keywords: ["heating effect", "joule", "I2Rt", "heater", "fuse", "nichrome"],
    calculators: [
      {
        id: "i2rt",
        name: "Heat produced (H = I²Rt)",
        formula: "H = I² R t",
        variables: [
          { sym: "H", name: "Heat produced", unit: "J", min: 0, max: 5000000, step: 10, default: 48000 },
          { sym: "I", name: "Current", unit: "A", min: 0.1, max: 20, step: 0.1, default: 2, nonZero: true },
          { sym: "R", name: "Resistance", unit: "Ω", min: 0.5, max: 2000, step: 0.5, default: 100, nonZero: true },
          { sym: "t", name: "Time", unit: "s", min: 1, max: 3600, step: 1, default: 120, nonZero: true },
        ],
        solve: {
          H: { rearranged: "H = I² R t", sub: "H = ({I})² × {R} × {t}", fn: (x) => x.I * x.I * x.R * x.t },
          R: { rearranged: "R = H / (I² t)", sub: "R = {H} ÷ (({I})² × {t})", fn: (x) => x.H / (x.I * x.I * x.t) },
          t: { rearranged: "t = H / (I² R)", sub: "t = {H} ÷ (({I})² × {R})", fn: (x) => x.H / (x.I * x.I * x.R) },
          I: { rearranged: "I = √(H / (R t))", sub: "I = √({H} ÷ ({R} × {t}))", fn: (x) => Math.sqrt(x.H / (x.R * x.t)) },
        },
        questions: [
          { target: "H", difficulty: "medium", text: "A current of {I} flows through a resistance of {R} for {t}. Calculate the heat produced.", ranges: { I: { min: 1, max: 5, step: 1 }, R: { min: 10, max: 50, step: 10 }, t: { min: 60, max: 300, step: 60 } } },
        ],
      },
    ],
    commonMistakes: [
      "Forgetting to square the current in H = I²Rt.",
      "Using time in minutes — convert to seconds for the answer in joules.",
      "Saying the fuse wire has high resistance only — it has high resistance AND low melting point.",
    ],
    icseTip:
      "Heater elements use nichrome (high resistivity, high melting point, doesn't oxidise); fuses use tin-lead alloy (low melting point) — pair each material with its reason.",
    bridge: {
      title: "Where the heat comes from",
      text: "Class 12: drifting electrons collide with lattice ions, transferring kinetic energy — Joule heating is unavoidable in any real conductor and sets transmission-line losses (P_loss = I²R).",
    },
    shortQuestions: [
      { q: "State Joule's law of heating.", a: "Heat produced in a conductor is directly proportional to I², to R, and to the time t: H = I²Rt." },
      { q: "Why are power transmission lines operated at high voltage?", a: "High V means low I for the same power, so I²R heat loss in the cables is greatly reduced." },
    ],
  },
  {
    id: "household-circuits",
    name: "Household Circuits & Fuse",
    level: "ICSE Class 10",
    topic: "electricity",
    chapter: "Household Circuits",
    icon: "🏠",
    definition:
      "Mains supply in India is 220 V AC, 50 Hz, wired with three wires: live (red/brown), neutral (black/light blue) and earth (green). Appliances connect in parallel; switches and fuses go in the LIVE wire. A fuse is a safety wire of low melting point that melts when current exceeds its rating. Earthing protects users from shock if the metal body becomes live.",
    formulas: ["Fuse rating: slightly greater than normal working current I = P/V", "Ring system & tree system of wiring"],
    keywords: ["household", "fuse", "earthing", "live wire", "neutral", "mcb", "switch", "fuse rating"],
    calculators: [
      {
        id: "fuse",
        name: "Fuse rating helper (I = P/V)",
        formula: "I = P / V",
        variables: [
          { sym: "I", name: "Working current", unit: "A", min: 0, max: 30, step: 0.05, default: 4.5 },
          { sym: "P", name: "Appliance power", unit: "W", min: 10, max: 5000, step: 10, default: 1000, nonZero: true },
          { sym: "V", name: "Supply voltage", unit: "V", min: 110, max: 250, step: 1, default: 220, nonZero: true },
        ],
        solve: {
          I: { rearranged: "I = P / V", sub: "I = {P} ÷ {V}", fn: (x) => x.P / x.V },
          P: { rearranged: "P = V × I", sub: "P = {V} × {I}", fn: (x) => x.V * x.I },
        },
        note: "Choose a fuse rated slightly ABOVE the working current — e.g. a 5 A fuse for a 4.5 A appliance.",
        questions: [
          { target: "I", difficulty: "medium", text: "An electric kettle is rated {P}, {V}. What current does it draw, and what fuse rating (5 A, 10 A or 15 A) is suitable?", ranges: { P: { min: 1100, max: 2200, step: 550 }, V: { min: 220, max: 220, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Putting the switch or fuse in the neutral wire — they must be in the LIVE wire.",
      "Choosing a fuse rated far above the appliance current — it would not protect the circuit.",
      "Confusing earthing (safety of user) with the fuse (safety of circuit/appliance).",
    ],
    icseTip:
      "Know the colour code (old and new), why the earth pin is longer and thicker in a 3-pin plug, and the difference between a fuse and an MCB.",
    bridge: {
      title: "AC supply",
      text: "Class 12: the 220 V mains is an RMS value of a sinusoidal AC (peak ≈ 311 V) at 50 Hz; V_rms = V₀/√2.",
      formula: "V_rms = V₀/√2",
    },
    shortQuestions: [
      { q: "In which wire are the switch and fuse connected, and why?", a: "In the live wire — so that when off/blown, the appliance is fully disconnected from the high potential." },
      { q: "What is the function of the earth wire?", a: "It carries leakage current from the metal body of an appliance to the earth, protecting the user from electric shock." },
    ],
  },
  {
    id: "magnetism",
    name: "Magnetism & Electromagnets",
    level: "ICSE Class 9",
    topic: "electricity",
    chapter: "Electricity and Magnetism",
    icon: "🧲",
    definition:
      "A magnet has two poles (N and S); like poles repel, unlike poles attract. Magnetic field lines emerge from N and enter S outside the magnet, never intersecting. A current-carrying coil with a soft-iron core is an electromagnet — its strength grows with current, number of turns and the core.",
    formulas: [
      "Field lines: N → S outside the magnet, never cross",
      "Electromagnet strength ∝ current, turns; soft iron core",
      "Right-hand thumb rule for field around a wire",
    ],
    keywords: ["magnet", "magnetic field", "electromagnet", "poles", "field lines", "solenoid"],
    commonMistakes: [
      "Drawing magnetic field lines that cross — they never intersect (a point can't have two field directions).",
      "Using steel for an electromagnet core — soft iron is used because it magnetises and demagnetises quickly.",
      "Saying repulsion and attraction both confirm a magnet — only REPULSION is the sure test.",
    ],
    icseTip:
      "Electromagnet vs permanent magnet comparisons (strength control, polarity reversal, uses in cranes/bells) are standard 3-mark questions.",
    bridge: {
      title: "Electromagnetic induction & AC",
      text: "Class 12: a changing magnetic flux induces an EMF (Faraday's law, ε = −dΦ/dt) — the principle of generators and transformers that power the grid.",
      formula: "ε = −dΦ/dt",
    },
    shortQuestions: [
      { q: "What is the surest test of magnetism?", a: "Repulsion — attraction can also occur with unmagnetised iron." },
      { q: "Why is soft iron used as the core of an electromagnet?", a: "It gains and loses magnetism quickly, making the electromagnet temporary and controllable." },
      { q: "State two ways to increase the strength of an electromagnet.", a: "Increase the current, or increase the number of turns of the coil." },
    ],
  },
];
