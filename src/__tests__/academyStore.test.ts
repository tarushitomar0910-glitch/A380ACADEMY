import { describe, expect, it } from 'vitest';
import {
  INITIAL_PROGRESS_STATE,
  academyReducer,
} from '../store/academyReducer';

describe('academyReducer', () => {
  it('completes lessons idempotently and unlocks First Walkaround badge', () => {
    const afterFirst = academyReducer(INITIAL_PROGRESS_STATE, {
      type: 'COMPLETE_LESSON',
      lessonId: 'intro-1',
      lessonTitle: 'Why the A380 Is a "Super"',
    });
    expect(afterFirst.completedLessons).toEqual(['intro-1']);
    expect(afterFirst.unlockedAchievements).toContain('first-flight');

    // Duplicate completion should not duplicate ID
    const afterDup = academyReducer(afterFirst, {
      type: 'COMPLETE_LESSON',
      lessonId: 'intro-1',
      lessonTitle: 'Why the A380 Is a "Super"',
    });
    expect(afterDup.completedLessons).toHaveLength(1);
  });

  it('tracks quiz scores and unlocks Clutch Scholar on 100%', () => {
    const next = academyReducer(INITIAL_PROGRESS_STATE, {
      type: 'RECORD_QUIZ',
      lessonId: 'intro-1',
      lessonTitle: 'Intro 1',
      score: 2,
      total: 2,
    });
    expect(next.quizAttempts[0].percentage).toBe(100);
    expect(next.unlockedAchievements).toContain('sharp-quiz');
  });

  it('tracks cockpit zones and unlocks Flight Deck Explorer when all 7 visited', () => {
    const zones = ['captain', 'fo', 'glareshield', 'mip', 'throttle', 'pedestal', 'overhead'] as const;
    let state = INITIAL_PROGRESS_STATE;
    for (const z of zones) {
      state = academyReducer(state, { type: 'VISIT_COCKPIT_ZONE', zone: z });
    }
    expect(state.unlockedAchievements).toContain('cockpit-master');
  });

  it('unlocks Greaser Club badge for smooth touchdowns <= 220 fpm', () => {
    const next = academyReducer(INITIAL_PROGRESS_STATE, {
      type: 'COMPLETE_SCENARIO',
      scenarioId: 'stable-approach',
      scenarioTitle: 'Calm Approach',
      touchdownVsFpm: -165,
    });
    expect(next.bestTouchdownVsFpm).toBe(-165);
    expect(next.unlockedAchievements).toContain('greaser-club');
    expect(next.unlockedAchievements).toContain('sim-pilot');
  });
});
