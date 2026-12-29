import type { CurriculumModule, Lesson } from '../types';

/**
 * Structured Flight School Curriculum:
 * 6 modules, 12 focused, approachable lessons.
 * Every technical figure marked illustrative is grounded in public general
 * aviation references (FAA PHAK, AIM, NASA, SKYbrary, public Airbus data).
 */
export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'intro',
    order: 1,
    title: 'Meet the A380 ("Super")',
    shortTitle: 'A380 Intro',
    description: 'Why the world’s largest passenger airliner looks, lifts, and sounds the way it does.',
    icon: 'Plane',
    accent: 'amber',
  },
  {
    id: 'aero',
    order: 2,
    title: 'Aerodynamics & Flight Principles',
    shortTitle: 'Aerodynamics',
    description: 'Lift, drag, stalls, wake turbulence, and how giant wings glide surprisingly far.',
    icon: 'Wind',
    accent: 'cyan',
  },
  {
    id: 'instruments',
    order: 3,
    title: 'Cockpit Instrumentation',
    shortTitle: 'Instruments',
    description: 'Reading the PFD, ND, ECAM/EWD, and standby glass displays without getting overwhelmed.',
    icon: 'Gauge',
    accent: 'cyan',
  },
  {
    id: 'systems',
    order: 4,
    title: 'Systems & Automation',
    shortTitle: 'Systems',
    description: 'Fly-by-wire sidesticks, four high-bypass engines, hydraulics, APU, and electrical backups.',
    icon: 'Cpu',
    accent: 'green',
  },
  {
    id: 'nav-met',
    order: 5,
    title: 'Navigation & Meteorology',
    shortTitle: 'Nav & Weather',
    description: 'QNH pressure settings, METAR basics, crosswinds, and planning around weather.',
    icon: 'Compass',
    accent: 'green',
  },
  {
    id: 'radio-slang',
    order: 6,
    title: 'Terminology, Radio & CRM',
    shortTitle: 'Radio & Slang',
    description: 'Speaking clearly with ATC, mastering crew teamwork, and fluent pilot slang.',
    icon: 'Radio',
    accent: 'amber',
  },
];

