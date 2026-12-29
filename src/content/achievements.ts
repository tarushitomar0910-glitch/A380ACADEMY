import type { Achievement } from '../types';

/**
 * Unlockable milestones displayed on the Student Dashboard and toasted
 * when earned across modules.
 */
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-flight',
    title: 'First Walkaround',
    description: 'Complete your very first Flight School lesson.',
    badgeCode: 'FL-01',
    accent: 'green',
    check: (p) => p.completedLessons.length >= 1,
  },
  {
    id: 'cockpit-curious',
    title: 'Button Pusher (Safely!)',
    description: 'Inspect 5 different instruments or controls in the 3D Cockpit.',
    badgeCode: 'CK-05',
    accent: 'cyan',
    check: (p) => p.inspectedCockpitItems.length >= 5,
  },
  {
    id: 'cockpit-master',
    title: 'Flight Deck Explorer',
    description: 'Visit all 7 cockpit camera zones including the Overhead Panel.',
    badgeCode: 'CK-Z7',
    accent: 'amber',
    check: (p) => {
      const required = ['captain', 'fo', 'glareshield', 'mip', 'throttle', 'pedestal', 'overhead'];
      return required.every((z) => p.visitedCockpitZones.includes(z as never));
    },
  },
  {
    id: 'systems-geek',
    title: 'Magic Smoke Guardian',
    description: 'Inspect 12 cockpit instruments across displays, systems, and overhead.',
    badgeCode: 'AV-12',
    accent: 'cyan',
    check: (p) => p.inspectedCockpitItems.length >= 12,
  },
  {
    id: 'sharp-quiz',
    title: 'Clutch Scholar',
    description: 'Score 100% on any Flight School lesson knowledge check.',
    badgeCode: 'QZ-100',
    accent: 'amber',
    check: (p) => p.quizAttempts.some((a) => a.percentage === 100),
  },
  {
    id: 'curriculum-half',
    title: 'Halfway to Cruise',
    description: 'Complete at least 6 lessons across Flight School.',
    badgeCode: 'FS-06',
    accent: 'green',
    check: (p) => p.completedLessons.length >= 6,
  },
  {
    id: 'curriculum-complete',
    title: 'A380 Theory Graduate',
    description: 'Complete all 12 core lessons in the A380 Academy curriculum.',
    badgeCode: 'A380-G',
    accent: 'amber',
    check: (p) => p.completedLessons.length >= 12,
  },
  {
    id: 'sim-pilot',
    title: 'Line-Up Certified (Edu)',
    description: 'Complete any guided Flight Simulation scenario.',
    badgeCode: 'SM-01',
    accent: 'cyan',
    check: (p) => p.completedScenarios.length >= 1,
  },
  {
    id: 'greaser-club',
    title: 'Greaser Club',
    description: 'Butter a simulated touchdown at better than -220 fpm vertical speed.',
    badgeCode: 'GR-220',
    accent: 'amber',
    check: (p) => p.bestTouchdownVsFpm !== null && Math.abs(p.bestTouchdownVsFpm) <= 220,
  },
  {
    id: 'tarushi-regular',
    title: 'Film Room Regular',
    description: 'Ask Tarushi 3 questions or take a quick AI quiz check-in.',
    badgeCode: 'TR-03',
    accent: 'green',
    check: (p) => p.chatQuestionsAsked + p.chatQuizzesAnswered >= 3,
  },
];
