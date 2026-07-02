import { Concept } from "../types";

export const HEAT: Concept[] = [
  {
    id: "heat-temperature",
    name: "Heat & Temperature",
    level: "ICSE Class 9",
    topic: "heat",
    chapter: "Heat and Energy",
    icon: "🌡️",
    definition:
      "Heat is a form of energy that flows from a body at a higher temperature to one at a lower temperature (SI unit: joule). Temperature measures the degree of hotness of a body and decides the direction of heat flow (SI unit: kelvin).",
    formulas: ["Heat flows: higher temperature → lower temperature", "SI unit of heat: joule (J); 1 cal = 4.186 J"],
    keywords: ["heat", "temperature", "thermometer", "kelvin", "calorie"],
    commonMistakes: [
      "Using 'heat' and 'temperature' interchangeably — heat is energy, temperature is its intensity.",
      "Thinking a body at higher temperature must contain more heat — a bathtub of warm water holds more heat than a red-hot pin.",
    ],
    icseTip:
      "Heat flow depends on temperature difference, not on the amount of heat each body contains — state this clearly in reasoning answers.",
    bridge: {
      title: "Kinetic theory view",
      text: "Class 11: temperature measures the average kinetic energy of molecules; heat is energy in transit. Internal energy is the total molecular energy.",
    },
    shortQuestions: [
      { q: "State the SI unit of heat.", a: "joule (J)" },
      { q: "What decides the direction of flow of heat between two bodies?", a: "Temperature difference — heat flows from higher to lower temperature." },
    ],
  },
  {
    id: "temperature-conversion",
    name: "Temperature Scales & Conversion",
    level: "ICSE Class 9",
    topic: "heat",
    chapter: "Heat and Energy",
    icon: "🔁",
    definition:
      "Temperature is measured on the Celsius (°C), Fahrenheit (°F) and Kelvin (K) scales. Kelvin is the SI unit. Ice point: 0 °C = 32 °F = 273 K; steam point: 100 °C = 212 °F = 373 K.",
    formulas: ["K = °C + 273", "°F = (9/5)°C + 32", "°C = (5/9)(°F − 32)"],
    keywords: ["temperature", "celsius", "fahrenheit", "kelvin", "conversion", "scale"],
    calculators: [
      {
        id: "c-to-k",
        name: "Celsius ↔ Kelvin",
        formula: "K = °C + 273",
        variables: [
          { sym: "K", name: "Temperature in kelvin", unit: "K", min: 0, max: 500, step: 1, default: 300 },
          { sym: "C", name: "Temperature in Celsius", unit: "°C", min: -273, max: 200, step: 1, default: 27 },
        ],
        solve: {
          K: { rearranged: "K = °C + 273", sub: "K = {C} + 273", fn: (x) => x.C + 273 },
          C: { rearranged: "°C = K − 273", sub: "°C = {K} − 273", fn: (x) => x.K - 273 },
        },
        questions: [
          { target: "K", difficulty: "easy", text: "Convert {C} into kelvin.", ranges: { C: { min: 0, max: 100, step: 5 } } },
        ],
      },
      {
        id: "c-to-f",
        name: "Celsius ↔ Fahrenheit",
        formula: "°F = (9/5)°C + 32",
        variables: [
          { sym: "F", name: "Temperature in Fahrenheit", unit: "°F", min: -40, max: 400, step: 1, default: 98.6 },
          { sym: "C", name: "Temperature in Celsius", unit: "°C", min: -40, max: 200, step: 1, default: 37 },
        ],
        solve: {
          F: { rearranged: "°F = (9/5)°C + 32", sub: "°F = (9 ÷ 5) × {C} + 32", fn: (x) => (9 / 5) * x.C + 32 },
          C: { rearranged: "°C = (5/9)(°F − 32)", sub: "°C = (5 ÷ 9) × ({F} − 32)", fn: (x) => (5 / 9) * (x.F - 32) },
        },
        questions: [
          { target: "F", difficulty: "easy", text: "Normal body temperature is {C}. Express it in Fahrenheit.", ranges: { C: { min: 35, max: 40, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Adding 273 when converting K → °C instead of subtracting.",
      "Writing 'degree kelvin (°K)' — the kelvin has no degree symbol; write K.",
      "Applying 9/5 to the wrong scale when converting °F → °C.",
    ],
    icseTip:
      "−40° is the temperature where Celsius and Fahrenheit read the same — a favourite short question.",
    bridge: {
      title: "Absolute zero",
      text: "0 K (−273.15 °C) is absolute zero — molecular motion is minimum. Class 11 gas laws use kelvin exclusively: PV = nRT fails with °C.",
    },
    shortQuestions: [
      { q: "What is the boiling point of water on the Kelvin scale?", a: "373 K" },
      { q: "At what temperature do the Celsius and Fahrenheit scales show the same reading?", a: "−40° (i.e. −40 °C = −40 °F)." },
    ],
  },
  {
    id: "heat-energy",
    name: "Heat Energy & Specific Heat Capacity",
    level: "ICSE Class 10",
    topic: "heat",
    chapter: "Calorimetry",
    icon: "🔥",
    definition:
      "The heat energy gained or lost by a body when its temperature changes is Q = mcΔT, where c is the specific heat capacity — the heat required to raise the temperature of unit mass by 1 °C (or 1 K). SI unit of c: J/(kg·K). For water, c = 4200 J/(kg·K), unusually high.",
    formulas: ["Q = m c ΔT", "c (water) = 4200 J kg⁻¹ K⁻¹", "Heat capacity C' = mc (J/K)"],
    keywords: ["heat energy", "specific heat", "calorimetry", "mcΔT", "heat capacity", "specific heat capacity"],
    calculators: [
      {
        id: "mcdt",
        name: "Heat energy calculator (Q = mcΔT)",
        formula: "Q = m c ΔT",
        variables: [
          { sym: "Q", name: "Heat energy", unit: "J", min: 0, max: 5000000, step: 100, default: 84000 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.1, max: 50, step: 0.1, default: 2, nonZero: true },
          { sym: "c", name: "Specific heat capacity", unit: "J/(kg·K)", min: 100, max: 5000, step: 10, default: 4200, nonZero: true },
          { sym: "dT", name: "Temperature change (ΔT)", unit: "K", min: 0, max: 100, step: 1, default: 10, nonZero: true },
        ],
        solve: {
          Q: { rearranged: "Q = m c ΔT", sub: "Q = {m} × {c} × {dT}", fn: (x) => x.m * x.c * x.dT },
          m: { rearranged: "m = Q / (c ΔT)", sub: "m = {Q} ÷ ({c} × {dT})", fn: (x) => x.Q / (x.c * x.dT) },
          c: { rearranged: "c = Q / (m ΔT)", sub: "c = {Q} ÷ ({m} × {dT})", fn: (x) => x.Q / (x.m * x.dT) },
          dT: { rearranged: "ΔT = Q / (m c)", sub: "ΔT = {Q} ÷ ({m} × {c})", fn: (x) => x.Q / (x.m * x.c) },
        },
        note: "A temperature change of 1 °C equals a change of 1 K, so ΔT is the same on both scales.",
        questions: [
          { target: "Q", difficulty: "easy", text: "Calculate the heat energy required to raise the temperature of {m} of water by {dT}. Specific heat capacity of water c = {c}.", ranges: { m: { min: 1, max: 5, step: 1 }, dT: { min: 10, max: 60, step: 10 }, c: { min: 4200, max: 4200, step: 1 } } },
          { target: "c", difficulty: "hard", text: "{Q} of heat raises the temperature of {m} of a metal by {dT}. Find the specific heat capacity of the metal.", ranges: { Q: { min: 4000, max: 20000, step: 2000 }, m: { min: 1, max: 4, step: 1 }, dT: { min: 10, max: 40, step: 10 } } },
        ],
      },
      {
        id: "mixtures",
        name: "Method of mixtures (final temperature)",
        formula: "m₁c(θ₁ − θ) = m₂c(θ − θ₂)",
        variables: [
          { sym: "th", name: "Final temperature (θ)", unit: "°C", min: 0, max: 100, step: 0.5, default: 40 },
          { sym: "m1", name: "Mass of hot water", unit: "kg", min: 0.1, max: 20, step: 0.1, default: 1, nonZero: true },
          { sym: "t1", name: "Temp. of hot water (θ₁)", unit: "°C", min: 0, max: 100, step: 1, default: 80 },
          { sym: "m2", name: "Mass of cold water", unit: "kg", min: 0.1, max: 20, step: 0.1, default: 1, nonZero: true },
          { sym: "t2", name: "Temp. of cold water (θ₂)", unit: "°C", min: 0, max: 100, step: 1, default: 20 },
        ],
        solve: {
          th: {
            rearranged: "θ = (m₁θ₁ + m₂θ₂) / (m₁ + m₂)",
            sub: "θ = ({m1} × {t1} + {m2} × {t2}) ÷ ({m1} + {m2})",
            fn: (x) => (x.m1 * x.t1 + x.m2 * x.t2) / (x.m1 + x.m2),
            guard: (x) => (x.t1 < x.t2 ? "Hot water temperature θ₁ should be higher than cold water temperature θ₂." : null),
          },
        },
        note: "Assumes both liquids are water (same c) and no heat is lost to the surroundings — the principle of calorimetry: heat lost = heat gained.",
        questions: [
          { target: "th", difficulty: "hard", text: "{m1} of water at {t1} is mixed with {m2} of water at {t2}. Assuming no heat loss, find the final temperature of the mixture.", ranges: { m1: { min: 1, max: 3, step: 1 }, t1: { min: 60, max: 90, step: 10 }, m2: { min: 1, max: 3, step: 1 }, t2: { min: 10, max: 30, step: 10 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using mass in grams with c in J/(kg·K) — convert to kg first.",
      "Taking ΔT as the final temperature instead of the CHANGE in temperature.",
      "Forgetting that heat lost = heat gained in mixture problems (principle of calorimetry).",
    ],
    icseTip:
      "Water's high specific heat explains coastal climates, car radiators and hot water bottles — quote c = 4200 J/(kg·K) in such answers.",
    bridge: {
      title: "Molar heat capacities",
      text: "Class 11 thermodynamics introduces Cp and Cv for gases with Cp − Cv = R, and connects heat to internal energy via the first law: ΔQ = ΔU + ΔW.",
      formula: "ΔQ = ΔU + ΔW",
    },
    shortQuestions: [
      { q: "Define specific heat capacity.", a: "The heat energy required to raise the temperature of unit mass (1 kg) of a substance by 1 K (or 1 °C)." },
      { q: "Why is water used as a coolant in car radiators?", a: "Its high specific heat capacity lets it absorb a lot of heat with little rise in temperature." },
    ],
    assertionReason: [
      {
        assertion: "Water is used in hot water bottles for fomentation.",
        reason: "Water has a high specific heat capacity, so it releases a large amount of heat while cooling slowly.",
        answer: "A",
        explanation: "Both true, and the high specific heat capacity is exactly why water stays warm long.",
      },
    ],
  },
  {
    id: "latent-heat",
    name: "Change of State & Latent Heat",
    level: "ICSE Class 10",
    topic: "heat",
    chapter: "Calorimetry",
    icon: "🧊",
    definition:
      "During a change of state (melting, boiling), heat is absorbed or released WITHOUT change of temperature. This hidden heat is latent heat: Q = mL, where L is the specific latent heat. For ice, L(fusion) = 336000 J/kg; for steam, L(vaporisation) = 2260000 J/kg.",
    formulas: ["Q = m L", "L (ice) = 336 000 J/kg = 336 J/g", "L (steam) = 2 260 000 J/kg"],
    keywords: ["latent heat", "change of state", "melting", "boiling", "fusion", "vaporisation", "mL"],
    viz: "heating-curve",
    calculators: [
      {
        id: "ml",
        name: "Latent heat calculator (Q = mL)",
        formula: "Q = m L",
        variables: [
          { sym: "Q", name: "Heat energy", unit: "J", min: 0, max: 10000000, step: 100, default: 672000 },
          { sym: "m", name: "Mass", unit: "kg", min: 0.05, max: 20, step: 0.05, default: 2, nonZero: true },
          { sym: "L", name: "Specific latent heat", unit: "J/kg", min: 10000, max: 2500000, step: 1000, default: 336000, nonZero: true },
        ],
        solve: {
          Q: { rearranged: "Q = m L", sub: "Q = {m} × {L}", fn: (x) => x.m * x.L },
          m: { rearranged: "m = Q / L", sub: "m = {Q} ÷ {L}", fn: (x) => x.Q / x.L },
          L: { rearranged: "L = Q / m", sub: "L = {Q} ÷ {m}", fn: (x) => x.Q / x.m },
        },
        note: "Use L = 336000 J/kg for melting ice and L = 2260000 J/kg for boiling water.",
        questions: [
          { target: "Q", difficulty: "medium", text: "How much heat is required to melt {m} of ice at 0 °C? Specific latent heat of fusion of ice L = {L}.", ranges: { m: { min: 1, max: 5, step: 1 }, L: { min: 336000, max: 336000, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Adding a temperature change during melting/boiling — temperature stays CONSTANT during a change of state.",
      "Using the latent heat of steam for ice problems (or vice versa).",
      "Forgetting to add mcΔT stages when ice below 0 °C ends as water above 0 °C.",
    ],
    icseTip:
      "Why does steam at 100 °C scald more than water at 100 °C? Steam gives out an extra 2260 J per gram (latent heat) on condensing — a guaranteed exam favourite.",
    bridge: {
      title: "Phase diagrams",
      text: "Class 11 treats phase change with the concept of triple point and phase diagrams: at specific P-T combinations, solid, liquid and vapour coexist.",
    },
    shortQuestions: [
      { q: "Why does the temperature remain constant during melting?", a: "The heat supplied is used to break inter-molecular bonds (latent heat), not to increase kinetic energy of molecules." },
      { q: "State the specific latent heat of fusion of ice.", a: "336000 J/kg (336 J/g)." },
    ],
  },
  {
    id: "thermal-expansion",
    name: "Thermal Expansion",
    level: "ICSE Class 9",
    topic: "heat",
    chapter: "Heat and Energy",
    icon: "📐",
    definition:
      "Most substances expand on heating and contract on cooling. Solids show linear, superficial and cubical expansion; liquids and gases expand more than solids. Water is anomalous: it contracts from 0 °C to 4 °C and expands beyond 4 °C, so it has maximum density at 4 °C.",
    formulas: ["Gaps are left in rails/bridges to allow expansion", "Water: maximum density at 4 °C (anomalous expansion)"],
    keywords: ["expansion", "thermal", "anomalous", "water", "4 degrees", "bimetallic"],
    commonMistakes: [
      "Forgetting the anomalous expansion of water between 0 °C and 4 °C.",
      "Saying telegraph wires are given slack for 'strength' — it is to allow for contraction in winter.",
    ],
    icseTip:
      "The 4 °C anomaly explains why lakes freeze from the top and fish survive below the ice — a classic 3-mark answer.",
    bridge: {
      title: "Expansion coefficients",
      text: "Class 11 quantifies expansion: ΔL = LαΔT (linear), ΔV = VγΔT (cubical), with γ ≈ 3α for isotropic solids.",
      formula: "ΔL = L α ΔT",
    },
    shortQuestions: [
      { q: "At what temperature is the density of water maximum?", a: "4 °C" },
      { q: "Why are small gaps left between railway tracks?", a: "To allow the rails to expand in summer without bending." },
    ],
  },
  {
    id: "heat-transfer",
    name: "Conduction, Convection & Radiation",
    level: "ICSE Class 9",
    topic: "heat",
    chapter: "Transfer of Heat",
    icon: "☀️",
    definition:
      "Heat is transferred in three ways: conduction (through solids, particle-to-particle, no bulk movement), convection (in liquids and gases by actual movement of the medium) and radiation (electromagnetic waves — needs no medium).",
    formulas: [
      "Conduction: solids, no movement of medium",
      "Convection: fluids, medium moves",
      "Radiation: no medium needed (e.g. sun → earth)",
    ],
    keywords: ["conduction", "convection", "radiation", "heat transfer", "thermos", "sea breeze"],
    commonMistakes: [
      "Saying heat from the sun reaches us by convection — space has no medium; it is radiation.",
      "Forgetting that convection cannot occur in solids.",
      "Black surfaces: good absorbers AND good emitters — students often say absorber only.",
    ],
    icseTip:
      "The thermos flask question tests all three: vacuum stops conduction & convection, silvered walls stop radiation.",
    bridge: {
      title: "Thermal conductivity",
      text: "Class 11: rate of conduction Q/t = kAΔT/L, defining thermal conductivity k. Stefan's law (E ∝ T⁴) quantifies radiation.",
      formula: "Q/t = k A ΔT / L",
    },
    shortQuestions: [
      { q: "By which process does heat from the sun reach the earth?", a: "Radiation — it needs no material medium." },
      { q: "Why are cooking pans given copper bottoms?", a: "Copper is an excellent conductor, so heat spreads quickly and evenly." },
    ],
  },
];
