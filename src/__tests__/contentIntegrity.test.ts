import { describe, expect, it } from 'vitest';
import { COCKPIT_ITEMS } from '../content/cockpitItems';
import { GLOSSARY_BY_ID } from '../content/glossary';
import { CURRICULUM_MODULES, LESSONS } from '../content/lessons';
import { SOURCES } from '../content/sources';

describe('contentIntegrity', () => {
  it('includes all required aviation slang terms explained in context', () => {
    const required = [
      'heavy',
      'slam-dunk',
      'greaser',
      'gear-down-welcome',
      'pax',
      'dog-house',
      'magic-smoke',
    ];
    for (const id of required) {
      expect(GLOSSARY_BY_ID[id]).toBeDefined();
      expect(GLOSSARY_BY_ID[id].isSlang).toBe(true);
      expect(GLOSSARY_BY_ID[id].explanation.length).toBeGreaterThan(25);
    }
  });

  it('links every lesson to a valid module, glossary terms, quiz items, and sources', () => {
    const moduleIds = new Set(CURRICULUM_MODULES.map((m) => m.id));
    for (const lesson of LESSONS) {
      expect(moduleIds.has(lesson.moduleId)).toBe(true);
      expect(lesson.quiz.length).toBeGreaterThan(0);
      for (const tid of lesson.keyTermIds) {
        expect(GLOSSARY_BY_ID[tid]).toBeDefined();
      }
      for (const sid of lesson.sourceIds) {
        expect(SOURCES[sid]).toBeDefined();
      }
    }
  });

  it('links cockpit items to valid glossary terms and non-empty Tarushi tips', () => {
    for (const item of COCKPIT_ITEMS) {
      expect(item.purpose.length).toBeGreaterThan(10);
      expect(item.principle.length).toBeGreaterThan(15);
      expect(item.tarushiTip.length).toBeGreaterThan(10);
      if (item.slangTermId) {
        expect(GLOSSARY_BY_ID[item.slangTermId]).toBeDefined();
      }
    }
  });
});
