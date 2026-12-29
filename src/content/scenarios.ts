import type { SimScenario, VirtualAirport } from '../types';

/**
 * Simplified virtual training airports inspired by real-world major hubs.
 * All geometry, headings, and elevations are simplified for education.
 */
export const VIRTUAL_AIRPORTS: VirtualAirport[] = [
  {
    id: 'bayshore',
    code: 'KBAY',
    name: 'Bayshore International (Virtual)',
    city: 'Pacific Coast Training Strip',
    runwayHeadingDeg: 270,
    runwayLengthM: 3600,
    elevationFt: 15,
    surfaceTint: '#1f2937',
    skyTint: '#102138',
    notes: 'Wide sea-level coastal strip ideal for calm landings and crosswind drills.',
  },
  {
    id: 'thames',
    code: 'EGTV',
    name: 'Thames Valley Hub (Virtual)',
    city: 'Northern Europe Training Strip',
    runwayHeadingDeg: 270,
    runwayLengthM: 3800,
    elevationFt: 85,
    surfaceTint: '#232c38',
    skyTint: '#172233',
    notes: 'Cool overcast training environment great for low-visibility instrument awareness.',
  },
  {
    id: 'dune',
    code: 'OMVT',
    name: 'Mirage Oasis Superhub (Virtual)',
    city: 'Desert Training Strip',
    runwayHeadingDeg: 300,
    runwayLengthM: 4000,
    elevationFt: 62,
    surfaceTint: '#36322d',
    skyTint: '#1b2436',
    notes: 'Long wide desert runway—plenty of margin for learning energy management.',
  },
  {
    id: 'sakura',
    code: 'RJVT',
    name: 'Harborview Field (Virtual)',
    city: 'East Asia Coastal Strip',
    runwayHeadingDeg: 340,
    runwayLengthM: 3400,
    elevationFt: 25,
    surfaceTint: '#1d2735',
    skyTint: '#0e1d33',
    notes: 'Breezy harbor strip designed for practicing crosswind crab angles.',
  },
];

/**
 * Fictional guided educational scenarios. Each teaches ONE core aviation concept
 * using simplified, illustrative flight physics. Never represents real Airbus SOP.
 */
