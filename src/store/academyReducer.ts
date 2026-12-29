import { ACHIEVEMENTS } from '../content/achievements';
import type {
  AcademyProgressState,
  CockpitZoneId,
  HistoryEvent,
  QuizAttempt,
  RouteId,
} from '../types';

export const STORAGE_KEY = 'a380-academy-progress-v1';

export const INITIAL_PROGRESS_STATE: AcademyProgressState = {
  completedLessons: [],
  inspectedCockpitItems: [],
  visitedCockpitZones: [],
  completedScenarios: [],
  quizAttempts: [],
  chatQuestionsAsked: 0,
  chatQuizzesAnswered: 0,
  chatQuizzesCorrect: 0,
  unlockedAchievements: [],
  history: [],
  sequentialLock: false, // Free navigation ON by default so enthusiasts can jump right in, toggleable to sequential
  lastRoute: 'home',
  bestTouchdownVsFpm: null,
};

export type AcademyAction =
  | { type: 'SET_ROUTE'; route: RouteId }
  | { type: 'TOGGLE_SEQUENTIAL_LOCK'; value?: boolean }
  | { type: 'COMPLETE_LESSON'; lessonId: string; lessonTitle: string }
  | {
      type: 'RECORD_QUIZ';
      lessonId: string;
      lessonTitle: string;
      score: number;
      total: number;
    }
  | { type: 'INSPECT_COCKPIT_ITEM'; itemId: string; itemName: string }
  | { type: 'VISIT_COCKPIT_ZONE'; zone: CockpitZoneId }
  | {
      type: 'COMPLETE_SCENARIO';
      scenarioId: string;
      scenarioTitle: string;
      touchdownVsFpm?: number | null;
    }
  | { type: 'RECORD_CHAT_QUESTION'; topic?: string }
  | { type: 'RECORD_CHAT_QUIZ'; correct: boolean; topic: string }
  | { type: 'RESET_PROGRESS' }
  | { type: 'HYDRATE'; state: AcademyProgressState };

function makeEvent(
  type: HistoryEvent['type'],
  title: string,
  detail: string,
): HistoryEvent {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    title,
    detail,
    timestamp: Date.now(),
  };
}

function withAchievements(state: AcademyProgressState): AcademyProgressState {
  const newlyUnlocked = ACHIEVEMENTS.filter(
    (ach) => !state.unlockedAchievements.includes(ach.id) && ach.check(state),
  );
  if (newlyUnlocked.length === 0) return state;

  const newEvents = newlyUnlocked.map((ach) =>
    makeEvent('achievement', `Badge Unlocked: ${ach.title}`, ach.description),
  );

  return {
    ...state,
    unlockedAchievements: [
      ...state.unlockedAchievements,
      ...newlyUnlocked.map((a) => a.id),
    ],
    history: [...newEvents, ...state.history].slice(0, 60),
  };
}

/**
 * Pure reducer governing all persisted learning state.
 * Keeping it side-effect-free makes it trivial to unit test with Vitest.
 */
