import { GLOSSARY_TERMS } from '../../content/glossary';
import { LESSONS } from '../../content/lessons';
import type { AcademyProgressState, ChatMessage, QuizQuestion } from '../../types';

/**
 * Offline conversational knowledge engine for Tarushi, A380 Academy's AI
 * Flight Instructor. Uses keyword/intent scoring, curriculum glossary entries,
 * and live student progress so the tutor stays warm, witty, accurate, and
 * 100% functional without any external API key.
 */

interface KnowledgeEntry {
  keywords: string[];
  topic: string;
  mood: NonNullable<ChatMessage['mood']>;
  reply: string;
  relatedTermIds?: string[];
  suggestedPrompts?: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['super', 'heavy', 'wake', 'vortex', 'vortices', 'spacing'],
    topic: 'Wake Turbulence & "Super"',
    mood: 'happy',
    reply:
      'Ah, the heavyweight title! Any aircraft over ~136,000 kg (300,000 lb) adds "Heavy" on the radio so ATC knows its wings spin up stronger wake turbulence (swirling wingtip vortices). Because the A380 sits in a league of its own, regulators gave it the "Super" category! Think of it like the biggest center driving down the lane—everyone trailing behind gives it extra breathing room.',
    relatedTermIds: ['heavy', 'wake-turbulence'],
    suggestedPrompts: ['Quiz me on wake turbulence', 'What does "pax" mean?', 'Explain the PFD'],
  },
  {
    keywords: ['slam dunk', 'steep', 'descent', 'speedbrake', 'spoiler', 'energy'],
    topic: 'Energy Management ("Slam Dunk")',
    mood: 'coaching',
    reply:
      'My favorite borrowed hoop phrase! When ATC keeps a jet high until late and clears it down fast, pilots call that a "slam dunk." Unlike basketball where you attack the rim with full force, in an A380 you stay calm: pull thrust back, use speedbrakes (wing spoilers that add drag) if needed, add flaps in stages, and arrive stabilized instead of hot and fast.',
    relatedTermIds: ['slam-dunk', 'go-around'],
    suggestedPrompts: ['What is a greaser?', 'Quiz me on aerodynamics', 'How do flaps help?'],
  },
  {
    keywords: ['greaser', 'smooth', 'landing', 'flare', 'butter', 'touchdown'],
    topic: 'Greaser Landings & Flare',
    mood: 'celebrate',
    reply:
      'A "greaser" is pilot slang for a touchdown so silky smooth you barely feel the main wheels kiss the runway—pure swish, all net! You get there with a gentle flare (raising the nose slightly just before touchdown to arrest sink rate). Just remember: on wet or slippery runways, crews purposely choose a firmer, positive touchdown so tires slice through water and brake promptly instead of floating!',
    relatedTermIds: ['greaser', 'flare'],
    suggestedPrompts: ['Teach me crosswind crab angles', 'What is "gear down and welcome"?', 'Quiz me'],
  },
  {
    keywords: ['dog-house', 'doghouse', 'fairing', 'blister', 'bump'],
    topic: 'Dog-House Fairings',
    mood: 'happy',
    reply:
      'Love that term! In aviation slang, a "dog-house" usually refers to a sleek exterior aerodynamic fairing—like the protective hump shielding satcom antennas, actuators, or sensors—shaped vaguely like a tiny peaked roof. Flight-test engineers also jokingly call certain peaked performance envelope graphs "dog-house plots." Context is everything!',
    relatedTermIds: ['dog-house'],
    suggestedPrompts: ['What is "the magic smoke"?', 'Explain the APU', 'Give me a quiz'],
  },
  {
    keywords: ['magic smoke', 'electrical', 'breaker', 'avionics fail', 'short'],
    topic: 'Electrical Protection & "The Magic Smoke"',
    mood: 'happy',
    reply:
      'Classic hangar humor! Engineers joke that every circuit box works because "the magic smoke" is sealed safely inside—if an overheating fault lets the smoke escape, the box dies. On the A380, smart circuit breakers, multiple redundant AC/DC buses, and automatic isolation keep faults contained so the magic smoke stays happily bottled up!',
    relatedTermIds: ['magic-smoke', 'ecam'],
    suggestedPrompts: ['Explain the overhead panel', 'How does the APU work?', 'Quiz me'],
  },
  {
    keywords: ['fly-by-wire', 'fbw', 'sidestick', 'joystick', 'yoke', 'computer'],
    topic: 'Fly-by-Wire & Sidesticks',
    mood: 'coaching',
    reply:
      'Here’s the signature Airbus vibe! Instead of muscling heavy steel cables, your left- or right-hand sidestick sends digital signals to redundant flight-control computers, which move hydraulic and electro-hydrostatic actuators. Bonus: clearing out the giant central yoke gives both pilots a wide-open view of the PFD and ND—plus envelope protections that act like a sharp point guard keeping the play inside the lines.',
    relatedTermIds: ['fly-by-wire', 'sidestick'],
    suggestedPrompts: ['Explain managed vs selected FCU', 'What does the PFD show?', 'Quiz me'],
  },
  {
    keywords: ['fcu', 'glareshield', 'managed', 'selected', 'autopilot', 'push', 'pull'],
    topic: 'FCU: Managed vs. Selected',
    mood: 'coaching',
    reply:
      'Remember the golden glareshield rhythm: PUSH for managed, PULL for selected! Pushing a speed/heading/altitude knob hands the ball to the Flight Management System playbook. Pulling pulls control straight back to your own manually dialed number. Always verify what’s actually active on the Flight Mode Annunciator at the top of your PFD!',
    relatedTermIds: ['fcu', 'autothrust', 'pfd'],
    suggestedPrompts: ['What is autothrust?', 'Quiz me on systems', 'Explain the EWD'],
  },
  {
    keywords: ['pfd', 'primary flight display', 'horizon', 'speed tape', 'altitude tape', 'fma'],
    topic: 'Reading the PFD',
    mood: 'happy',
    reply:
      'Think of the PFD as your flight scoreboard! Dead center is the artificial horizon (pitch and bank). Left vertical tape = airspeed. Right vertical tape = altitude (+ vertical speed needle). Bottom = heading compass. Very top ribbon = Flight Mode Annunciator showing what the automation is doing. Keep your eyes scanning lightly across all of them—never tunnel-vision on just one number!',
    relatedTermIds: ['pfd', 'qnh'],
    suggestedPrompts: ['What is the Navigation Display?', 'Explain QNH', 'Quiz me'],
  },
  {
    keywords: ['nd', 'navigation display', 'map', 'weather radar', 'waypoint'],
    topic: 'Navigation Display (ND)',
    mood: 'happy',
    reply:
      'Sitting right beside the PFD, the ND is your bird’s-eye game tape: route line, waypoints, wind vector in the corner, traffic, and weather radar blobs. My favorite trick: Captain and FO can set different zoom ranges—one guarding close near the runway while the other scans far down the route!',
    relatedTermIds: ['nd'],
    suggestedPrompts: ['What does EWD stand for?', 'Explain crosswinds', 'Quiz me'],
  },
  {
    keywords: ['ewd', 'ecam', 'system display', 'four engine', '4 engine', 'engine monitor'],
    topic: 'ECAM: EWD & System Display',
    mood: 'coaching',
    reply:
      'On the center stack, the upper EWD lines up all four high-bypass turbofans side by side (N1 thrust, EGT temp, fuel total, plus live memo/caution lines). Right below it, the System Display swaps cleanly between schematics for electrics, hydraulics, fuel, packs, and doors. No hunting across 60 tiny analog dials!',
    relatedTermIds: ['ecam', 'high-bypass'],
    suggestedPrompts: ['How do turbofans work?', 'What is the APU?', 'Quiz me'],
  },
  {
    keywords: ['apu', 'auxiliary', 'tail cone', 'bleed'],
    topic: 'APU (Auxiliary Power Unit)',
    mood: 'happy',
    reply:
      'The quiet MVP hiding in the tail cone! The APU is a compact turbine that gives the parked A380 electrical power and compressed air (for cabin cooling and starting the four big engines) when the main engines are off. Once the big four are humming, crews usually shut the APU down to save fuel.',
    relatedTermIds: ['apu'],
    suggestedPrompts: ['Explain high-bypass turbofans', 'What is "the magic smoke"?', 'Quiz me'],
  },
  {
    keywords: ['engine', 'turbofan', 'high-bypass', 'fan', 'thrust'],
    topic: 'High-Bypass Turbofans',
    mood: 'happy',
    reply:
      'Fun surprise: on a giant A380 engine, most of the thrust does NOT come from fiery jet exhaust! It comes from that colossal front fan quietly shoving a massive volume of cool "bypass" air backward around the hot core. Pushing lots of air gently beats blasting a skinny stream—way quieter and way better fuel economy.',
    relatedTermIds: ['high-bypass', 'autothrust'],
    suggestedPrompts: ['What happens in an engine-out glide?', 'Explain glide ratio', 'Quiz me'],
  },
  {
    keywords: ['crosswind', 'crab', 'drift', 'wind'],
    topic: 'Playing Defense on Crosswinds',
    mood: 'coaching',
    reply:
      'Pure basketball defense! When wind pushes from the side, your aircraft drifts sideways over the ground even if your nose points straight down the runway. So we establish a "crab angle"—pointing the nose gently into the wind so the combined motion tracks dead down the centerline. Jump into the Crosswind Landing Basics sim scenario to feel it live!',
    relatedTermIds: ['crab-angle', 'go-around'],
    suggestedPrompts: ['Explain go-arounds', 'What is a greaser?', 'Quiz me on nav'],
  },
  {
    keywords: ['glide', 'engine-out', 'ratio', 'l/d', 'stall', 'aoa', 'angle of attack'],
    topic: 'Stalls, AoA & Glide Ratio',
    mood: 'coaching',
    reply:
      'Two massive takeaways! First: stalling happens when a wing exceeds its critical Angle of Attack (AoA), NOT simply because an engine quits or speed drops. Keep the nose pitched gently to protect airflow! Second: clean airliners glide impressively far—illustrative L/D ratios often hover around 15:1 to 17:1. Dropping gear and flaps adds drag and shortens glide, so keep clean until the runway is assured.',
    relatedTermIds: ['glide-ratio', 'angle-of-attack'],
    suggestedPrompts: ['What is a slam dunk?', 'Quiz me on aerodynamics', 'Explain QNH'],
  },
  {
    keywords: ['qnh', 'altimeter', 'pressure', '1013', 'metar', 'weather'],
    topic: 'Altimeters, QNH & METAR',
    mood: 'happy',
    reply:
      'A barometric altimeter weighs the air above you! Near the ground, pilots set local airport pressure (QNH from the METAR weather report) so height reads accurately above sea level. Up high in cruise, everyone flips to Standard 1013 hPa / 29.92 inHg so traffic stays neatly separated on the exact same vertical yardstick.',
    relatedTermIds: ['qnh', 'metar'],
    suggestedPrompts: ['Quiz me on navigation', 'Explain radio slang', 'How am I progressing?'],
  },
  {
    keywords: ['squawk', 'transponder', 'roger', 'wilco', 'radio', 'atc', 'callsign'],
    topic: 'Radio Talk: Squawk, Roger & Wilco',
    mood: 'happy',
    reply:
      'Three quick wins for fluent radio talk: (1) "Squawk" means punching ATC’s 4-digit transponder code (digits 0–7) so radar tags your jet like a jersey number. (2) "Roger" only means "message received"—NOT yes! (3) "Wilco" means "will comply," so saying "Roger, wilco" is redundant.',
    relatedTermIds: ['squawk', 'roger-wilco', 'heavy'],
    suggestedPrompts: ['What is CRM?', 'Explain "deadhead"', 'Quiz me on radio'],
  },
  {
    keywords: ['crm', 'teamwork', 'crew', 'coordination', 'pick-and-roll', 'deadhead'],
    topic: 'CRM & Crew Teamwork',
    mood: 'celebrate',
    reply:
      'CRM (Crew Resource Management) is the ultimate pick-and-roll of aviation! Nobody flies a double-deck giant as a solo hero. Clear callouts, dividing Pilot Flying vs. Pilot Monitoring roles, cross-checking every altitude/mode change, and speaking up when something feels off keep the whole crew sharp. Oh—and "deadheading" is just riding as an off-duty pax to reposition for the next leg (like an away-game road trip!).',
    relatedTermIds: ['crm', 'deadhead'],
    suggestedPrompts: ['Quiz me on CRM', 'What is "gear down and welcome"?', 'Check my progress'],
  },
  {
    keywords: ['gear down and welcome', 'welcome', 'pax', 'slang'],
    topic: 'Bonus Aviation Slang',
    mood: 'happy',
    reply:
      'Here’s a fun starter pack of real pilot slang! "Pax" = passengers. "Gear down and welcome" = playful crew shorthand when the landing gear locks down on final and the flight is wrapping up smoothly. "Heavy/Super" = wake-turbulence radio class. "Greaser" = ultra-smooth landing. "Slam dunk" = steep late descent. "Dog-house" = aerodynamic fairing bump. "The magic smoke" = joking term for electronics frying!',
    relatedTermIds: ['gear-down-welcome', 'pax', 'greaser', 'slam-dunk'],
    suggestedPrompts: ['Quiz me on slang', 'Explain "dog-house"', 'How is my progress?'],
  },
];