export const SIM_SCENARIOS: SimScenario[] = [
  {
    id: 'stable-approach',
    title: 'Calm Approach & Greaser Basics',
    concept: 'Pitch, airspeed, flaps, and gentle flare near touchdown',
    difficulty: 'Beginner',
    airportId: 'bayshore',
    briefing:
      'Line up straight toward the virtual Bayshore runway in calm air. Keep the landing gear down, maintain a steady descent speed (~138–165 kt illustrative), and gently raise the nose before touchdown for a soft vertical speed.',
    tarushiCoachTip:
      'Easy rhythm! Keep the nose slightly up, ease throttle back as you cross the threshold, and give a gentle flare—let’s chase a swish of a greaser!',
    initialState: {
      x: 0,
      y: 230,
      z: -2400,
      airspeedKts: 150,
      headingDeg: 270,
      pitchDeg: -2,
      bankDeg: 0,
      throttle: 0.42,
      flaps: 2,
      gearDown: true,
      enginesActive: [true, true, true, true],
    },
    initialWeather: {
      windDirDeg: 270,
      windSpeedKts: 5,
      visibilityKm: 18,
      cloudDensity: 0.18,
    },
    objectives: [
      {
        id: 'gear-down',
        label: 'Keep landing gear down & locked',
        hint: 'Press G or use the Gear button before touchdown.',
        check: (s) => s.gearDown,
      },
      {
        id: 'align-center',
        label: 'Stay within 50 m of runway centerline for 3 s',
        hint: 'Use A/D or Left/Right buttons for gentle bank corrections.',
        check: (_s, _w, m) => m.alignedSeconds >= 3,
      },
      {
        id: 'touchdown',
        label: 'Touch down safely on the runway',
        hint: 'Aim for vertical speed softer than -600 fpm with wings nearly level.',
        check: (s) => s.onGround && !s.crashed,
      },
    ],
    debriefSuccess:
      'Smooth work! Notice how pitch controls your descent angle and thrust balances airspeed—two simple handles working together like a coordinated pick-and-roll.',
  },
  {
    id: 'crosswind-basics',
    title: 'Crosswind Landing Basics',
    concept: 'Crabbing into a crosswind to track the runway centerline',
    difficulty: 'Intermediate',
    airportId: 'sakura',
    briefing:
      'A brisk crosswind is blowing from the right side of the approach path. Without correction, the jet drifts left! Bank gently right to angle the nose slightly into the wind (a "crab angle") and track straight down the centerline.',
    tarushiCoachTip:
      'Time to play defense on this crosswind! Slide into the wind’s lane early so it doesn’t push you off the stripe, then level wings smoothly before touchdown.',
    initialState: {
      x: -35,
      y: 260,
      z: -2600,
      airspeedKts: 154,
      headingDeg: 270,
      pitchDeg: -2,
      bankDeg: 0,
      throttle: 0.48,
      flaps: 2,
      gearDown: true,
      enginesActive: [true, true, true, true],
    },
    initialWeather: {
      windDirDeg: 335,
      windSpeedKts: 22,
      visibilityKm: 14,
      cloudDensity: 0.35,
    },
    objectives: [
      {
        id: 'sense-wind',
        label: 'Maintain controlled airspeed (no stall warning)',
        hint: 'Keep airspeed above ~128 kt with modest throttle.',
        check: (s, _w, m) => !s.stallWarning && m.minAirspeedKts >= 118,
      },
      {
        id: 'crab-align',
        label: 'Track within 45 m of centerline for 4 s against crosswind',
        hint: 'Steer gently toward the crosswind direction to cancel drift.',
        check: (_s, _w, m) => m.alignedSeconds >= 4,
      },
      {
        id: 'safe-land',
        label: 'Complete a safe touchdown (wings under 12° bank)',
        hint: 'Level wings as you descend onto the pavement.',
        check: (s) => s.onGround && !s.crashed && Math.abs(s.bankDeg) <= 12,
      },
    ],
    debriefSuccess:
      'Awesome crosswind defense! You saw firsthand how wind velocity adds sideways motion to your ground track—heading and track are two different numbers in windy skies.',
  },
  {
    id: 'engine-out-glide',
    title: 'Engine-Out Glide Principles',
    concept: 'Trading altitude smoothly for airspeed and glide distance (illustrative)',
    difficulty: 'Challenge',
    airportId: 'dune',
    briefing:
      'Two illustrative outer engines are offline (simulated classroom scenario) while you glide down toward Mirage Oasis. Keep flaps retracted initially to maximize your lift-to-drag glide ratio, protect airspeed, and only add flaps and gear once the runway is assured.',
    tarushiCoachTip:
      'Deep breath, calm hands! Altitude is money in the bank—don’t throw it away early with extra drag. Stay sleek, guard your airspeed, and glide right to the threshold.',
    initialState: {
      x: 15,
      y: 440,
      z: -3800,
      airspeedKts: 195,
      headingDeg: 270,
      pitchDeg: -3,
      bankDeg: 0,
      throttle: 0.22,
      flaps: 0,
      gearDown: false,
      enginesActive: [false, true, true, false],
    },
    engineOutIndex: 0,
    initialWeather: {
      windDirDeg: 270,
      windSpeedKts: 6,
      visibilityKm: 20,
      cloudDensity: 0.1,
    },
    objectives: [
      {
        id: 'clean-glide',
        label: 'Hold a stable glide speed without stalling',
        hint: 'Keep nose slightly down (~-2° to -6°) so airspeed stays safely above stall.',
        check: (_s, _w, m) => m.stableGlideSeconds >= 4,
      },
      {
        id: 'drop-gear',
        label: 'Lower gear before touching down',
        hint: 'Once you are sure you can make the runway, press G for gear down!',
        check: (s) => s.gearDown,
      },
      {
        id: 'land-safe',
        label: 'Land safely on Mirage Oasis',
        hint: 'Smooth flare right above the runway to soften sink rate.',
        check: (s) => s.onGround && !s.crashed,
      },
    ],
    debriefSuccess:
      'Clutch energy management! A clean wing stretches your glide ratio dramatically—and dropping gear/flaps only when the runway is made keeps you in total control.',
  },
  {
    id: 'slam-dunk-energy',
    title: 'Energy Management ("Slam Dunk")',
    concept: 'Losing excess height and speed calmly before the threshold',
    difficulty: 'Intermediate',
    airportId: 'thames',
    briefing:
      'ATC cleared you down late—classic "slam dunk" setup! You start high and fast above the normal path. Pull throttle to idle, extend flaps progressively to add drag, keep your speed under control, and arrive stabilized on the runway.',
    tarushiCoachTip:
      'Remember our basketball slang: a slam dunk in an airliner means smooth discipline, NOT diving wild. Cut power, add a notch of flaps, and watch the energy bleed away cleanly.',
    initialState: {
      x: 0,
      y: 420,
      z: -2900,
      airspeedKts: 208,
      headingDeg: 270,
      pitchDeg: -4,
      bankDeg: 0,
      throttle: 0.65,
      flaps: 0,
      gearDown: false,
      enginesActive: [true, true, true, true],
    },
    initialWeather: {
      windDirDeg: 260,
      windSpeedKts: 10,
      visibilityKm: 9,
      cloudDensity: 0.55,
    },
    objectives: [
      {
        id: 'reduce-speed',
        label: 'Add flaps to help manage approach speed',
        hint: 'Press F to extend flaps (CONF 1, 2, or FULL).',
        check: (s) => s.flaps >= 2,
      },
      {
        id: 'gear-out',
        label: 'Extend landing gear for drag & touchdown',
        hint: 'Press G to lower landing gear.',
        check: (s) => s.gearDown,
      },
      {
        id: 'touchdown',
        label: 'Arrive stabilized and land safely',
        hint: 'Ease throttle back and gently flare to keep VS softer than -600 fpm.',
        check: (s) => s.onGround && !s.crashed,
      },
    ],
    debriefSuccess:
      ' textbook energy management! Getting high and fast is totally solvable when you trade excess thrust for drag early and stay ahead of the jet.',
  },
];

export const AIRPORT_BY_ID: Record<string, VirtualAirport> = Object.fromEntries(
  VIRTUAL_AIRPORTS.map((a) => [a.id, a]),
);