export function academyReducer(
  state: AcademyProgressState,
  action: AcademyAction,
): AcademyProgressState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...INITIAL_PROGRESS_STATE, ...action.state };

    case 'SET_ROUTE':
      if (state.lastRoute === action.route) return state;
      return { ...state, lastRoute: action.route };

    case 'TOGGLE_SEQUENTIAL_LOCK':
      return {
        ...state,
        sequentialLock:
          typeof action.value === 'boolean' ? action.value : !state.sequentialLock,
      };

    case 'COMPLETE_LESSON': {
      const alreadyDone = state.completedLessons.includes(action.lessonId);
      const next: AcademyProgressState = {
        ...state,
        completedLessons: alreadyDone
          ? state.completedLessons
          : [...state.completedLessons, action.lessonId],
        history: alreadyDone
          ? state.history
          : [
              makeEvent('lesson', `Completed: ${action.lessonTitle}`, 'Flight School lesson marked complete.'),
              ...state.history,
            ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'RECORD_QUIZ': {
      const percentage =
        action.total > 0 ? Math.round((action.score / action.total) * 100) : 0;
      const attempt: QuizAttempt = {
        id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        lessonId: action.lessonId,
        lessonTitle: action.lessonTitle,
        score: action.score,
        total: action.total,
        percentage,
        timestamp: Date.now(),
      };
      const next: AcademyProgressState = {
        ...state,
        quizAttempts: [attempt, ...state.quizAttempts].slice(0, 50),
        history: [
          makeEvent(
            'quiz',
            `Quiz: ${action.lessonTitle}`,
            `Scored ${action.score}/${action.total} (${percentage}%).`,
          ),
          ...state.history,
        ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'INSPECT_COCKPIT_ITEM': {
      const already = state.inspectedCockpitItems.includes(action.itemId);
      if (already) return state;
      const next: AcademyProgressState = {
        ...state,
        inspectedCockpitItems: [...state.inspectedCockpitItems, action.itemId],
        history: [
          makeEvent('cockpit', `Inspected: ${action.itemName}`, 'Logged in Interactive Cockpit explorer.'),
          ...state.history,
        ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'VISIT_COCKPIT_ZONE': {
      if (state.visitedCockpitZones.includes(action.zone)) return state;
      const next: AcademyProgressState = {
        ...state,
        visitedCockpitZones: [...state.visitedCockpitZones, action.zone],
      };
      return withAchievements(next);
    }

    case 'COMPLETE_SCENARIO': {
      const alreadyDone = state.completedScenarios.includes(action.scenarioId);
      const vs =
        typeof action.touchdownVsFpm === 'number' && Number.isFinite(action.touchdownVsFpm)
          ? Math.round(action.touchdownVsFpm)
          : null;
      const betterBest =
        vs !== null &&
        (state.bestTouchdownVsFpm === null ||
          Math.abs(vs) < Math.abs(state.bestTouchdownVsFpm))
          ? vs
          : state.bestTouchdownVsFpm;

      const next: AcademyProgressState = {
        ...state,
        completedScenarios: alreadyDone
          ? state.completedScenarios
          : [...state.completedScenarios, action.scenarioId],
        bestTouchdownVsFpm: betterBest,
        history: [
          makeEvent(
            'scenario',
            `Scenario Cleared: ${action.scenarioTitle}`,
            vs !== null
              ? `Educational simulation complete (touchdown ${vs} fpm).`
              : 'Educational simulation complete.',
          ),
          ...state.history,
        ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'RECORD_CHAT_QUESTION': {
      const next: AcademyProgressState = {
        ...state,
        chatQuestionsAsked: state.chatQuestionsAsked + 1,
        history: [
          makeEvent(
            'chat',
            'Asked Tarushi',
            action.topic ? `Discussed: ${action.topic}` : 'AI Flight Instructor Q&A session.',
          ),
          ...state.history,
        ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'RECORD_CHAT_QUIZ': {
      const next: AcademyProgressState = {
        ...state,
        chatQuizzesAnswered: state.chatQuizzesAnswered + 1,
        chatQuizzesCorrect: state.chatQuizzesCorrect + (action.correct ? 1 : 0),
        history: [
          makeEvent(
            'quiz',
            `Tarushi Pop Quiz: ${action.topic}`,
            action.correct ? 'Nailed it on the first try!' : 'Reviewed explanation with Tarushi.',
          ),
          ...state.history,
        ].slice(0, 60),
      };
      return withAchievements(next);
    }

    case 'RESET_PROGRESS':
      return { ...INITIAL_PROGRESS_STATE };

    default:
      return state;
  }
}

export function loadProgressFromStorage(): AcademyProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return INITIAL_PROGRESS_STATE;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS_STATE;
    const parsed = JSON.parse(raw) as Partial<AcademyProgressState>;
    return {
      ...INITIAL_PROGRESS_STATE,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      inspectedCockpitItems: Array.isArray(parsed.inspectedCockpitItems)
        ? parsed.inspectedCockpitItems
        : [],
      visitedCockpitZones: Array.isArray(parsed.visitedCockpitZones)
        ? parsed.visitedCockpitZones
        : [],
      completedScenarios: Array.isArray(parsed.completedScenarios)
        ? parsed.completedScenarios
        : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return INITIAL_PROGRESS_STATE;
  }
}

export function saveProgressToStorage(state: AcademyProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}
