import { Concept } from "../types";

export const LIGHT: Concept[] = [
  {
    id: "reflection",
    name: "Reflection & Plane Mirrors",
    level: "ICSE Class 9",
    topic: "light",
    chapter: "Reflection of Light",
    icon: "🪞",
    definition:
      "Light travels in straight lines (rectilinear propagation). When light bounces off a surface it is reflected. Laws of reflection: (1) angle of incidence = angle of reflection, (2) the incident ray, reflected ray and normal lie in the same plane. A plane mirror forms a virtual, erect, laterally inverted image, the same size as the object and as far behind the mirror as the object is in front.",
    formulas: [
      "∠i = ∠r",
      "Image distance behind mirror = object distance in front",
      "Minimum mirror length to see full image = half the person's height",
    ],
    keywords: ["reflection", "plane mirror", "laws of reflection", "lateral inversion", "virtual image"],
    commonMistakes: [
      "Measuring angles from the mirror surface instead of from the NORMAL.",
      "Saying a plane mirror image is 'inverted' — it is erect but laterally inverted (left-right swapped).",
      "Forgetting that a virtual image cannot be caught on a screen.",
    ],
    icseTip:
      "If a mirror is rotated by θ, the reflected ray rotates by 2θ — a favourite short numerical.",
    bridge: {
      title: "Wave picture of reflection",
      text: "Class 12 wave optics derives the law of reflection from Huygens' principle: every point on a wavefront acts as a secondary source.",
    },
    shortQuestions: [
      { q: "State the two laws of reflection.", a: "(1) ∠i = ∠r. (2) Incident ray, reflected ray and normal at the point of incidence lie in one plane." },
      { q: "What is lateral inversion?", a: "The left-right interchange of an object's image formed by a plane mirror." },
      { q: "A ray hits a plane mirror at 30° to the mirror surface. What is the angle of reflection?", a: "60° — angles are measured from the normal (90° − 30° = 60°)." },
    ],
  },
  {
    id: "mirror-formula",
    name: "Spherical Mirrors & Mirror Formula",
    level: "ICSE Class 9",
    topic: "light",
    chapter: "Reflection of Light",
    icon: "🥄",
    definition:
      "Concave and convex mirrors are spherical mirrors. Using the Cartesian sign convention (distances measured from the pole; against incident light = negative), the mirror formula relates focal length f, object distance u and image distance v: 1/f = 1/v + 1/u. Magnification m = −v/u. Also f = R/2.",
    formulas: ["1/f = 1/v + 1/u", "m = −v/u = height of image / height of object", "f = R/2"],
    keywords: ["mirror formula", "concave", "convex", "focal length", "magnification", "spherical mirror"],
    viz: "mirror-ray",
    calculators: [
      {
        id: "mirror",
        name: "Mirror formula (1/f = 1/v + 1/u)",
        formula: "1/f = 1/v + 1/u",
        variables: [
          { sym: "f", name: "Focal length", unit: "cm", min: -100, max: 100, step: 1, default: -10, nonZero: true },
          { sym: "u", name: "Object distance", unit: "cm", min: -200, max: -1, step: 1, default: -30, nonZero: true },
          { sym: "v", name: "Image distance", unit: "cm", min: -200, max: 200, step: 1, default: -15, nonZero: true },
        ],
        solve: {
          v: {
            rearranged: "v = u f / (u − f)",
            sub: "1/v = 1/{f} − 1/{u}  →  v = ({u} × {f}) ÷ ({u} − {f})",
            fn: (x) => (x.u * x.f) / (x.u - x.f),
            guard: (x) => (Math.abs(x.u - x.f) < 1e-9 ? "Object at the focus: reflected rays are parallel, image at infinity." : null),
          },
          u: {
            rearranged: "u = v f / (v − f)",
            sub: "1/u = 1/{f} − 1/{v}  →  u = ({v} × {f}) ÷ ({v} − {f})",
            fn: (x) => (x.v * x.f) / (x.v - x.f),
            guard: (x) => (Math.abs(x.v - x.f) < 1e-9 ? "Image at the focus corresponds to an object at infinity." : null),
          },
          f: {
            rearranged: "f = u v / (u + v)",
            sub: "1/f = 1/{v} + 1/{u}  →  f = ({u} × {v}) ÷ ({u} + {v})",
            fn: (x) => (x.u * x.v) / (x.u + x.v),
            guard: (x) => (Math.abs(x.u + x.v) < 1e-9 ? "u + v is zero — check the sign convention of your values." : null),
          },
        },
        note: "Cartesian sign convention: object distance u is negative (object left of mirror). Concave mirror: f negative. Convex mirror: f positive. A negative v means a real image in front of the mirror.",
        questions: [
          { target: "v", difficulty: "hard", text: "An object is placed {u} from a concave mirror of focal length {f} (Cartesian sign convention). Find the image distance and state its nature.", ranges: { u: { min: -60, max: -25, step: 5 }, f: { min: -20, max: -10, step: 5 } } },
        ],
      },
    ],
    commonMistakes: [
      "Ignoring the sign convention — u is negative for a real object; concave mirror f is negative.",
      "Using the lens formula (1/v − 1/u) for mirrors — mirrors use 1/v + 1/u.",
      "Forgetting f = R/2 when the radius of curvature is given.",
    ],
    icseTip:
      "Concave mirror uses: shaving mirror, dentist's mirror, torch reflector. Convex mirror: rear-view mirror (erect, diminished, wide field). State use + reason together.",
    bridge: {
      title: "Mirror formula by geometry",
      text: "Class 12 derives the mirror formula from similar triangles under the paraxial (small-angle) approximation, which is why it fails for wide mirrors.",
    },
    shortQuestions: [
      { q: "Which mirror is used as a car rear-view mirror and why?", a: "Convex mirror — it gives an erect, diminished image and a wider field of view." },
      { q: "What is the focal length of a mirror with radius of curvature 40 cm?", a: "f = R/2 = 20 cm." },
    ],
  },
  {
    id: "refraction",
    name: "Refraction & Refractive Index",
    level: "ICSE Class 10",
    topic: "light",
    chapter: "Refraction of Light",
    icon: "💠",
    definition:
      "Refraction is the bending of light when it passes from one transparent medium to another, caused by the change in its speed. Snell's law: sin i / sin r = constant = refractive index n (for the pair of media). Also n = speed of light in vacuum (or air) / speed of light in the medium.",
    formulas: ["n = sin i / sin r", "n = c / v", "n (glass) ≈ 1.5, n (water) ≈ 1.33"],
    keywords: ["refraction", "refractive index", "snell", "bending of light", "optical density"],
    calculators: [
      {
        id: "snell",
        name: "Snell's law (n = sin i / sin r)",
        formula: "n = sin i / sin r",
        variables: [
          { sym: "n", name: "Refractive index", unit: "", min: 1, max: 2.5, step: 0.01, default: 1.5 },
          { sym: "i", name: "Angle of incidence", unit: "°", min: 1, max: 89, step: 1, default: 45, nonZero: true },
          { sym: "r", name: "Angle of refraction", unit: "°", min: 1, max: 89, step: 1, default: 28, nonZero: true },
        ],
        solve: {
          n: {
            rearranged: "n = sin i / sin r",
            sub: "n = sin {i} ÷ sin {r}",
            fn: (x) => Math.sin((x.i * Math.PI) / 180) / Math.sin((x.r * Math.PI) / 180),
          },
          r: {
            rearranged: "sin r = sin i / n",
            sub: "sin r = sin {i} ÷ {n}",
            fn: (x) => (Math.asin(Math.sin((x.i * Math.PI) / 180) / x.n) * 180) / Math.PI,
            guard: (x) => (Math.sin((x.i * Math.PI) / 180) / x.n > 1 ? "sin r would exceed 1 — no refraction possible for these values." : null),
          },
          i: {
            rearranged: "sin i = n × sin r",
            sub: "sin i = {n} × sin {r}",
            fn: (x) => (Math.asin(x.n * Math.sin((x.r * Math.PI) / 180)) * 180) / Math.PI,
            guard: (x) => (x.n * Math.sin((x.r * Math.PI) / 180) > 1 ? "n × sin r exceeds 1 — total internal reflection occurs instead." : null),
          },
        },
        note: "Angles are measured from the normal. Light entering a denser medium bends TOWARDS the normal (r < i).",
        questions: [
          { target: "n", difficulty: "medium", text: "A ray of light passes from air into glass with angle of incidence {i} and angle of refraction {r}. Calculate the refractive index of glass.", ranges: { i: { min: 30, max: 60, step: 15 }, r: { min: 19, max: 35, step: 8 } } },
        ],
      },
      {
        id: "nspeed",
        name: "Refractive index from speed (n = c / v)",
        formula: "n = c / v",
        variables: [
          { sym: "n", name: "Refractive index", unit: "", min: 1, max: 2.5, step: 0.01, default: 1.5 },
          { sym: "c", name: "Speed of light in air", unit: "×10⁸ m/s", min: 3, max: 3, step: 0.1, default: 3, nonZero: true },
          { sym: "v", name: "Speed in medium", unit: "×10⁸ m/s", min: 1, max: 3, step: 0.05, default: 2, nonZero: true },
        ],
        solve: {
          n: { rearranged: "n = c / v", sub: "n = {c} ÷ {v}", fn: (x) => x.c / x.v },
          v: { rearranged: "v = c / n", sub: "v = {c} ÷ {n}", fn: (x) => x.c / x.n },
        },
        questions: [
          { target: "v", difficulty: "medium", text: "The refractive index of glass is {n}. If the speed of light in air is {c}, find the speed of light in glass.", ranges: { n: { min: 1.5, max: 1.5, step: 0.1 }, c: { min: 3, max: 3, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Measuring angles from the surface instead of the normal.",
      "Saying frequency changes on refraction — frequency stays the same; speed and wavelength change.",
      "Inverting the ratio: n (denser w.r.t. rarer) is sin i in the RARER medium over sin r in the denser.",
    ],
    icseTip:
      "Real-life effects to explain: a pencil appears bent in water, a pool looks shallower, stars twinkle — all due to refraction.",
    bridge: {
      title: "Why light bends",
      text: "Class 12: refraction follows from the change in wave speed (Huygens' construction). Refractive index also depends on wavelength — the origin of dispersion.",
    },
    shortQuestions: [
      { q: "Does the frequency of light change on refraction?", a: "No — frequency is unchanged; speed and wavelength change." },
      { q: "Why does a coin at the bottom of a water tank appear raised?", a: "Light from the coin bends away from the normal on leaving water, so the coin appears at a smaller (apparent) depth." },
    ],
  },
  {
    id: "total-internal-reflection",
    name: "Total Internal Reflection & Critical Angle",
    level: "ICSE Class 10",
    topic: "light",
    chapter: "Refraction of Light",
    icon: "💎",
    definition:
      "When light travels from a denser to a rarer medium at an angle of incidence greater than the critical angle C, it is completely reflected back into the denser medium — total internal reflection (TIR). At the critical angle, the refracted ray grazes the surface (r = 90°): sin C = 1/n.",
    formulas: ["sin C = 1 / n", "Conditions: denser → rarer AND i > C"],
    keywords: ["total internal reflection", "critical angle", "TIR", "optical fibre", "diamond", "prism"],
    calculators: [
      {
        id: "critical",
        name: "Critical angle (sin C = 1/n)",
        formula: "sin C = 1 / n",
        variables: [
          { sym: "C", name: "Critical angle", unit: "°", min: 1, max: 89, step: 0.5, default: 42 },
          { sym: "n", name: "Refractive index", unit: "", min: 1.01, max: 2.5, step: 0.01, default: 1.5, nonZero: true },
        ],
        solve: {
          C: { rearranged: "C = sin⁻¹(1/n)", sub: "C = sin⁻¹(1 ÷ {n})", fn: (x) => (Math.asin(1 / x.n) * 180) / Math.PI },
          n: { rearranged: "n = 1 / sin C", sub: "n = 1 ÷ sin {C}", fn: (x) => 1 / Math.sin((x.C * Math.PI) / 180) },
        },
        note: "Diamond's small critical angle (≈24°) traps light inside, making it sparkle.",
        questions: [
          { target: "C", difficulty: "medium", text: "The refractive index of a medium is {n}. Calculate its critical angle.", ranges: { n: { min: 1.33, max: 2, step: 0.17 } } },
        ],
      },
    ],
    commonMistakes: [
      "Applying TIR for light going from rarer to denser medium — TIR needs denser → rarer.",
      "Confusing critical angle (in the denser medium) with the angle of refraction.",
      "Saying a mirage is a reflection from water — it is TIR in hot, rarer air near the ground.",
    ],
    icseTip:
      "A 45°-45°-90° glass prism turns light through 90° or 180° by TIR (C for glass ≈ 42° < 45°) — used in periscopes and binoculars.",
    bridge: {
      title: "Optical fibres",
      text: "Class 12 covers optical fibres: light zig-zags along the core by repeated TIR, enabling endoscopy and high-speed internet.",
    },
    shortQuestions: [
      { q: "State two conditions for total internal reflection.", a: "(1) Light must travel from a denser to a rarer medium. (2) Angle of incidence must exceed the critical angle." },
      { q: "Why do diamonds sparkle?", a: "Their very small critical angle (~24°) causes repeated total internal reflection inside the stone." },
    ],
  },
  {
    id: "lens-formula",
    name: "Lenses, Lens Formula & Power",
    level: "ICSE Class 10",
    topic: "light",
    chapter: "Refraction through a Lens",
    icon: "🔍",
    definition:
      "A convex lens converges light; a concave lens diverges it. With the Cartesian sign convention (u negative for a real object; convex lens f positive, concave f negative), the lens formula is 1/f = 1/v − 1/u. Magnification m = v/u. Power of a lens P = 1/f (f in metres), measured in dioptre (D).",
    formulas: ["1/f = 1/v − 1/u", "m = v/u = height of image / height of object", "P = 1/f (f in m), unit: dioptre (D)"],
    keywords: ["lens", "lens formula", "convex", "concave", "power of lens", "dioptre", "magnification"],
    viz: "lens-ray",
    calculators: [
      {
        id: "lens",
        name: "Lens formula (1/f = 1/v − 1/u)",
        formula: "1/f = 1/v − 1/u",
        variables: [
          { sym: "f", name: "Focal length", unit: "cm", min: -100, max: 100, step: 1, default: 10, nonZero: true },
          { sym: "u", name: "Object distance", unit: "cm", min: -200, max: -1, step: 1, default: -30, nonZero: true },
          { sym: "v", name: "Image distance", unit: "cm", min: -200, max: 200, step: 1, default: 15, nonZero: true },
        ],
        solve: {
          v: {
            rearranged: "v = u f / (u + f)",
            sub: "1/v = 1/{f} + 1/{u}  →  v = ({u} × {f}) ÷ ({u} + {f})",
            fn: (x) => (x.u * x.f) / (x.u + x.f),
            guard: (x) => (Math.abs(x.u + x.f) < 1e-9 ? "Object at the focus: rays emerge parallel, image at infinity." : null),
          },
          u: {
            rearranged: "u = v f / (f − v)",
            sub: "1/u = 1/{v} − 1/{f}  →  u = ({v} × {f}) ÷ ({f} − {v})",
            fn: (x) => (x.v * x.f) / (x.f - x.v),
            guard: (x) => (Math.abs(x.f - x.v) < 1e-9 ? "Image at the focus corresponds to an object at infinity." : null),
          },
          f: {
            rearranged: "f = u v / (u − v)",
            sub: "1/f = 1/{v} − 1/{u}  →  f = ({u} × {v}) ÷ ({u} − {v})",
            fn: (x) => (x.u * x.v) / (x.u - x.v),
            guard: (x) => (Math.abs(x.u - x.v) < 1e-9 ? "u equals v — check the sign convention of your values." : null),
          },
        },
        note: "Cartesian sign convention: u is negative for a real object. Convex lens: f positive; concave lens: f negative. Positive v → real image on the far side; negative v → virtual image on the object's side.",
        questions: [
          { target: "v", difficulty: "hard", text: "An object is placed {u} from a convex lens of focal length {f} (Cartesian sign convention). Find the position of the image and state whether it is real or virtual.", ranges: { u: { min: -60, max: -15, step: 5 }, f: { min: 10, max: 20, step: 5 } } },
        ],
      },
      {
        id: "magnification",
        name: "Magnification (m = v/u)",
        formula: "m = v / u",
        variables: [
          { sym: "m", name: "Magnification", unit: "", min: -10, max: 10, step: 0.1, default: -0.5 },
          { sym: "v", name: "Image distance", unit: "cm", min: -200, max: 200, step: 1, default: 15, nonZero: true },
          { sym: "u", name: "Object distance", unit: "cm", min: -200, max: -1, step: 1, default: -30, nonZero: true },
        ],
        solve: {
          m: { rearranged: "m = v / u", sub: "m = {v} ÷ {u}", fn: (x) => x.v / x.u },
          v: { rearranged: "v = m × u", sub: "v = {m} × {u}", fn: (x) => x.m * x.u },
          u: { rearranged: "u = v / m", sub: "u = {v} ÷ {m}", fn: (x) => x.v / x.m, guard: (x) => (x.m === 0 ? "Magnification cannot be zero." : null) },
        },
        note: "For a lens, negative m means the image is inverted (real); positive m means erect (virtual).",
      },
      {
        id: "lens-power",
        name: "Power of a lens (P = 1/f)",
        formula: "P = 1 / f (f in metres)",
        variables: [
          { sym: "P", name: "Power", unit: "D", min: -20, max: 20, step: 0.25, default: 10 },
          { sym: "f", name: "Focal length", unit: "m", min: -2, max: 2, step: 0.05, default: 0.1, nonZero: true },
        ],
        solve: {
          P: { rearranged: "P = 1 / f", sub: "P = 1 ÷ {f}", fn: (x) => 1 / x.f },
          f: { rearranged: "f = 1 / P", sub: "f = 1 ÷ {P}", fn: (x) => 1 / x.P, guard: (x) => (x.P === 0 ? "Power cannot be zero." : null) },
        },
        note: "If f is given in cm, use P = 100/f(cm). Convex lens → positive power; concave lens → negative power.",
        questions: [
          { target: "P", difficulty: "easy", text: "Find the power of a convex lens of focal length {f}.", ranges: { f: { min: 0.1, max: 0.5, step: 0.1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Using the mirror formula (1/v + 1/u) for lenses — lenses use 1/v − 1/u.",
      "Forgetting to convert f to metres before finding power in dioptre.",
      "Ignoring signs: for a real object u is always negative in the Cartesian convention.",
      "Saying a concave lens can form a real image — it always forms a virtual, erect, diminished image.",
    ],
    icseTip:
      "Learn the convex-lens image table (object beyond 2F, at 2F, between F and 2F, at F, within F) with one ray diagram each — image position questions come every year.",
    bridge: {
      title: "Lens maker's formula",
      text: "Class 12: 1/f = (n − 1)(1/R₁ − 1/R₂) relates focal length to the lens surfaces and material. Combined lenses: P = P₁ + P₂.",
      formula: "1/f = (n − 1)(1/R₁ − 1/R₂)",
    },
    shortQuestions: [
      { q: "Define the power of a lens and state its unit.", a: "Power is the reciprocal of the focal length in metres, P = 1/f. Unit: dioptre (D)." },
      { q: "What kind of image does a concave lens always form?", a: "Virtual, erect and diminished, on the same side as the object." },
      { q: "Which lens is used to correct myopia (short-sightedness)?", a: "Concave (diverging) lens." },
    ],
  },
  {
    id: "dispersion",
    name: "Prism & Dispersion",
    level: "ICSE Class 10",
    topic: "light",
    chapter: "Spectrum",
    icon: "🌈",
    definition:
      "A prism splits white light into its seven constituent colours (VIBGYOR) because the refractive index of glass is different for each colour — violet bends most, red bends least. This splitting is dispersion, and the band of colours is a spectrum.",
    formulas: ["Deviation: violet > red (n_violet > n_red)", "Order: Violet, Indigo, Blue, Green, Yellow, Orange, Red"],
    keywords: ["dispersion", "prism", "spectrum", "vibgyor", "rainbow", "deviation"],
    commonMistakes: [
      "Saying red deviates the most — violet deviates the most, red the least.",
      "Thinking the prism 'adds' colours — it only separates colours already present in white light.",
    ],
    icseTip:
      "A rainbow is dispersion + total internal reflection + refraction in raindrops. Also know: scattering (blue sky) is a different phenomenon from dispersion.",
    bridge: {
      title: "Angle of deviation",
      text: "Class 12 measures dispersion by the prism formula n = sin((A + δm)/2) / sin(A/2), where δm is the minimum deviation.",
      formula: "n = sin((A+δm)/2) / sin(A/2)",
    },
    shortQuestions: [
      { q: "Which colour of white light deviates the most through a prism?", a: "Violet (it has the highest refractive index in glass)." },
      { q: "What is dispersion of light?", a: "The splitting of white light into its constituent colours on passing through a prism." },
    ],
  },
];
