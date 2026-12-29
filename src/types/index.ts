/**
 * Shared TypeScript types for A380 Academy.
 * Covers curriculum, glossary/slang, 3D cockpit, flight simulator,
 * AI instructor Tarushi, and persisted student progress.
 */

export type RouteId =
  | 'home'
  | 'cockpit'
  | 'school'
  | 'simulation'
  | 'instructor'
  | 'dashboard';

export interface SourceCitation {
  id: string;
  title: string;
  publisher: string;
  note: string;
  url?: string;
}

export type GlossaryCategory =
  | 'slang'
  | 'aerodynamics'
  | 'avionics'
  | 'systems'
  | 'operations'
  | 'radio';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: GlossaryCategory;
  isSlang: boolean;
  shortMeaning: string;
  explanation: string;
  exampleSentence: string;
  tarushiNote?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tarushiWrongHint: string;
  relatedTerms?: string[];
}

export interface LessonSection {
  heading: string;
  body: string[];
  callout?: {
    label: string;
    text: string;
    tone: 'info' | 'slang' | 'tarushi' | 'caution';
  };
  specs?: { label: string; value: string; illustrative?: boolean }[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  summary: string;
  keyTermIds: string[];
  sections: LessonSection[];
  tarushiIntro: string;
  tarushiOutro: string;
  quiz: QuizQuestion[];
  sourceIds: string[];
}

export interface CurriculumModule {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  accent: 'amber' | 'cyan' | 'green' | 'slate';
}

/* ── Interactive Cockpit Types ─────────────────────────────────── */

export type CockpitZoneId =
  | 'overview'
  | 'captain'
  | 'fo'
  | 'glareshield'
  | 'mip'
  | 'throttle'
  | 'pedestal'
  | 'overhead';

export type CockpitFlightPhase = 'ground' | 'approach' | 'cruise';

export interface CockpitTelemetry {
  phase: CockpitFlightPhase;
  iasKts: number;
  mach: number;
  altitudeFt: number;
  targetAltFt: number;
  headingDeg: number;
  targetHdgDeg: number;
  vsFpm: number;
  pitchDeg: number;
  bankDeg: number;
  n1Percent: [number, number, number, number];
  egtC: [number, number, number, number];
  fuelKg: number;
  qnhHpa: number;
  oatC: number;
  windDirDeg: number;
  windKts: number;
  autopilotOn: boolean;
  autothrustOn: boolean;
  flightDirectorOn: boolean;
  gearDown: boolean;
  flapsSetting: 'UP' | '1' | '2' | '3' | 'FULL';
  speedbrakeArmed: boolean;
  parkingBrake: boolean;
  seatbeltSign: boolean;
  strobeLights: boolean;
  landingLights: boolean;
  navLights: boolean;
  apuMaster: boolean;
  apuBleed: boolean;
  batteriesOn: boolean;
  genAuto: boolean;
  hydAuto: boolean;
  fuelPumpsOn: boolean;
  packsOn: boolean;
  antiIceOn: boolean;
  masterWarning: boolean;
  masterCaution: boolean;
}

export interface CockpitItem {
  id: string;
  name: string;
  shortLabel: string;
  zone: CockpitZoneId;
  category: 'display' | 'flight-control' | 'automation' | 'avionics' | 'propulsion' | 'overhead' | 'comms' | 'warning';
  purpose: string;
  principle: string;
  slangTermId?: string;
  tarushiTip: string;
  illustrativeNote?: string;
  readout?: (t: CockpitTelemetry) => { label: string; value: string; unit?: string; status?: 'normal' | 'active' | 'caution' };
  toggleKey?: keyof Pick<
    CockpitTelemetry,
    | 'autopilotOn'
    | 'autothrustOn'
    | 'flightDirectorOn'
    | 'gearDown'
    | 'speedbrakeArmed'
    | 'parkingBrake'
    | 'seatbeltSign'
    | 'strobeLights'
    | 'landingLights'
    | 'navLights'
    | 'apuMaster'
    | 'apuBleed'
    | 'batteriesOn'
    | 'genAuto'
    | 'hydAuto'
    | 'fuelPumpsOn'
    | 'packsOn'
    | 'antiIceOn'
    | 'masterWarning'
    | 'masterCaution'
  >;
  toggleLabel?: string;
  sourceIds?: string[];
}

export interface CameraPreset {
  id: CockpitZoneId;
  label: string;
  shortLabel: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
}

/* ── Flight Simulation Types ───────────────────────────────────── */

export interface VirtualAirport {
  id: string;
  code: string;
  name: string;
  city: string;
  runwayHeadingDeg: number;
  runwayLengthM: number;
  elevationFt: number;
  surfaceTint: string;
  skyTint: string;
  notes: string;
}

export interface SimWeather {
  windDirDeg: number;
  windSpeedKts: number;
  visibilityKm: number;
  cloudDensity: number; // 0..1
}

export type SimCameraMode = 'chase' | 'wing' | 'orbit' | 'tower';

export interface SimObjective {
  id: string;
  label: string;
  hint: string;
  check: (state: SimFlightState, weather: SimWeather, history: SimMetrics) => boolean;
}

export interface SimScenario {
  id: string;
  title: string;
  concept: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Challenge';
  airportId: string;
  briefing: string;
  tarushiCoachTip: string;
  initialState: Partial<SimFlightState>;
  initialWeather: SimWeather;
  engineOutIndex?: number; // 0..3 if an illustrative engine-out drill
  objectives: SimObjective[];
  debriefSuccess: string;
}

export interface SimFlightState {
  x: number; // meters lateral (+ right of runway centerline)
  y: number; // meters altitude AGL
  z: number; // meters along runway (negative = approach side, 0 = threshold)
  airspeedKts: number;
  headingDeg: number;
  pitchDeg: number;
  bankDeg: number;
  verticalSpeedFpm: number;
  throttle: number; // 0..1
  flaps: 0 | 1 | 2 | 3; // 0=UP, 1=CONF 1, 2=CONF 2/3, 3=FULL
  gearDown: boolean;
  enginesActive: [boolean, boolean, boolean, boolean];
  stallWarning: boolean;
  onGround: boolean;
  crashed: boolean;
  touchdownRating: null | 'greaser' | 'smooth' | 'firm' | 'hard';
  touchdownVsFpm: number | null;
  touchdownOffsetM: number | null;
  glideRatio: number;
  crosswindComponentKts: number;
  headwindComponentKts: number;
  elapsedSec: number;
  paused: boolean;
}

export interface SimMetrics {
  maxBankAbsDeg: number;
  minAirspeedKts: number;
  stableGlideSeconds: number;
  alignedSeconds: number;
  completedLanding: boolean;
}

/* ── AI Flight Instructor Types ────────────────────────────────── */

export interface ChatMessage {
  id: string;
  role: 'tarushi' | 'student';
  text: string;
  timestamp: number;
  mood?: 'happy' | 'coaching' | 'thinking' | 'celebrate';
  quiz?: QuizQuestion;
  answeredIndex?: number;
  suggestedPrompts?: string[];
  relatedTermIds?: string[];
}

/* ── Student Dashboard & Store Types ───────────────────────────── */

export interface QuizAttempt {
  id: string;
  lessonId: string;
  lessonTitle: string;
  score: number;
  total: number;
  percentage: number;
  timestamp: number;
}

export interface HistoryEvent {
  id: string;
  type: 'lesson' | 'quiz' | 'cockpit' | 'scenario' | 'achievement' | 'chat';
  title: string;
  detail: string;
  timestamp: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  badgeCode: string;
  accent: 'amber' | 'cyan' | 'green';
  check: (progress: AcademyProgressState) => boolean;
}

export interface AcademyProgressState {
  completedLessons: string[];
  inspectedCockpitItems: string[];
  visitedCockpitZones: CockpitZoneId[];
  completedScenarios: string[];
  quizAttempts: QuizAttempt[];
  chatQuestionsAsked: number;
  chatQuizzesAnswered: number;
  chatQuizzesCorrect: number;
  unlockedAchievements: string[];
  history: HistoryEvent[];
  sequentialLock: boolean;
  lastRoute: RouteId;
  bestTouchdownVsFpm: number | null;
}
