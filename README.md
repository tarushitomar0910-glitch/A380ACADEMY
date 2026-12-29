# A380 Academy

An interactive educational web application that teaches how the Airbus A380 flies and why its systems work — featuring a **3D Interactive Cockpit**, **structured Flight School curriculum**, **simplified 3D Flight Simulation**, **offline AI Flight Instructor (Tarushi)**, and a **persisted Student Dashboard**.

> **Educational Use Only:** A380 Academy is a simplified educational experience grounded in publicly available general aviation references. It does **not** reproduce real Airbus A380 operating procedures, checklists, limitations, or performance figures, and provides **no** flight qualification or certification.

---

## Core Modules

1. **Interactive 3D Cockpit (Priority Module)** — Built with React Three Fiber & Three.js. Orbit freely and jump between 8 camera presets (`Overview`, `Captain`, `First Officer`, `Glareshield`, `Main Panel`, `Throttle`, `Pedestal`, and `Overhead`). Click any screen, lever, or switch to inspect its purpose, underlying principle, live illustrative value, slang note, and a Tarushi tip. Includes a dedicated **Overhead Panel Explorer** synced live with the 3D switches and three flight-phase telemetry presets (`Gate / Ground`, `Final Approach`, `FL390 Cruise`).
2. **Flight School** — 6 ordered modules and 12 lessons covering A380 basics, aerodynamics, cockpit glass displays, fly-by-wire & aircraft systems, navigation/weather, and radio phraseology & CRM. Supports both **Free Navigation** and **Sequential Unlock** modes, a searchable **Glossary & Slang Drawer**, inline clickable slang chips, and instant-feedback knowledge checks.
3. **Flight Simulation** — Simplified 3D exterior A380 view with 4 virtual airports (`KBAY`, `EGTV`, `OMVT`, `RJVT`), adjustable weather (wind direction/speed, visibility, cloud density), camera modes (`Chase`, `Wing`, `Tower`, `Orbit`), keyboard & touch controls, and 4 guided single-concept scenarios (including *Crosswind Landing Basics*, *Engine-Out Glide Principles*, and *Energy Management / "Slam Dunk"*).
4. **AI Flight Instructor — Tarushi** — Warm, basketball-metaphor-loving conversational tutor running 100% offline from a structured knowledge base with progress awareness, embedded pop quizzes, and patient wrong-answer breakdowns.
5. **Student Dashboard** — Progress rings, module breakdown, quiz accuracy, unlockable achievement badges, and personal learning history persisted automatically in `localStorage`.

---

## Project Architecture

```text
src/
├── content/          # Shared educational content layer (lessons, glossary/slang, cockpit items, scenarios, achievements, public sources)
├── store/            # Pure testable progress reducer + React Context with localStorage persistence
├── components/       # Reusable UI primitives, layout shell, disclaimer banners, Tarushi avatar & slang chips
├── features/
│   ├── home/         # Briefing Room landing view
│   ├── cockpit/      # 3D flight deck scene, live CanvasTexture glass displays, camera rig, inspector card & Overhead Explorer
│   ├── flight-school/# Curriculum browser, lesson viewer, quizzes & glossary drawer
│   ├── simulation/   # Pure educational physics, 3D exterior A380 scene, HUD & guided scenarios
│   ├── instructor/   # Offline AI knowledge engine & conversational chat UI
│   └── dashboard/    # Progress rings, badges, quiz attempts & learning history
└── __tests__/        # Vitest unit tests (reducer, physics, instructor engine, content integrity)
```

---

## Setup, Run & Test

Requires **Node.js 18+** (tested on Node.js 26 LTS).

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check & build for production
npm run build

# Preview the production build locally
npm run preview

# Run unit tests
npm test
```

### Flight Simulator Controls
- **Pitch:** `S` / `↓` (nose up) and `W` / `↑` (nose down) — or on-screen buttons
- **Roll / Bank:** `A` / `←` (left) and `D` / `→` (right)
- **Throttle:** `E` / `=` (increase) and `Q` / `-` (decrease) — or slider
- **Flaps:** `F` (cycle `UP → CONF 1 → CONF 2/3 → FULL`)
- **Landing Gear:** `G` (toggle down/up)
- **Pause:** `Space`

---

## General Sources Cited

- **FAA Pilot’s Handbook of Aeronautical Knowledge (FAA-H-8083-25C)**
- **FAA Aeronautical Information Manual (AIM)**
- **SKYbrary Aviation Safety Knowledge Base (EUROCONTROL / ICAO / FSF)**
- **NASA Glenn Research Center — Beginner’s Guide to Aeronautics**
- **Airbus A380 Public Aircraft Characteristics & Press Information**