export const LESSONS: Lesson[] = [
  /* ── MODULE 1: A380 INTRO ── */
  {
    id: 'intro-1',
    moduleId: 'intro',
    order: 1,
    title: 'Why the A380 Is a "Super"',
    subtitle: 'Full double-deck scale, four engines, and why wake categories matter',
    estimatedMinutes: 5,
    summary:
      'Explore the A380’s headline design choices using public aircraft data and learn why air traffic controllers call it "Super" instead of just "Heavy."',
    keyTermIds: ['heavy', 'pax', 'wake-turbulence'],
    tarushiIntro:
      'Welcome to Flight School! We’re starting with the undisputed heavyweight champ of the passenger skies—the Airbus A380. Ready to see why this double-deck legend earned its own radio callsign?',
    tarushiOutro:
      'Boom—first lesson in the books! You already know more about wake categories than half the airport coffee line.',
    sections: [
      {
        heading: 'A Flying Two-Story Arena',
        body: [
          'The Airbus A380 is unique among commercial jets because its full-length twin decks span almost the entire fuselage—not just a forward hump. In typical airline layouts it comfortably carries around 500 to 550 pax (passengers), though exact seat counts vary wildly by airline.',
          'All that space also means massive fuel tanks inside the wings, allowing long intercontinental hops without refueling stops.',
        ],
        specs: [
          { label: 'Wingspan', value: '~79.8 m (262 ft)', illustrative: true },
          { label: 'Length', value: '~72.7 m (239 ft)', illustrative: true },
          { label: 'Engines', value: '4 high-bypass turbofans', illustrative: false },
          { label: 'Typical Pax Layout', value: '~500–550 passengers', illustrative: true },
        ],
      },
      {
        heading: 'Beyond "Heavy": Enter the "Super"',
        body: [
          'You’ll hear pilots on radio frequencies append the word "heavy" after large airliner callsigns—meaning the jet’s high takeoff weight generates stronger swirling wingtip vortices (wake turbulence).',
          'Because the A380 sits well above ordinary widebodies in maximum takeoff weight, aviation regulators gave it its own distinct wake class: "Super." Trailing aircraft receive extra spacing behind it so they stay in smooth air.',
        ],
        callout: {
          label: 'Slang in Context — Heavy & Pax',
          text: '"Heavy" flags a large wake-producing weight class on the radio (the A380 goes one step bigger: "Super"). "Pax" is universal airline shorthand for passengers.',
          tone: 'slang',
        },
      },
    ],
    quiz: [
      {
        id: 'q-intro-1-a',
        prompt: 'Why does an A380 append "Super" to its ATC radio callsign?',
        options: [
          'It flies faster than the speed of sound',
          'Its size and weight create stronger wake turbulence, requiring extra spacing behind it',
          'It is allowed to skip airport landing clearances',
          'It only carries VIP passengers',
        ],
        correctIndex: 1,
        explanation:
          'Heavier aircraft displace more air to generate lift, producing stronger wingtip vortices. The "Super" tag warns ATC and nearby pilots to maintain extra separation.',
        tarushiWrongHint:
          'No shortcuts or supersonic tricks here! Think about the swirling wake a giant double-deck wing leaves behind for the smaller jet following it.',
      },
      {
        id: 'q-intro-1-b',
        prompt: 'What does "pax" mean on an airline dispatch sheet?',
        options: [
          'Cabin air-conditioning packs',
          'Passengers',
          'Auxiliary power units',
          'Pilot rest bunks',
        ],
        correctIndex: 1,
        explanation: '"Pax" is everyday aviation shorthand for passengers.',
        tarushiWrongHint:
          'Easy one to mix up with "packs" (air conditioning)! "Pax" with an X always counts the people sitting in the cabin.',
      },
    ],
    sourceIds: ['airbus_public', 'faa_aim'],
  },
  {
    id: 'intro-2',
    moduleId: 'intro',
    order: 2,
    title: 'Walkaround: Exterior Clues & "Dog-Houses"',
    subtitle: 'Wings, winglets, 22 wheels, and those sneaky aerodynamic fairings',
    estimatedMinutes: 4,
    summary:
      'Learn what each major exterior feature on the A380 actually does—from the massive swept wing to the streamlined blisters aviation crews call "dog-houses."',
    keyTermIds: ['dog-house', 'high-bypass'],
    tarushiIntro:
      'Before we hop into the flight deck, let’s do a quick visual walkaround. Every curve and bump on an airliner is there for a physics reason—even the funny-looking ones.',
    tarushiOutro:
      'Sharp eyes! Next time you wait at a boarding gate, you’ll spot every fairing and winglet like a pro.',
    sections: [
      {
        heading: 'Built to Share the Weight',
        body: [
          'Standing next to an A380 wing is humbling—it’s swept back for efficient high-subsonic cruise and topped with small wingtip fences that tame drag-causing wingtip vortices.',
          'Underneath sit 22 wheels spread across nose, wing, and body landing gear assemblies so the aircraft distributes its mass gently across ordinary airport pavement.',
        ],
      },
      {
        heading: 'What’s a "Dog-House"?',
        body: [
          'Look closely at the roof or wings of modern jets and you’ll see tidy aerodynamic blisters covering satellite antennas, flap-track actuators, or sensor hardware. Crew slang playfully calls these streamlined humps a "dog-house" because they look like tiny shed roofs.',
          'You’ll also hear test engineers use "dog-house plot" to describe a performance chart envelope shaped like a peaked roof. Context always tells you which one someone means!',
        ],
        callout: {
          label: 'Tarushi Tip',
          text: 'Fun fact: the wing on the A380 actually curves upward noticeably during flight as lift lifts hundreds of tons of airliner—totally normal flexibility!',
          tone: 'tarushi',
        },
      },
    ],
    quiz: [
      {
        id: 'q-intro-2-a',
        prompt: 'Why does the A380 spread its landing gear across 22 wheels?',
        options: [
          'To let the airplane turn faster than a sports car',
          'To distribute its weight over more pavement area so runways aren’t overloaded',
          'Because Airbus ran out of large tires',
          'To create extra wake turbulence during takeoff',
        ],
        correctIndex: 1,
        explanation:
          'Spreading weight across multiple bogies and tires keeps the ground pressure on runways and taxiways manageable.',
        tarushiWrongHint:
          'Think about stepping on snow in heels versus snowshoes! More wheel contact area lowers the pressure per square inch.',
      },
      {
        id: 'q-intro-2-b',
        prompt: 'In everyday ramp slang, what is an exterior "dog-house"?',
        options: [
          'A tiny kennel strapped to the landing gear',
          'A streamlined aerodynamic fairing covering antennas, actuators, or sensors',
          'The pilot’s overhead baggage bin',
          'The tail-cone exhaust pipe',
        ],
        correctIndex: 1,
        explanation:
          'Crews nickname streamlined exterior bumps covering antennas or mechanisms a "dog-house" because of their peaked protective shape.',
        tarushiWrongHint:
          'No actual puppies on the wing—just clever fiberglass bumps shielding antennas and actuators from the slipstream!',
      },
    ],
    sourceIds: ['airbus_public', 'nasa_aero'],
  },

  /* ── MODULE 2: AERODYNAMICS ── */
  {
    id: 'aero-1',
    moduleId: 'aero',
    order: 1,
    title: 'Four Forces & Angle of Attack',
    subtitle: 'How wings actually make lift—and why stalls are about angle, not just speed',
    estimatedMinutes: 6,
    summary:
      'Break down lift, weight, thrust, and drag with crisp analogies, then understand why angle of attack rules every climb, cruise, and stall.',
    keyTermIds: ['angle-of-attack', 'flare'],
    tarushiIntro:
      'Aerodynamics sounds intimidating until you see it in motion. Four forces tug on every jet—balance them right and you’re basically floating on air.',
    tarushiOutro:
      'You nailed the biggest myth-buster in aviation: stalling is about exceeding critical angle of attack, not just creeping too slow!',
    sections: [
      {
        heading: 'The Four-Way Tug of War',
        body: [
          'In steady, level flight at constant speed, Lift equals Weight and Thrust equals Drag. Want to climb? You add thrust or momentarily trade speed for upward lift. Want to slow down? You cut thrust or add drag with flaps or speedbrakes.',
          'Remember: wings generate lift by turning oncoming air downward (Newton’s third law) and creating lower pressure above the curved upper surface relative to the higher pressure underneath.',
        ],
      },
      {
        heading: 'Angle of Attack (AoA) vs. Critical Stall',
        body: [
          'Angle of Attack is simply the angle between the wing’s chord line (nose-to-tail straight line) and the oncoming airflow. Tilting higher boosts lift—up to a limit called the critical angle of attack.',
          'Past that critical angle, air can no longer smoothly hug the wing’s top curve and breaks into turbulent separation. Lift drops suddenly: that’s an aerodynamic stall. Even a fast jet can stall if pulled too sharply!',
        ],
        callout: {
          label: 'Common Myth Check',
          text: 'An engine failure does NOT immediately cause a stall—wings keep flying smoothly as long as you keep the nose slightly down to protect angle of attack and airspeed.',
          tone: 'caution',
        },
      },
    ],
    quiz: [
      {
        id: 'q-aero-1-a',
        prompt: 'What directly causes an airplane wing to stall?',
        options: [
          'Losing one of the four engines',
          'Exceeding the wing’s critical angle of attack',
          'Flying above 30,000 feet',
          'Extending the landing gear too early',
        ],
        correctIndex: 1,
        explanation:
          'A stall occurs when airflow separates from the upper wing surface because the critical angle of attack has been exceeded—regardless of engine power or speed.',
        tarushiWrongHint:
          'Picture sticking your hand out a car window and tilting it up too steeply—past a certain angle it just bucks backward instead of gliding up!',
      },
      {
        id: 'q-aero-1-b',
        prompt: 'In steady, straight, level flight at constant speed, how do the four forces relate?',
        options: [
          'Lift is double Weight, Thrust equals Drag',
          'Lift equals Weight, Thrust equals Drag',
          'Thrust is always zero in cruise',
          'Drag is greater than Thrust',
        ],
        correctIndex: 1,
        explanation:
          'Balanced forces keep velocity constant: Lift balances Weight vertically, and Thrust balances Drag horizontally.',
        tarushiWrongHint:
          'Constant speed and constant altitude means zero acceleration—so opposing pairs of forces must cancel neatly to zero!',
      },
    ],
    sourceIds: ['nasa_aero', 'faa_phak'],
  },
  {
    id: 'aero-2',
    moduleId: 'aero',
    order: 2,
    title: 'Glide Ratios, Slam Dunks & Greasers',
    subtitle: 'Energy management from high descent all the way to the flare',
    estimatedMinutes: 5,
    summary:
      'Discover how far a clean airliner can glide without thrust, how crews tame a steep "slam dunk" approach, and what separates a safe touchdown from a "greaser."',
    keyTermIds: ['glide-ratio', 'slam-dunk', 'greaser', 'flare'],
    tarushiIntro:
      'This lesson hits my two favorite worlds at once: airplanes and basketball slang. Let’s talk glide efficiency, slam dunks, and buttering the landing!',
    tarushiOutro:
      'Ready to test that feel in the Flight Simulation? Both the Engine-Out Glide and Slam Dunk scenarios put this exact physics in your hands.',
    sections: [
      {
        heading: 'Airliners Glide Farther Than You Think',
        body: [
          'A clean modern airliner with flaps and gear tucked away has an impressive lift-to-drag ratio—illustrative figures often fall around 15:1 to 17:1 depending on aircraft type and weight.',
          'That means dropping 1 kilometer of altitude can carry the aircraft roughly 15 kilometers forward in calm air! Extending gear or flaps early shrinks that glide ratio by creating extra drag.',
        ],
        specs: [
          { label: 'Typical Clean Airliner L/D', value: '~15:1 – 17:1', illustrative: true },
          { label: 'Effect of Gear / Flaps', value: 'Increases drag, shortens glide', illustrative: false },
        ],
      },
      {
        heading: 'From "Slam Dunk" to "Greaser"',
        body: [
          'When ATC holds a jet high until close to the airport, pilots face a "slam dunk"—they must lose lots of altitude without speeding up past flap/approach limits. Speedbrakes (spoilers) add controlled drag to keep the descent crisp.',
          'Close to the pavement, raising the nose gently (the flare) slows sink rate for a smooth landing—or a "greaser" if you barely feel the wheels roll on. Just remember: on wet or slippery runways, a firmer positive touchdown is safer because it breaks through surface water right away.',
        ],
        callout: {
          label: 'Slang in Context — Slam Dunk & Greaser',
          text: '"Slam dunk" = steep, late descent needing careful energy/drag control. "Greaser" = an ultra-smooth landing you barely feel (like butter!).',
          tone: 'slang',
        },
      },
    ],
    quiz: [
      {
        id: 'q-aero-2-a',
        prompt: 'In an illustrative glide ratio of 15:1 in calm air, how far forward can an aircraft travel while descending 1 km?',
        options: ['About 1.5 km', 'About 5 km', 'About 15 km', 'About 45 km'],
        correctIndex: 2,
        explanation:
          'A 15:1 glide ratio means 15 units of forward distance for every 1 unit of altitude lost (in still air).',
        tarushiWrongHint:
          'Look at the two numbers in 15:1—15 horizontal units for every 1 vertical unit!',
      },
      {
        id: 'q-aero-2-b',
        prompt: 'Why is a firmer touchdown sometimes preferred over chasing a "greaser" on a wet runway?',
        options: [
          'To impress the passengers with loudness',
          'To help the tires push through standing water and begin braking promptly',
          'Because the brakes only work above 200 knots',
          'To keep the autopilot engaged longer',
        ],
        correctIndex: 1,
        explanation:
          'Floating softly over a wet runway eats up stopping distance and risks hydroplaning. A firm, positive touchdown in the touchdown zone plants weight on the wheels safely.',
        tarushiWrongHint:
          'Think about tires hitting puddles—gentle skimming risks sliding, whereas firm contact clears the water for braking.',
      },
    ],
    sourceIds: ['faa_phak', 'skybrary'],
  },

  /* ── MODULE 3: INSTRUMENTS ── */
  {
    id: 'inst-1',
    moduleId: 'instruments',
    order: 1,
    title: 'Decoding the PFD & Standby Glass',
    subtitle: 'Reading attitude, speed tape, altitude tape, and flight modes at a glance',
    estimatedMinutes: 5,
    summary:
      'Turn that glowing glass cockpit into an effortless scoreboard. Learn where every core flight number lives on the Primary Flight Display and standby ISIS.',
    keyTermIds: ['pfd', 'qnh'],
    tarushiIntro:
      'First time inside a dark A380 cockpit, those giant glowing screens look like spaceship dashboards. Once you know the layout, your eyes read it in half a second!',
    tarushiOutro:
      'Jump into the Interactive Cockpit next and click the Captain’s PFD and ISIS standby display—seeing them live cements it fast.',
    sections: [
      {
        heading: 'The Classic PFD Layout',
        body: [
          'Every Airbus PFD organizes flight info in a clean cross pattern: the artificial horizon (pitch and bank angle) sits right in the center, airspeed scrolls down the left tape, altitude scrolls down the right tape, vertical speed sits beside altitude, and the magnetic heading compass tracks along the bottom.',
          'Along the very top row sits the Flight Mode Annunciator (FMA)—a tiny ribbon telling pilots exactly which autopilot, vertical, and lateral modes are armed or active.',
        ],
      },
      {
        heading: 'Safety Net: The Standby ISIS',
        body: [
          'Between the main displays sits the compact Integrated Standby Instrument System (ISIS). Powered independently from the main display generators, it gives pilots emergency attitude, speed, altitude, and QNH pressure reference even during major electrical upsets.',
        ],
        callout: {
          label: 'Tarushi Tip',
          text: 'Never stare at one tape too long—keep your eyes bouncing lightly across attitude, speed, altitude, and heading like scanning open teammates on the court!',
          tone: 'tarushi',
        },
      },
    ],
    quiz: [
      {
        id: 'q-inst-1-a',
        prompt: 'On a standard Primary Flight Display (PFD), where do you read airspeed and altitude?',
        options: [
          'Airspeed on the right tape, altitude on the left tape',
          'Airspeed on the left tape, altitude on the right tape',
          'Both are hidden on the overhead panel',
          'Only on the pedestal radio screen',
        ],
        correctIndex: 1,
        explanation:
          'Modern glass PFDs standardize airspeed on the left vertical tape and altitude on the right vertical tape around the central artificial horizon.',
        tarushiWrongHint:
          'Think left-to-right reading order: speed pushes you forward on the left, height climbs on the right!',
      },
      {
        id: 'q-inst-1-b',
        prompt: 'Why is the Flight Mode Annunciator (top strip of the PFD) so important?',
        options: [
          'It streams passenger movies',
          'It tells pilots clearly which automation modes are armed or active',
          'It adjusts cabin temperature',
          'It unlocks the cockpit door',
        ],
        correctIndex: 1,
        explanation:
          'Pilots rely on the FMA to verify what the autopilot and autothrust are actually commanding—avoiding automation surprises.',
        tarushiWrongHint:
          'Automation is great, as long as you always know what play it’s running! That top strip is your scoreboard.',
      },
    ],
    sourceIds: ['faa_phak', 'skybrary'],
  },
  {
    id: 'inst-2',
    moduleId: 'instruments',
    order: 2,
    title: 'ND, 4-Engine EWD & System Display',
    subtitle: 'Situational awareness from route maps down to electrical and fuel schematics',
    estimatedMinutes: 5,
    summary:
      'See how the Navigation Display maps wind and weather while Airbus’s twin center ECAM screens watch all four engines and aircraft systems.',
    keyTermIds: ['nd', 'ecam', 'magic-smoke'],
    tarushiIntro:
      'Two screens fly the airplane; the other screens keep you ahead of the weather, the route, and all four massive engines.',
    tarushiOutro:
      'Try toggling switches on the 3D Overhead Explorer while glancing at the center System Display mindset—it’s such a clever cockpit design!',
    sections: [
      {
        heading: 'The Navigation Display (ND)',
        body: [
          'Parked right beside each PFD, the ND paints your planned route line, nearby fixes, wind direction/speed vector, traffic symbols, and weather radar cells.',
          'Because Captain and First Officer can choose different ranges independently, one can zoom in tight for immediate traffic or storms while the other scans 160+ nautical miles ahead.',
        ],
      },
      {
        heading: 'Keeping Tabs on Four Engines with ECAM',
        body: [
          'The upper center Engine/Warning Display (EWD) lines up thrust (N1), exhaust temperature (EGT), and total fuel across engines 1–4, plus crisp color-coded cautions whenever something drifts outside normal.',
          'Just underneath, the System Display (SD) flips between clean schematic diagrams—electrics, hydraulics, fuel tanks, bleed air, doors—so crews spot issues before anything lets out "the magic smoke" (engineer slang for an electrical fault destroying a component).',
        ],
        callout: {
          label: 'Slang in Context — The Magic Smoke',
          text: 'A playful electronics joke: avionics boxes run on "the magic smoke" sealed inside—if overheating lets the smoke escape, the box stops working!',
          tone: 'slang',
        },
      },
    ],
    quiz: [
      {
        id: 'q-inst-2-a',
        prompt: 'What key engine info does the A380’s upper center EWD display?',
        options: [
          'Only engine #1 to save screen space',
          'Live thrust, temperature, fuel quantity, and caution messages for all four engines',
          'Passenger meal counts and seat maps',
          'Runway paint thickness',
        ],
        correctIndex: 1,
        explanation:
          'The EWD centralizes core parameters for all four engines alongside active status and caution messages.',
        tarushiWrongHint:
          'You’ve got four big turbofans under the wings—you definitely want the whole starting lineup visible side by side!',
      },
      {
        id: 'q-inst-2-b',
        prompt: 'When avionics techs joke about keeping "the magic smoke" inside a circuit box, what do they mean?',
        options: [
          'Cabin humidity settings',
          'Preventing electrical overheating faults that damage components',
          'Engine contrails at cruise altitude',
          'Weather radar beam patterns',
        ],
        correctIndex: 1,
        explanation:
          '"The magic smoke" is lighthearted tech slang for preventing electrical shorts or overheating failures inside electronic modules.',
        tarushiWrongHint:
          'No wizardry here—just circuit protection so electronics don’t fry!',
      },
    ],
    sourceIds: ['airbus_public', 'skybrary'],
  },

  /* ── MODULE 4: SYSTEMS & AUTOMATION ── */
  {
    id: 'sys-1',
    moduleId: 'systems',
    order: 1,
    title: 'Fly-by-Wire, Sidesticks & the FCU',
    subtitle: 'Digital flight controls and Airbus’s "push for managed, pull for selected" logic',
    estimatedMinutes: 6,
    summary:
      'Learn how sidestick inputs flow through redundant computers and why Airbus designed the glareshield FCU knobs around intuitive push/pull actions.',
    keyTermIds: ['fly-by-wire', 'sidestick', 'fcu', 'autothrust'],
    tarushiIntro:
      'Here’s the signature Airbus vibe! Instead of wrestling heavy steel cables, you guide a crisp sidestick backed up by smart flight-control computers.',
    tarushiOutro:
      'Once you remember "push for managed, pull for selected," you can walk into any Airbus cockpit photo and immediately decode the glareshield!',
    sections: [
      {
        heading: 'Computers Between Stick and Wing',
        body: [
          'On a giant jet like the A380, aerodynamic forces on huge control surfaces are immense. Fly-by-wire replaces long cables with digital signaling: sidestick inputs go to multiple independent flight-control computers that command hydraulic and electro-hydrostatic actuators.',
          'In normal operation, those computers also smooth out gusts and provide envelope protections—helping prevent accidental over-banking or stalling.',
        ],
      },
      {
        heading: 'Glareshield Rhythm: Managed vs. Selected',
        body: [
          'Look at the glareshield Flight Control Unit (FCU) knobs for speed, heading, and altitude. Airbus uses a super memorable tactile rule:',
          '• Pushing a knob hands control to the Flight Management System ("managed" mode—following the programmed route and profile).',
          '• Pulling a knob overrides with your own manually dialed number ("selected" mode—great for instant ATC headings or altitudes).',
        ],
        callout: {
          label: 'Tarushi Tip',
          text: 'Easy memory hook: Push = "Pass to the playbook." Pull = "Pull up for your own shot!"',
          tone: 'tarushi',
        },
      },
    ],
    quiz: [
      {
        id: 'q-sys-1-a',
        prompt: 'In general Airbus FCU philosophy, what does pushing vs. pulling a speed/heading/altitude knob signify?',
        options: [
          'Push turns the screen off; pull activates reverse thrust',
          'Push hands control to managed FMS mode; pull switches to pilot-selected value',
          'Push locks the cockpit door; pull rings the flight attendants',
          'Both actions do the exact same thing',
        ],
        correctIndex: 1,
        explanation:
          'Pushing lets the Flight Management System manage the parameter; pulling commands the aircraft to follow the specific number the pilot dialed.',
        tarushiWrongHint:
          'Think: pushing sends the decision forward to the computer playbook; pulling pulls control straight back to your hands!',
      },
      {
        id: 'q-sys-1-b',
        prompt: 'What is one major benefit of sidestick fly-by-wire design for the flight deck?',
        options: [
          'It eliminates the need for wings',
          'It clears the pilot’s view of the displays and enables redundant digital envelope protections',
          'It removes all backup power systems',
          'It lets the aircraft fly without fuel',
        ],
        correctIndex: 1,
        explanation:
          'Removing central control columns opens up the view of the PFD/ND and pairs cleanly with digital computers providing smooth handling and protections.',
        tarushiWrongHint:
          'Picture the wide-open desk space in front of an Airbus pilot compared to a big steering yoke blocking the screen!',
      },
    ],
    sourceIds: ['skybrary', 'airbus_public'],
  },
  {
    id: 'sys-2',
    moduleId: 'systems',
    order: 2,
    title: 'Four Turbofans, APU & Redundant Power',
    subtitle: 'How high-bypass engines push air quietly and backups keep systems running',
    estimatedMinutes: 5,
    summary:
      'Peek inside the A380’s four massive high-bypass turbofans, the tail-cone APU, and layered hydraulic/electrical redundancy.',
    keyTermIds: ['high-bypass', 'apu', 'gear-down-welcome'],
    tarushiIntro:
      'Wait till you see how little of a modern jet’s thrust actually comes from the fiery core—almost all of it is that gigantic front fan quietly tossing huge volumes of air backward!',
    tarushiOutro:
      'Four fans, a tail-cone generator, and multi-layer hydraulics. Redundancy is the quiet superpower of commercial aviation.',
    sections: [
      {
        heading: 'Big Fan = Quiet Efficiency',
        body: [
          'All four A380 engines are high-bypass turbofans. A small inner core compresses air, burns fuel, and spins turbines—mostly to drive the colossal fan up front. Most incoming air bypasses the hot core entirely, producing huge thrust more quietly and efficiently than an old-school narrow turbojet.',
        ],
      },
      {
        heading: 'The Unsung Hero in the Tail: APU',
        body: [
          'Before the main engines start at the gate, a compact turbine tucked inside the tail cone—the Auxiliary Power Unit (APU)—provides electricity for lights/avionics and compressed air for cabin cooling and engine startup.',
          'Once the jet is pushed back and its four main engines hum to life, the generators take over and the APU is typically shut down to save fuel.',
        ],
      },
      {
        heading: 'Layer Upon Layer of Backup',
        body: [
          'Hydraulic systems move heavy flight controls and the 22-wheel landing gear (bringing that satisfying "gear down and welcome" stage on approach—casual crew shorthand meaning the gear is safely extended and arrival is right ahead). Paired with independent electrical buses and electro-hydrostatic backup actuators, a single component failure stays completely manageable.',
        ],
        callout: {
          label: 'Slang in Context — Gear Down and Welcome',
          text: 'Playful off-radio phrase capturing the calm wrap-up when landing gear is extended and locked on final approach. Formal radio calls stick to crisp phraseology.',
          tone: 'slang',
        },
      },
    ],
    quiz: [
      {
        id: 'q-sys-2-a',
        prompt: 'In a high-bypass turbofan engine, where does most of the forward thrust come from?',
        options: [
          'The large front fan accelerating a huge mass of cool bypass air',
          'Only from orange flames shooting out the exhaust',
          'Small propellers hidden in the nose',
          'The tail-mounted APU running full blast in cruise',
        ],
        correctIndex: 0,
        explanation:
          'High-bypass turbofans derive the majority of their thrust from the giant front fan pushing cooler bypass air aft—quieter and far more fuel-efficient.',
        tarushiWrongHint:
          'Moving a huge volume of air gently beats blasting a tiny stream super fast—that’s why the front fan is gigantic!',
      },
      {
        id: 'q-sys-2-b',
        prompt: 'What is the main job of the APU (Auxiliary Power Unit)?',
        options: [
          'Steer the airplane during crosswind landings',
          'Supply electrical power and air pressure while main engines are off or starting',
          'Replace the primary radar dish',
          'Hold extra passenger luggage',
        ],
        correctIndex: 1,
        explanation:
          'The tail-mounted APU makes the jet self-sufficient at the gate, supplying electrical power, air conditioning, and engine-start bleed air.',
        tarushiWrongHint:
          'Think about how the lights and air conditioning stay on when the four giant wing engines are totally silent at the gate!',
      },
    ],
    sourceIds: ['nasa_aero', 'airbus_public'],
  },

  /* ── MODULE 5: NAV & METEOROLOGY ── */
  {
    id: 'nav-1',
    moduleId: 'nav-met',
    order: 1,
    title: 'Altimeters, QNH & Standard Pressure',
    subtitle: 'Why changing weather can fool an altimeter if you forget to sync pressure',
    estimatedMinutes: 5,
    summary:
      'Understand how barometric altimeters measure air pressure, what local QNH gives you near runways, and why cruise flights switch to 1013 hPa.',
    keyTermIds: ['qnh', 'metar'],
    tarushiIntro:
      'Crazy fact: an airplane’s main altimeter doesn’t shoot a laser at the ground—it weighs the air above it! Here’s how pilots keep everyone on the exact same vertical yardstick.',
    tarushiOutro:
      'High to low, look out below—keep that handy rhyme in your pocket whenever flying toward lower air pressure!',
    sections: [
      {
        heading: 'Measuring Height with Air Weight',
        body: [
          'Air gets thinner and lower-pressure as you climb. A barometric altimeter senses outside static pressure and converts it to feet. When a storm rolls in and atmospheric pressure drops, the altimeter thinks you climbed—unless you dial in the updated local reference!',
        ],
      },
      {
        heading: 'Local QNH vs. Standard 1013 hPa',
        body: [
          'Near airports, pilots dial local QNH (sea-level-adjusted pressure from the airport’s weather report, or METAR) so the altimeter accurately reads altitude above sea level and clears hills safely.',
          'Once climbing up into high-altitude cruise, every aircraft switches to Standard pressure (1013 hPa / 29.92 inHg). Even if everyone’s true height above the ocean drifts slightly together, vertical separation between jets stays razor-accurate!',
        ],
        callout: {
          label: 'Quick Reference',
          text: 'METAR = standardized surface weather string (wind, visibility, clouds, temp, QNH) updated regularly at airports worldwide.',
          tone: 'info',
        },
      },
    ],
    quiz: [
      {
        id: 'q-nav-1-a',
        prompt: 'Why do all cruising jets switch their altimeters to Standard pressure (1013 hPa / 29.92 inHg) at high altitude?',
        options: [
          'So every aircraft uses the same vertical reference for clean traffic separation',
          'Because weather stops existing above 10,000 feet',
          'To make the engines burn less oil',
          'To disable the transponder',
        ],
        correctIndex: 0,
        explanation:
          'When everyone shares the same pressure datum aloft, vertical spacing between flight levels remains consistent across weather systems.',
        tarushiWrongHint:
          'If two planes flew at different pressure settings, they could both think they’re at 35,000 ft and share the same sky! Shared standard = safe spacing.',
      },
      {
        id: 'q-nav-1-b',
        prompt: 'What is a METAR?',
        options: [
          'A cockpit seat-adjustment lever',
          'A concise coded surface weather report issued by an airport',
          'A type of winglet',
          'A passenger loyalty code',
        ],
        correctIndex: 1,
        explanation:
          'METARs pack wind, visibility, clouds, temperature, dew point, and altimeter pressure into one quick standardized message.',
        tarushiWrongHint:
          'Pilots check it before every flight so wind and clouds never catch them off guard.',
      },
    ],
    sourceIds: ['faa_phak'],
  },
  {
    id: 'nav-2',
    moduleId: 'nav-met',
    order: 2,
    title: 'Playing Defense on Crosswinds',
    subtitle: 'Heading vs. ground track, crab angles, and staying centered on final',
    estimatedMinutes: 5,
    summary:
      'See why wind pushing from the side bends your ground path—and how pointing the nose into the wind keeps you glued to the runway centerline.',
    keyTermIds: ['crab-angle', 'go-around'],
    tarushiIntro:
      'Wind never asks permission before crossing a runway. Good news: once you learn the crab angle trick, side winds feel way less spooky!',
    tarushiOutro:
      'Head straight over to the Crosswind Landing Basics sim scenario when you’re ready to defend the centerline live.',
    sections: [
      {
        heading: 'Heading Is Where You Point; Track Is Where You Go',
        body: [
          'Imagine swimming straight across a flowing river—you still drift downstream! Airplanes behave the exact same way inside a moving mass of air.',
          'Pointing the nose slightly into the wind (establishing a crab angle) cancels sideways drift so your ground track rolls straight toward the runway numbers.',
        ],
      },
      {
        heading: 'Stabilized or Go Around',
        body: [
          'Airlines treat go-arounds (missed approaches) as gold-standard judgment. If gusty wind shifts knock you uncomfortably off speed, path, or centerline near the ground, applying go-around power and trying again beats forcing a shaky touchdown.',
        ],
        callout: {
          label: 'Tarushi Tip',
          text: 'Playing defense on a crosswind is pure footwork: small proactive angles early beat panicked wrestling near the paint!',
          tone: 'tarushi',
        },
      },
    ],
    quiz: [
      {
        id: 'q-nav-2-a',
        prompt: 'What is a "crab angle" during a crosswind approach?',
        options: [
          'Extending only one wing’s flaps',
          'Angling the nose slightly into the wind so the aircraft tracks straight down the centerline',
          'Turning off the navigation display',
          'Landing sideways with full reverse thrust',
        ],
        correctIndex: 1,
        explanation:
          'Turning slightly into the crosswind balances sideways drift so the ground track stays aligned with the runway.',
        tarushiWrongHint:
          'Remember swimming diagonally upstream just to land straight across the river!',
      },
      {
        id: 'q-nav-2-b',
        prompt: 'When an approach becomes unstable due to gusty wind near the airport, what is the smartest call?',
        options: [
          'Force the landing anyway to stay on schedule',
          'Execute a go-around and set up a fresh, stable approach',
          'Turn off the autopilot and close your eyes',
          'Retract the landing gear before landing',
        ],
        correctIndex: 1,
        explanation:
          'A go-around resets the approach cleanly and is always celebrated as sound aviation decision-making.',
        tarushiWrongHint:
          'Zero ego! Pulling the ball back out to reset the play beats forcing a bad shot every time.',
      },
    ],
    sourceIds: ['faa_phak', 'skybrary'],
  },

  /* ── MODULE 6: RADIO, SLANG & CRM ── */
  {
    id: 'radio-1',
    moduleId: 'radio-slang',
    order: 1,
    title: 'Radio Talk: Squawk, Roger & Wilco',
    subtitle: 'Why crisp standard phraseology keeps crowded skies peaceful',
    estimatedMinutes: 4,
    summary:
      'Decode everyday ATC exchanges—transponder squawk codes, readbacks, and why "Roger" never means "Yes."',
    keyTermIds: ['squawk', 'roger-wilco', 'heavy'],
    tarushiIntro:
      'Listening to live ATC feels like learning a fast secret remix at first. Give it five minutes and you’ll catch every single beat!',
    tarushiOutro:
      'Crisp, polite, brief—great radio work sounds like effortless jazz.',
    sections: [
      {
        heading: 'Who, Where, What (and Read It Back)',
        body: [
          'Clear radio calls stay concise: who you’re calling, who you are (plus "Heavy" or "Super" when required), where you are, and what you need. Critical clearances like headings, altitudes, runway assignments, and transponder squawk codes get read back aloud so both sides verify they heard correctly.',
        ],
      },
      {
        heading: 'Roger ≠ Wilco, and What’s a "Squawk"?',
        body: [
          '"Roger" simply means "I received and understood your message"—it doesn’t mean you agree or will do something. "Wilco" means "will comply," so saying "Roger, wilco" together is redundant.',
          'Meanwhile, "squawk" is lively pilot slang for the 4-digit transponder code ATC assigns (e.g., "Squawk 4215") so your jet displays cleanly on their radar screen.',
        ],
        callout: {
          label: 'Slang in Context — Squawk',
          text: 'Dating back to WWII "parrot" beacon hardware, "squawking" a code simply means entering the 4-digit number (digits 0–7) on your ATC transponder.',
          tone: 'slang',
        },
      },
    ],
    quiz: [
      {
        id: 'q-radio-1-a',
        prompt: 'What does "Roger" actually mean in standard radio communication?',
        options: [
          'Yes, I approve',
          'I have received and understood your last transmission',
          'Say that again louder',
          'Cancel my flight plan',
        ],
        correctIndex: 1,
        explanation:
          '"Roger" confirms reception only; "Affirmative" means yes, and "Wilco" means you will comply with an instruction.',
        tarushiWrongHint:
          'Classic movie mix-up! For "yes" pilots say "Affirmative," and for "I’ll do it" they say "Wilco."',
      },
      {
        id: 'q-radio-1-b',
        prompt: 'When ATC tells a pilot to "Squawk 4215," what do they do?',
        options: [
          'Climb to 4,215 feet immediately',
          'Set code 4215 into the aircraft’s transponder for radar identification',
          'Switch to passenger PA system channel 42',
          'Set the cabin thermostat to 42 degrees',
        ],
        correctIndex: 1,
        explanation:
          'The 4-digit squawk code lets ATC secondary radar uniquely identify that aircraft’s track and altitude.',
        tarushiWrongHint:
          'Think of it like punching your jersey number into the arena scoreboard so radar tracks the right jet!',
      },
    ],
    sourceIds: ['faa_aim'],
  },
  {
    id: 'radio-2',
    moduleId: 'radio-slang',
    order: 2,
    title: 'CRM: The Pick-and-Roll of the Flight Deck',
    subtitle: 'Crew teamwork, speaking up, and bonus airline slang ("deadhead")',
    estimatedMinutes: 4,
    summary:
      'Discover how modern Crew Resource Management transforms two individual pilots into a sharp, resilient team—plus a few bonus airline slang staples.',
    keyTermIds: ['crm', 'deadhead', 'gear-down-welcome'],
    tarushiIntro:
      'Last lesson of the core curriculum—and honestly the heart of modern safety. Flying a big jet isn’t a solo highlight reel; it’s elite team basketball!',
    tarushiOutro:
      'YOU DID IT—core curriculum mastered! Check your Student Dashboard badges and swing by the AI Instructor lounge anytime you want a pop quiz.',
    sections: [
      {
        heading: 'Two Pairs of Eyes, One Shared Mental Model',
        body: [
          'Crew Resource Management (CRM) teaches pilots, cabin crew, dispatchers, and ATC to communicate openly, divide tasks cleanly (Pilot Flying vs. Pilot Monitoring), and speak up immediately whenever something looks off.',
          'Cross-checking every altitude change, mode selection, and checklist item catches human slips before they ever snowball.',
        ],
      },
      {
        heading: 'Life on the Roster: "Deadheading"',
        body: [
          'Between flights, you might hear crew chat about "deadheading"—meaning a pilot or flight attendant rides as a passenger (off duty) to reposition their team to another city for tomorrow’s flight. Think of it like an away-game travel day!',
        ],
        callout: {
          label: 'Tarushi Tip',
          text: 'Respect the whole roster: dispatchers, mechanics, ramp agents, cabin crew, ATC, and both pilots. That pick-and-roll is what makes aviation remarkably safe.',
          tone: 'tarushi',
        },
      },
    ],
    quiz: [
      {
        id: 'q-radio-2-a',
        prompt: 'What is the core idea behind Crew Resource Management (CRM)?',
        options: [
          'One senior pilot makes every decision alone without questions',
          'Using clear communication, teamwork, cross-checking, and every available tool for safe decisions',
          'Turning off cockpit radios during cruise',
          'Memorizing every airport map without charts',
        ],
        correctIndex: 1,
        explanation:
          'CRM fosters assertive, respectful teamwork so anyone on the crew can spot risks and share workload effectively.',
        tarushiWrongHint:
          'Aviation moved far beyond solo heroics—shared vision and speaking up save the day!',
      },
      {
        id: 'q-radio-2-b',
        prompt: 'In airline slang, what is a crew member doing when they "deadhead"?',
        options: [
          'Flying the airplane upside down',
          'Riding as a non-working passenger to reposition for another flight',
          'Testing the auxiliary power unit',
          'Checking luggage at the gate',
        ],
        correctIndex: 1,
        explanation:
          'Deadheading simply means traveling in a cabin seat so crew members arrive in the right city to work their next leg.',
        tarushiWrongHint:
          'Think away-game road trip—you’re heading to the next arena, but tonight you’re chilling in a passenger seat!',
      },
    ],
    sourceIds: ['skybrary', 'faa_phak'],
  },
];

export const LESSONS_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l]),
);
