import type { GlossaryTerm } from '../types';

/**
 * Shared formal terminology & aviation slang glossary.
 * Every slang term used anywhere in the app has an entry here so it is
 * always explained in context and never dropped without meaning.
 */
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'heavy',
    term: 'Heavy / Super',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'Wake-turbulence weight class radio callsign suffix.',
    explanation:
      'In radio calls, aircraft with high maximum takeoff weights append "Heavy" (generally 136,000 kg / 300,000 lb or more) so air traffic control and nearby pilots know to leave extra wake-turbulence spacing. The Airbus A380 sits in its own even larger category: "Super"!',
    exampleSentence: '"Tower, Horizon 380 Super, holding short runway 27 Left."',
    tarushiNote:
      'Think of the A380 like the biggest center in the league—when it drives the lane, it leaves a massive wake behind it. That’s why everyone gives a Super room to breathe!',
  },
  {
    id: 'slam-dunk',
    term: 'Slam Dunk',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'A steep, high-energy descent and approach when ATC keeps you high until late.',
    explanation:
      'When air traffic control keeps a jet at a higher altitude longer than usual and then clears it to descend rapidly to catch the glideslope, pilots call it a "slam dunk." Managing both altitude loss and airspeed down requires spoilers/speedbrakes, planning, and calm energy management.',
    exampleSentence: '"ATC kept us at 12,000 feet until 20 miles out—classic slam dunk into the hub."',
    tarushiNote:
      'Okay, finally a term stolen straight from my other obsession! Just remember: in basketball you want maximum force at the rim. In an A380, a slam dunk means you smoothly bleed off energy early so you arrive stabilized, not screaming down the chute.',
  },
  {
    id: 'greaser',
    term: 'Greaser',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'An extraordinarily smooth landing you barely feel.',
    explanation:
      'A "greaser" is pilot slang for a touchdown so gentle that passengers hardly notice the main wheels meeting the runway—like sliding through butter or grease. Note that in wet or icy conditions, pilots intentionally prefer a firmer, positive touchdown to avoid hydroplaning.',
    exampleSentence: '"Nice flare—that touchdown was a total greaser!"',
    tarushiNote:
      'A greaser is the aviation version of a swish—all net, zero rim. Just don’t float down half the runway chasing perfection; a safe, on-target firm landing beats a late float every day.',
  },
  {
    id: 'gear-down-welcome',
    term: 'Gear Down and Welcome',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'Casual shorthand for a smooth, routine final phase of flight as landing gear extends.',
    explanation:
      'A playful flight-crew phrase hinting that the tricky climb, cruise, and descent planning are wrapping up—the landing gear is lowered, locked, and the runway is in sight. Real airline calls stay formal ("gear down, three green"), but crews love the vibe in debriefs.',
    exampleSentence: '"Stabilized on final, gear down and welcome—let’s bring this home."',
    tarushiNote:
      'In the cockpit you’ll stay crisp and disciplined, obviously. But mentally? That moment the gear drops and the checklist wraps up feels like walking into the final minute with a calm double-digit lead.',
  },
  {
    id: 'pax',
    term: 'Pax',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'Shorthand for passengers.',
    explanation:
      'Universal airline operations shorthand for passengers—used on dispatch sheets, cabin announcements, load sheets, and crew chatter to save time and space. On a full double-deck A380, typical airline layouts carry around 500–550 pax (illustrative).',
    exampleSentence: '"Boarding is complete with 512 pax and cargo secured."',
    tarushiNote:
      'Why say three syllables when one works? Just remember every number on the pax sheet is a real person trusting you to get them somewhere special.',
  },
  {
    id: 'dog-house',
    term: 'Dog-House',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'The elevated aerodynamic fairing or hump, or informally a tight test/performance curve or cockpit compartment.',
    explanation:
      'In aviation slang, "dog-house" has two common playful uses: (1) exterior aerodynamic fairings/blisters (like antenna or hinge housings) that stick out like a tiny shed roof, and (2) the chart envelope ("doghouse plot") showing speed vs. maneuver capability. Sometimes ground crews also joke about tight equipment bays or maintenance nooks.',
    exampleSentence: '"Check the satcom dog-house fairing on top of the fuselage before close-up."',
    tarushiNote:
      'Whenever you see a neat streamlined bulge hiding antennas or actuators on a wing or crown, think aerodynamic dog-house—sleek outside, packed with clever hardware inside.',
  },
  {
    id: 'magic-smoke',
    term: 'The Magic Smoke',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'Joking tech/avionics term for electrical component failure.',
    explanation:
      'Borrowed from electrical engineers and enthusiastically adopted by avionics techs: the running joke is that every circuit board works because of "the magic smoke" sealed inside it—if an overheating fault lets the magic smoke escape, the box stops working!',
    exampleSentence: '"Good thing that breaker popped before the power supply let out the magic smoke."',
    tarushiNote:
      'Modern jets protect their wiring with smart circuit breakers and redundant buses so the magic smoke stays safely bottled up. Still, always treat electrical cautions with respect!',
  },
  {
    id: 'deadhead',
    term: 'Deadhead',
    category: 'slang',
    isSlang: true,
    shortMeaning: 'A crew member riding as a passenger to reposition for another flight.',
    explanation:
      'When an airline flies a pilot or cabin crew member in a regular passenger seat (not actively working the flight) so they are in the right city for their next assignment, they are "deadheading."',
    exampleSentence: '"She’s deadheading to Dubai tonight before picking up tomorrow’s return leg."',
    tarushiNote:
      'Basically an away-game road trip—you’re wearing the uniform, heading to the next arena, but tonight you get to pick the window seat and watch the game film.',
  },
  {
    id: 'go-around',
    term: 'Go-Around / Missed Approach',
    category: 'operations',
    isSlang: false,
    shortMeaning: 'Aborting a landing to climb back up and try again safely.',
    explanation:
      'If an approach becomes unstable, the runway isn’t clear, or wind shear strikes, pilots apply takeoff/go-around power, climb away safely, and re-enter the traffic pattern or missed-approach route. A go-around is a proud sign of disciplined judgment, never a failure.',
    exampleSentence: '"Too high and fast inside 1,000 feet—going around!"',
    tarushiNote:
      'Zero ego on the flight deck. Resetting the play with a go-around is like pulling the ball back out to the perimeter when the lane closes—smart ball wins championships.',
  },
  {
    id: 'flare',
    term: 'Flare (Roundout)',
    category: 'aerodynamics',
    isSlang: false,
    shortMeaning: 'Gently pitching the nose up just before touchdown to arrest sink rate.',
    explanation:
      'As the aircraft descends toward the runway, raising the nose slightly increases angle of attack and reduces the vertical descent rate so the main landing gear meets the pavement smoothly.',
    exampleSentence: '"Initiate the flare smoothly as the auto-callout hits thirty feet."',
    tarushiNote:
      'Think of it like cushioning a rebound—soft hands, smooth upward nudge, let the ground come up to meet the wheels.',
  },
  {
    id: 'crab-angle',
    term: 'Crab Angle',
    category: 'aerodynamics',
    isSlang: false,
    shortMeaning: 'Pointing the nose slightly into a crosswind so the jet tracks straight.',
    explanation:
      'When wind blows across the runway, the aircraft drifts sideways relative to the ground. Turning the nose into the wind lets the velocity vector align with the centerline—just like a crab walking sideways—before straightening out near touchdown.',
    exampleSentence: '"Holding 6 degrees of left crab to play defence on this crosswind."',
    tarushiNote:
      'Pure basketball defense! You slide your hips sideways into the attacker’s path so they never beat you off the centerline.',
  },
  {
    id: 'fly-by-wire',
    term: 'Fly-by-Wire (FBW)',
    category: 'systems',
    isSlang: false,
    shortMeaning: 'Electronic flight control system using computers between controls and surfaces.',
    explanation:
      'Instead of direct steel cables pulling massive flight control surfaces, Airbus flight-deck sidesticks send digital signals to flight-control computers. Those computers move hydraulic and electro-hydrostatic actuators and provide envelope protections in normal operation.',
    exampleSentence: '"Airbus introduced sidestick fly-by-wire across its modern airliner family, including the A380."',
    tarushiNote:
      'It’s like having a smart point guard running the playbook—you tell the jet *where* you want it to go, and the computers smoothly coordinate the control surfaces to keep the play clean.',
  },
  {
    id: 'sidestick',
    term: 'Sidestick',
    category: 'avionics',
    isSlang: false,
    shortMeaning: 'Compact joystick mounted beside the pilot instead of a central yoke.',
    explanation:
      'The captain uses a left-hand sidestick and the first officer uses a right-hand sidestick. Removing the central control column clears the view of the massive flight-deck displays and leaves room for a pull-out tray table.',
    exampleSentence: '"With the sidestick out of the way, both pilots get an unobstructed view of the PFD and ND."',
    tarushiNote:
      'Bonus perk: tray-table space for charts, coffee (with a lid!), and serious flight-deck posture.',
  },
  {
    id: 'angle-of-attack',
    term: 'Angle of Attack (AoA)',
    category: 'aerodynamics',
    isSlang: false,
    shortMeaning: 'Angle between the wing’s chord line and the oncoming airflow.',
    explanation:
      'Lift grows as angle of attack increases—up to the critical angle of attack, where airflow separates from the upper surface of the wing and causes a stall. Airspeed alone doesn’t cause a stall; exceeding critical AoA does.',
    exampleSentence: '"You can stall at any airspeed if you exceed the wing’s critical angle of attack."',
  },
  {
    id: 'glide-ratio',
    term: 'Glide Ratio (L/D)',
    category: 'aerodynamics',
    isSlang: false,
    shortMeaning: 'Distance an aircraft glides forward for every unit of altitude lost.',
    explanation:
      'Directly tied to the lift-to-drag ratio. A modern clean airliner with a high-aspect-ratio wing glides surprisingly far without engine thrust—often on the order of 15:1 to 17:1 (illustrative range, varies by type, weight, and configuration).',
    exampleSentence: '"At an illustrative 15:1 glide ratio, 1 km of height gives roughly 15 km of glide distance in calm air."',
  },
  {
    id: 'ecam',
    term: 'ECAM / System Display',
    category: 'avionics',
    isSlang: false,
    shortMeaning: 'Airbus centralized monitoring screens showing engine and aircraft systems.',
    explanation:
      'Electronic Centralized Aircraft Monitor (ECAM) architecture displays real-time engine thrust/temperature, fuel, hydraulics, electrics, and status messages so pilots don’t have to hunt across dozens of analog gauges.',
    exampleSentence: '"On the A380, the EWD shows all four engines while the System Display below swaps between schematics."',
  },
  {
    id: 'pfd',
    term: 'PFD (Primary Flight Display)',
    category: 'avionics',
    isSlang: false,
    shortMeaning: 'Main flight screen combining attitude, airspeed, altitude, heading, and modes.',
    explanation:
      'The PFD replaces the classic "six-pack" of analog dials with a unified glass screen. At a glance it shows pitch/bank horizon, airspeed tape (left), altitude tape (right), vertical speed, heading, and Flight Mode Annunciator (top row).',
    exampleSentence: '"Always start your instrument scan on the PFD—attitude, airspeed, altitude, vertical speed."',
  },
  {
    id: 'nd',
    term: 'ND (Navigation Display)',
    category: 'avionics',
    isSlang: false,
    shortMeaning: 'Moving-map screen showing route, waypoints, weather radar, and traffic.',
    explanation:
      'Sitting beside the PFD, the Navigation Display shows where the aircraft is heading, planned fixes, nearby airports, terrain/weather radar overlays, and wind direction/speed.',
    exampleSentence: '"Switching the ND to PLAN mode helps preview the entire route leg by leg."',
  },
  {
    id: 'fcu',
    term: 'FCU / Glareshield Autopilot',
    category: 'avionics',
    isSlang: false,
    shortMeaning: 'Flight Control Unit strip used to select speed, heading, altitude, and autopilot.',
    explanation:
      'On Airbus decks, pilots manage speed, heading, altitude, and vertical speed with push/pull rotary knobs. Conventionally, pushing hands control to the flight management computer ("managed") while pulling tells the aircraft to follow your manually chosen value ("selected").',
    exampleSentence: '"Push for managed, pull for selected—the classic Airbus glareshield rhythm."',
  },
  {
    id: 'qnh',
    term: 'QNH (Altimeter Setting)',
    category: 'operations',
    isSlang: false,
    shortMeaning: 'Barometric pressure setting so the altimeter reads height above sea level.',
    explanation:
      'Because atmospheric pressure changes with weather, pilots dial the local airport’s sea-level-adjusted pressure (in hPa or inHg) into the altimeter so it accurately shows altitude above mean sea level near the ground. At high cruise levels, everyone switches to standard pressure (1013 hPa / 29.92 inHg) for uniform separation.',
    exampleSentence: '"QNH 1013 set—flight level separation is synced across the whole sky."',
  },
  {
    id: 'metar',
    term: 'METAR',
    category: 'operations',
    isSlang: false,
    shortMeaning: 'Concise coded surface weather report issued by airports.',
    explanation:
      'A standardized aviation weather string giving station ID, time, wind direction/speed, visibility, clouds, temperature/dew point, and barometric pressure—updated routinely (often every 30–60 minutes).',
    exampleSentence: '"METAR reads wind 290 at 14 knots, visibility 10 km, few clouds at 3,000 feet."',
  },
  {
    id: 'squawk',
    term: 'Squawk',
    category: 'radio',
    isSlang: true,
    shortMeaning: 'The 4-digit transponder code assigned by ATC to identify your jet on radar.',
    explanation:
      'Borrowed from WWII "parrot" identification beacons, to "squawk" a code means setting four digits (0–7 each) on your transponder so ATC radar labels your track cleanly.',
    exampleSentence: '"Squawk 4215 and ident, Horizon 380 Super."',
  },
  {
    id: 'roger-wilco',
    term: 'Roger / Wilco',
    category: 'radio',
    isSlang: false,
    shortMeaning: 'Standard radio acknowledgments for "received" and "will comply."',
    explanation:
      '"Roger" means "I received and understood your last transmission"—it does NOT mean yes! "Wilco" is short for "will comply" (so saying "Roger, wilco" is redundant because wilco already implies you heard it).',
    exampleSentence: '"Climb and maintain 10,000 feet." — "Wilco, climbing to 10,000."',
  },
  {
    id: 'crm',
    term: 'CRM (Crew Resource Management)',
    category: 'operations',
    isSlang: false,
    shortMeaning: 'Using teamwork, communication, and all available tools for safe decisions.',
    explanation:
      'CRM trains pilots, cabin crew, dispatchers, and ATC to communicate clearly, speak up when something looks wrong, share workload, and avoid single-person tunnel vision.',
    exampleSentence: '"Cross-checking every altitude change is classic cockpit CRM."',
    tarushiNote:
      'This is the pick-and-roll of aviation! Nobody wins solo in a double-deck heavy—two minds, clear callouts, and trusting your teammate to flag a blind spot.',
  },
  {
    id: 'apu',
    term: 'APU (Auxiliary Power Unit)',
    category: 'systems',
    isSlang: false,
    shortMeaning: 'Compact turbine generator in the tail providing ground power and air.',
    explanation:
      'Housed in the tail cone, the APU lets a parked aircraft run lights, avionics, air conditioning, and engine-start bleed air even when the four main engines are shut off and no gate ground cart is hooked up.',
    exampleSentence: '"APU running on the tail supplies electrical power while main engines stay quiet at the gate."',
  },
  {
    id: 'wake-turbulence',
    term: 'Wake Turbulence',
    category: 'aerodynamics',
    isSlang: false,
    shortMeaning: 'Swirling wingtip vortices trailing behind any aircraft generating lift.',
    explanation:
      'High-pressure air under the wing spills around the wingtip into lower-pressure air above, forming twin counter-rotating tornadoes. Larger, heavier, slower aircraft create stronger vortices—which is why smaller jets stay well behind and above the A380’s flight path.',
    exampleSentence: '"Stay above the preceding Super’s glide path to avoid descending into its wake turbulence."',
  },
  {
    id: 'autothrust',
    term: 'Autothrust (A/THR)',
    category: 'systems',
    isSlang: false,
    shortMeaning: 'Automatic engine thrust control linked to the flight computers.',
    explanation:
      'Instead of moving the four thrust levers back and forth during flight, Airbus autothrust lets pilots leave the levers in a cruise/climb detent while the computers smoothly adjust engine power to match the target speed or thrust mode.',
    exampleSentence: '"In climb, the levers sit neatly in the CL detent while A/THR modulates all four engines."',
  },
  {
    id: 'high-bypass',
    term: 'High-Bypass Turbofan',
    category: 'systems',
    isSlang: false,
    shortMeaning: 'Jet engine where most thrust comes from a huge front fan pushing cool air.',
    explanation:
      'On giant airliners like the A380, a massive fan pulls in air; most of it bypasses the hot core to generate huge, quieter, fuel-efficient thrust while a smaller core stream powers the turbine driving the fan.',
    exampleSentence: '"All four A380 engines are quiet high-bypass turbofans designed for long-range efficiency."',
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((g) => [g.id, g]),
);

export const SLANG_TERMS = GLOSSARY_TERMS.filter((g) => g.isSlang);
