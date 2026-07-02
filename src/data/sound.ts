import { Concept } from "../types";

export const SOUND: Concept[] = [
  {
    id: "sound-waves",
    name: "Sound Waves & Wave Terms",
    level: "ICSE Class 9",
    topic: "sound",
    chapter: "Sound",
    icon: "🎵",
    definition:
      "Sound is produced by vibrating bodies and travels as longitudinal waves through a material medium (it cannot travel through vacuum). Key wave terms: amplitude (maximum displacement), frequency f (vibrations per second, in hertz), time period T (time for one vibration), wavelength λ (distance between consecutive compressions).",
    formulas: ["f = 1 / T", "v = f λ", "Audible range: 20 Hz – 20 000 Hz"],
    keywords: ["sound", "wave", "amplitude", "frequency", "wavelength", "time period", "longitudinal", "hertz"],
    viz: "wave",
    calculators: [
      {
        id: "freq-period",
        name: "Frequency–period calculator (f = 1/T)",
        formula: "f = 1 / T",
        variables: [
          { sym: "f", name: "Frequency", unit: "Hz", min: 1, max: 2000, step: 1, default: 100 },
          { sym: "T", name: "Time period", unit: "s", min: 0.0005, max: 1, step: 0.0005, default: 0.01, nonZero: true },
        ],
        solve: {
          f: { rearranged: "f = 1 / T", sub: "f = 1 ÷ {T}", fn: (x) => 1 / x.T },
          T: { rearranged: "T = 1 / f", sub: "T = 1 ÷ {f}", fn: (x) => 1 / x.f, guard: (x) => (x.f === 0 ? "Frequency cannot be zero." : null) },
        },
        questions: [
          { target: "f", difficulty: "easy", text: "The time period of a vibrating body is {T}. Calculate its frequency.", ranges: { T: { min: 0.005, max: 0.05, step: 0.005 } } },
        ],
      },
    ],
    commonMistakes: [
      "Saying sound can travel through vacuum — it needs a material medium (the bell-jar experiment proves this).",
      "Confusing frequency (Hz) with time period (s) — they are reciprocals.",
      "Calling sound a transverse wave — in air it is longitudinal (compressions and rarefactions).",
    ],
    icseTip:
      "Loudness depends on amplitude, pitch depends on frequency, and quality (timbre) distinguishes two sounds of the same pitch and loudness — memorise this trio.",
    bridge: {
      title: "Wave equation",
      text: "Class 11 describes a wave as y = A sin(ωt − kx) with ω = 2πf and k = 2π/λ, and derives v = fλ from these definitions.",
      formula: "y = A sin(ωt − kx)",
    },
    shortQuestions: [
      { q: "What type of wave is sound in air?", a: "Longitudinal wave (compressions and rarefactions)." },
      { q: "State the audible range of frequencies for humans.", a: "20 Hz to 20 000 Hz (20 kHz)." },
      { q: "On what factor does the pitch of sound depend?", a: "Frequency — higher frequency means higher pitch." },
    ],
    assertionReason: [
      {
        assertion: "An astronaut on the moon cannot hear his companion directly.",
        reason: "Sound waves need a material medium to travel, and the moon has no atmosphere.",
        answer: "A",
        explanation: "Both true; the absence of a medium is exactly why sound cannot propagate on the moon.",
      },
    ],
  },
  {
    id: "wave-speed",
    name: "Speed of Sound & Wave Speed",
    level: "ICSE Class 9",
    topic: "sound",
    chapter: "Sound",
    icon: "💨",
    definition:
      "The speed of a wave equals frequency times wavelength: v = fλ. Speed of sound in air ≈ 330–340 m/s at ordinary temperature; it is faster in liquids and fastest in solids. Speed increases with temperature and humidity.",
    formulas: ["v = f λ", "v (air) ≈ 330 m/s, v (water) ≈ 1450 m/s, v (steel) ≈ 5000 m/s"],
    keywords: ["wave speed", "speed of sound", "v=f lambda", "wavelength", "frequency"],
    viz: "wave",
    calculators: [
      {
        id: "wave-speed",
        name: "Wave speed calculator (v = fλ)",
        formula: "v = f × λ",
        variables: [
          { sym: "v", name: "Wave speed", unit: "m/s", min: 0, max: 6000, step: 5, default: 330 },
          { sym: "f", name: "Frequency", unit: "Hz", min: 1, max: 5000, step: 1, default: 660, nonZero: true },
          { sym: "l", name: "Wavelength (λ)", unit: "m", min: 0.01, max: 20, step: 0.01, default: 0.5, nonZero: true },
        ],
        solve: {
          v: { rearranged: "v = f λ", sub: "v = {f} × {l}", fn: (x) => x.f * x.l },
          f: { rearranged: "f = v / λ", sub: "f = {v} ÷ {l}", fn: (x) => x.v / x.l },
          l: { rearranged: "λ = v / f", sub: "λ = {v} ÷ {f}", fn: (x) => x.v / x.f },
        },
        questions: [
          { target: "v", difficulty: "easy", text: "A sound wave has a frequency of {f} and wavelength {l}. Calculate the speed of the wave.", ranges: { f: { min: 100, max: 1000, step: 100 }, l: { min: 0.2, max: 2, step: 0.2 } } },
          { target: "l", difficulty: "medium", text: "The speed of sound in air is {v}. Find the wavelength of a note of frequency {f}.", ranges: { v: { min: 330, max: 340, step: 10 }, f: { min: 110, max: 660, step: 110 } } },
        ],
      },
    ],
    commonMistakes: [
      "Thinking speed of sound depends on frequency or loudness — in a given medium it is constant.",
      "Using km with Hz — keep wavelength in metres.",
      "Forgetting that sound travels FASTER in solids than in air (light behaves oppositely to expectations here).",
    ],
    icseTip:
      "Why do we see lightning before hearing thunder? Light travels ~10⁶ times faster than sound — quote both speeds (3 × 10⁸ m/s vs ~330 m/s).",
    bridge: {
      title: "What sets the speed",
      text: "Class 11: v = √(E/ρ) — wave speed depends on the medium's elasticity and density. For air, Laplace's correction gives v = √(γP/ρ).",
      formula: "v = √(E/ρ)",
    },
    shortQuestions: [
      { q: "How does the speed of sound change with temperature?", a: "It increases with temperature (about 0.6 m/s per °C in air)." },
      { q: "In which medium does sound travel fastest — air, water or steel?", a: "Steel (solids transmit sound fastest)." },
    ],
  },
  {
    id: "echo",
    name: "Echo & Reflection of Sound",
    level: "ICSE Class 9",
    topic: "sound",
    chapter: "Sound",
    icon: "🏔️",
    definition:
      "An echo is the repetition of sound heard after reflection from a distant obstacle. Since the sound travels to the obstacle and back, the distance of the obstacle d = (v × t) / 2. To hear a distinct echo, the reflecting surface must be at least 17 m away (persistence of hearing = 0.1 s).",
    formulas: ["d = v t / 2", "Minimum distance for an echo ≈ 17 m (in air)", "SONAR: depth = v(water) × t / 2"],
    keywords: ["echo", "reflection of sound", "sonar", "distance", "obstacle"],
    calculators: [
      {
        id: "echo",
        name: "Echo distance calculator (d = vt/2)",
        formula: "d = v × t / 2",
        variables: [
          { sym: "d", name: "Distance of obstacle", unit: "m", min: 17, max: 5000, step: 1, default: 330 },
          { sym: "v", name: "Speed of sound", unit: "m/s", min: 100, max: 6000, step: 5, default: 330, nonZero: true },
          { sym: "t", name: "Time for echo", unit: "s", min: 0.1, max: 20, step: 0.1, default: 2, nonZero: true },
        ],
        solve: {
          d: { rearranged: "d = v t / 2", sub: "d = ({v} × {t}) ÷ 2", fn: (x) => (x.v * x.t) / 2 },
          v: { rearranged: "v = 2d / t", sub: "v = (2 × {d}) ÷ {t}", fn: (x) => (2 * x.d) / x.t },
          t: { rearranged: "t = 2d / v", sub: "t = (2 × {d}) ÷ {v}", fn: (x) => (2 * x.d) / x.v },
        },
        note: "The factor 2 appears because sound travels to the obstacle AND back.",
        questions: [
          { target: "d", difficulty: "easy", text: "A person hears an echo {t} after shouting towards a cliff. If the speed of sound is {v}, how far is the cliff?", ranges: { t: { min: 1, max: 4, step: 1 }, v: { min: 330, max: 340, step: 10 } } },
          { target: "v", difficulty: "medium", text: "A sound reflected from a wall {d} away returns in {t}. Calculate the speed of sound.", ranges: { d: { min: 170, max: 680, step: 170 }, t: { min: 1, max: 4, step: 1 } } },
        ],
      },
    ],
    commonMistakes: [
      "Forgetting to divide by 2 — the sound covers TWICE the distance of the obstacle.",
      "Ignoring the minimum 17 m condition when asked why no echo is heard in small rooms.",
    ],
    icseTip:
      "SONAR and bat navigation are the standard applications; ultrasound (f > 20 kHz) is used because it penetrates water and reflects well.",
    bridge: {
      title: "Doppler effect",
      text: "Class 11 adds motion: when source or listener moves, the observed frequency shifts (Doppler effect) — the basis of radar speed guns and redshift in astronomy.",
    },
    shortQuestions: [
      { q: "Why must a reflecting surface be at least 17 m away to hear an echo?", a: "Sound must take ≥ 0.1 s (persistence of hearing) for the round trip: d = 330 × 0.1 / 2 ≈ 17 m." },
      { q: "What is SONAR used for?", a: "Measuring depth of the sea / locating underwater objects using reflected ultrasound." },
    ],
  },
  {
    id: "resonance",
    name: "Natural Vibrations & Resonance",
    level: "ICSE Class 10",
    topic: "sound",
    chapter: "Sound",
    icon: "🎸",
    definition:
      "A body vibrating freely does so at its natural frequency. Resonance occurs when a body is driven by a periodic force whose frequency equals the body's natural frequency — the amplitude of vibration becomes very large. Examples: a tuning fork setting an identical fork vibrating, soldiers breaking step on bridges.",
    formulas: ["Resonance: driving frequency = natural frequency", "Loudness ∝ (amplitude)²"],
    keywords: ["resonance", "natural frequency", "forced vibration", "damped", "tuning fork"],
    commonMistakes: [
      "Confusing forced vibrations (any driving frequency) with resonance (matching frequency, large amplitude).",
      "Saying loudness depends on frequency — loudness depends on amplitude; pitch depends on frequency.",
    ],
    icseTip:
      "Know the four vibration types — free, damped, forced, resonant — with one example each; a table question appears frequently.",
    bridge: {
      title: "SHM and resonance",
      text: "Class 11 models vibrations as simple harmonic motion (a = −ω²x). Resonance curves show amplitude peaking sharply when driving frequency ≈ ω/2π.",
      formula: "a = −ω²x",
    },
    shortQuestions: [
      { q: "What is resonance?", a: "The phenomenon in which a body vibrates with large amplitude when the driving frequency equals its natural frequency." },
      { q: "Why are soldiers asked to break step while crossing a suspension bridge?", a: "To avoid resonance — if their marching frequency matched the bridge's natural frequency, dangerous large-amplitude vibrations could result." },
    ],
  },
];
