# ⚛️ PhyGine — ICSE Physics Engine

**Interactive Physics Engine for ICSE Class 9–10** — a virtual physics lab + formula engine + visual simulator. Select a topic, drag sliders, and instantly see the formula, step-by-step calculation, final answer with units, live diagrams/graphs, common mistakes and ICSE exam tips.

## Run it

```bash
npm install
npm run dev       # development server
npm run build     # production build (output in dist/)
npm run preview   # serve the production build
```

Built with Vite + React + TypeScript. No backend needed — the built `dist/` folder is a static site (hash routing, so it works on GitHub Pages or any static host).

## What's inside

| Section | Concepts | Interactive tools |
|---|---|---|
| 🛞 Mechanics | 18 | speed, acceleration, equations of motion, force, weight, free fall, momentum, work-power-energy (4 calculators), machines (MA/VR/η), lever balance, moment of force, pressure (solid + liquid), density/RD, upthrust |
| 🌡️ Heat | 6 | temperature conversion (K/°F), Q = mcΔT, method of mixtures, latent heat Q = mL with heating curve |
| 🔍 Light | 6 | mirror formula, lens formula, magnification, power of lens, Snell's law, n = c/v, critical angle — with **live ray diagrams** (Cartesian sign convention) |
| 🔊 Sound | 4 | wave speed v = fλ, frequency-period, echo distance — with a live wave visualizer |
| ⚡ Electricity & Magnetism | 7 | Ohm's law with V–I graph, I = Q/t, series/parallel resistors with circuit diagrams, P = VI / V²/R, kWh energy, H = I²Rt, fuse rating helper |
| 🚀 Advanced Bridge | 6 | projectile motion, circular motion, SHM/pendulum, Coulomb's law, transformers, modern physics — hidden behind the Bridge toggle |

## Key features

- **Unit-aware solver** — pick any variable as the unknown; every result comes with deterministic *Given → Formula → Rearranged → Substitution → Answer* steps, exactly the layout ICSE examiners expect.
- **Live SVG diagrams** — distance–time and velocity–time graphs, V–I graph, ray diagrams for lenses and mirrors, circuit diagrams, lever, buoyancy, wave and heating-curve visualizers, all driven by the sliders in real time.
- **Practice mode** — generates ICSE-style numericals, very-short-answer and assertion–reason questions with full solutions and common-mistake warnings. Filter by topic, difficulty and question type.
- **Teacher mode** — seeded worksheet generator with a toggleable answer key and print/PDF export.
- **Advanced Bridge toggle** — Class 11–12 extensions ("Beyond ICSE") stay hidden by default so ICSE students aren't overwhelmed; every bridge item is clearly labelled.
- **Search** — find any formula or topic ("ohm's law", "lens formula", "torque", "buoyancy"…).
- **Dark/light mode**, mobile-responsive, blue/cyan science-lab theme.

## Architecture

```
src/
  types.ts            # Concept / Calculator / question-template data model
  data/               # the concept database — one file per topic
    mechanics.ts heat.ts light.ts sound.ts electricity.ts bridge.ts
  lib/
    solve.ts          # generic solver: solve any variable + build the steps
    practice.ts       # seeded ICSE-style question generator
    format.ts         # deterministic number/unit formatting
  components/
    CalculatorPanel   # sliders + solve-for + result + steps + live viz
    Viz               # all SVG graphs & diagrams
    Header, ConceptCard, QuestionCard
  pages/
    Home, TopicPage, ConceptPage, PracticePage, TeacherPage
```

**Adding a chapter is pure data**: append a `Concept` object (definition, formulas, variables with units and slider ranges, per-variable solve functions, question templates, mistakes, exam tip, bridge note) to a topic file — the calculator UI, steps, practice generator and search pick it up automatically.

## Accuracy conventions

- SI units throughout; commonly used ICSE values (g = 9.8/10 m/s², c(water) = 4200 J kg⁻¹ K⁻¹, L(ice) = 336000 J/kg, speed of sound 330 m/s).
- Optics follows the **Cartesian sign convention** (object distance negative; convex lens f positive, concave mirror f negative) and states it wherever signs matter.
- Class 11–12 formulas never leak into ICSE mode — they appear only in clearly marked "Beyond ICSE / Advanced Bridge" blocks.
