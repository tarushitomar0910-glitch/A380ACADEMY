import { describe, expect, it } from 'vitest';
import { INITIAL_PROGRESS_STATE } from '../store/academyReducer';
import { generatePopQuiz, generateTarushiReply } from '../features/instructor/tarushiEngine';

describe('tarushiEngine', () => {
  it('explains requested slang terms with context', () => {
    const slam = generateTarushiReply('What is a slam dunk in aviation?', INITIAL_PROGRESS_STATE);
    expect(slam.message.text.toLowerCase()).toContain('high');
    expect(slam.message.relatedTermIds).toContain('slam-dunk');

    const smoke = generateTarushiReply('Tell me about the magic smoke', INITIAL_PROGRESS_STATE);
    expect(smoke.message.text.toLowerCase()).toContain('circuit');
    expect(smoke.message.relatedTermIds).toContain('magic-smoke');
  });

  it('generates structured pop quizzes with valid answer indices', () => {
    const quiz = generatePopQuiz(INITIAL_PROGRESS_STATE, 'aerodynamics');
    expect(quiz.options.length).toBeGreaterThanOrEqual(4);
    expect(quiz.correctIndex).toBeGreaterThanOrEqual(0);
    expect(quiz.correctIndex).toBeLessThan(quiz.options.length);
    expect(quiz.explanation.length).toBeGreaterThan(10);
  });

  it('summarizes live student progress accurately', () => {
    const reply = generateTarushiReply('How am I progressing?', {
      ...INITIAL_PROGRESS_STATE,
      completedLessons: ['intro-1', 'intro-2'],
      inspectedCockpitItems: ['capt-pfd'],
    });
    expect(reply.message.text).toContain('2/');
    expect(reply.message.text).toContain('1');
  });
});