/** Build a fresh, context-aware quiz question pulled from the shared curriculum. */
export function generatePopQuiz(progress: AcademyProgressState, topicHint = ''): QuizQuestion {
  const hint = topicHint.toLowerCase();
  const candidates = LESSONS.flatMap((l) =>
    l.quiz.map((q) => ({ ...q, moduleId: l.moduleId, lessonTitle: l.title })),
  );

  let pool = candidates;
  if (hint.includes('aero') || hint.includes('glide') || hint.includes('stall')) {
    pool = candidates.filter((c) => c.moduleId === 'aero');
  } else if (hint.includes('inst') || hint.includes('pfd') || hint.includes('nd')) {
    pool = candidates.filter((c) => c.moduleId === 'instruments');
  } else if (hint.includes('sys') || hint.includes('fcu') || hint.includes('apu') || hint.includes('engine')) {
    pool = candidates.filter((c) => c.moduleId === 'systems');
  } else if (hint.includes('nav') || hint.includes('weather') || hint.includes('qnh') || hint.includes('wind')) {
    pool = candidates.filter((c) => c.moduleId === 'nav-met');
  } else if (hint.includes('radio') || hint.includes('slang') || hint.includes('crm')) {
    pool = candidates.filter((c) => c.moduleId === 'radio-slang');
  } else if (hint.includes('wake') || hint.includes('super') || hint.includes('intro')) {
    pool = candidates.filter((c) => c.moduleId === 'intro');
  } else {
    // Prefer lessons the student hasn't completed yet!
    const unfinished = candidates.filter(
      (c) => !progress.completedLessons.some((id) => c.id.includes(id)),
    );
    if (unfinished.length > 0) pool = unfinished;
  }

  const pick = pool[Math.floor(Math.random() * pool.length)] ?? candidates[0];
  return {
    id: `${pick.id}-${Date.now()}`,
    prompt: pick.prompt,
    options: pick.options,
    correctIndex: pick.correctIndex,
    explanation: pick.explanation,
    tarushiWrongHint: pick.tarushiWrongHint,
  };
}

function makeMsg(
  role: ChatMessage['role'],
  text: string,
  extra: Partial<ChatMessage> = {},
): ChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    role,
    text,
    timestamp: Date.now(),
    ...extra,
  };
}

export function createWelcomeMessage(progress: AcademyProgressState): ChatMessage {
  const done = progress.completedLessons.length;
  const intro =
    done === 0
      ? 'Hey! I’m Tarushi—your AI flight instructor for A380 Academy. Think of this as our film room: ask me about any cockpit screen, A380 system, weird pilot slang, or say "quiz me" for a quick warm-up!'
      : `Welcome back, pilot! You’ve already wrapped ${done}/${LESSONS.length} Flight School lessons and inspected ${progress.inspectedCockpitItems.length} cockpit controls. Ready for another lap or want a pop quiz on something new?`;

  return makeMsg('tarushi', intro, {
    mood: 'happy',
    suggestedPrompts: [
      'Quiz me!',
      'Why is the A380 called a "Super"?',
      'Explain managed vs selected FCU',
      'How am I progressing?',
    ],
  });
}

/**
 * Core response generator combining intent checks, progress summaries,
 * quiz generation, glossary fallback, and warm coaching tone.
 */
export function generateTarushiReply(
  rawInput: string,
  progress: AcademyProgressState,
): { message: ChatMessage; topic: string } {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  // 1. Progress check
  if (
    lower.includes('progress') ||
    lower.includes('how am i doing') ||
    lower.includes('my score') ||
    lower.includes('stats')
  ) {
    const avgQuiz =
      progress.quizAttempts.length > 0
        ? Math.round(
            progress.quizAttempts.reduce((s, a) => s + a.percentage, 0) /
              progress.quizAttempts.length,
          )
        : null;
    const msg = makeMsg(
      'tarushi',
      `Here’s your scouting report! 📚 Lessons: ${progress.completedLessons.length}/${LESSONS.length}. 🎛️ Cockpit items inspected: ${progress.inspectedCockpitItems.length}. 🛫 Scenarios cleared: ${progress.completedScenarios.length}. 🏅 Badges unlocked: ${progress.unlockedAchievements.length}.${
        avgQuiz !== null ? ` Your lesson quiz average sits at ${avgQuiz}%!` : ' Take a lesson quiz to put a score on the board!'
      } ${
        progress.completedLessons.length < 3
          ? 'Strong opening quarter—next play, click around the 3D Cockpit or tackle Module 1!'
          : 'Serious momentum! Want me to fire a quick pop quiz to sharpen your edge?'
      }`,
      {
        mood: 'celebrate',
        suggestedPrompts: ['Quiz me!', 'Explain crosswinds', 'What is a slam dunk?'],
      },
    );
    return { message: msg, topic: 'Progress Review' };
  }

  // 2. Pop Quiz request
  if (
    lower.includes('quiz') ||
    lower.includes('test me') ||
    lower.includes('trivia') ||
    lower.includes('check my knowledge')
  ) {
    const quiz = generatePopQuiz(progress, lower);
    const msg = makeMsg(
      'tarushi',
      'Love the hustle—let’s run a quick drill! No pressure, pick your best call and I’ll break down the answer either way:',
      {
        mood: 'coaching',
        quiz,
        suggestedPrompts: ['Give me another quiz', 'How am I progressing?'],
      },
    );
    return { message: msg, topic: 'Pop Quiz' };
  }

  // 3. Best match in knowledge base
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += kw.length > 5 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return {
      message: makeMsg('tarushi', bestEntry.reply, {
        mood: bestEntry.mood,
        relatedTermIds: bestEntry.relatedTermIds,
        suggestedPrompts: bestEntry.suggestedPrompts,
      }),
      topic: bestEntry.topic,
    };
  }

  // 4. Direct glossary lookup fallback
  const termMatch = GLOSSARY_TERMS.find(
    (g) =>
      lower.includes(g.term.toLowerCase().split(' ')[0].replace(/[^a-z-]/g, '')) &&
      g.term.split(' ')[0].length >= 3,
  );
  if (termMatch) {
    const note = termMatch.tarushiNote ? ` ${termMatch.tarushiNote}` : '';
    return {
      message: makeMsg(
        'tarushi',
        `Good question on **${termMatch.term}**! ${termMatch.explanation}${note}`,
        {
          mood: 'happy',
          relatedTermIds: [termMatch.id],
          suggestedPrompts: ['Quiz me!', 'Teach me more pilot slang', 'How am I progressing?'],
        },
      ),
      topic: termMatch.term,
    };
  }

  // 5. Friendly coaching fallback
  return {
    message: makeMsg(
      'tarushi',
      `Ooh, fun angle! Right now my offline film-room playbook focuses on core A380 systems, aerodynamics, cockpit screens, weather/QNH, radio phraseology, and aviation slang—and remember, everything here is educational rather than official Airbus operating procedures. Try asking about the **PFD**, **FCU**, **crosswinds**, **engine-out glides**, **pilot slang**, or say **"quiz me"**!`,
      {
        mood: 'thinking',
        suggestedPrompts: [
          'Explain fly-by-wire',
          'What is a greaser?',
          'Quiz me!',
          'Explain "the magic smoke"',
        ],
      },
    ),
    topic: 'General Coaching',
  };
}
