import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { ACHIEVEMENTS } from '../content/achievements';
import {
  academyReducer,
  loadProgressFromStorage,
  saveProgressToStorage,
  type AcademyAction,
} from './academyReducer';
import type { AcademyProgressState, Achievement, RouteId } from '../types';

interface AcademyContextValue {
  state: AcademyProgressState;
  dispatch: React.Dispatch<AcademyAction>;
  activeRoute: RouteId;
  navigate: (route: RouteId, opts?: { askTarushiPrompt?: string; lessonId?: string }) => void;
  pendingTarushiPrompt: string | null;
  clearPendingTarushiPrompt: () => void;
  pendingLessonId: string | null;
  clearPendingLessonId: () => void;
  toastAchievement: Achievement | null;
  dismissToast: () => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(academyReducer, undefined, loadProgressFromStorage);
  const [activeRoute, setActiveRoute] = useState<RouteId>(() => state.lastRoute || 'home');
  const [pendingTarushiPrompt, setPendingTarushiPrompt] = useState<string | null>(null);
  const [pendingLessonId, setPendingLessonId] = useState<string | null>(null);
  const [seenAchievements, setSeenAchievements] = useState<string[]>(state.unlockedAchievements);
  const [toastAchievement, setToastAchievement] = useState<Achievement | null>(null);

  // Persist every progress change cleanly to localStorage
  useEffect(() => {
    saveProgressToStorage(state);
  }, [state]);

  // Surface a crisp toast notification when a new badge unlocks
  useEffect(() => {
    const newId = state.unlockedAchievements.find((id) => !seenAchievements.includes(id));
    if (newId) {
      const ach = ACHIEVEMENTS.find((a) => a.id === newId) ?? null;
      setSeenAchievements(state.unlockedAchievements);
      if (ach) {
        setToastAchievement(ach);
        const timer = window.setTimeout(() => setToastAchievement(null), 5000);
        return () => window.clearTimeout(timer);
      }
    }
    return undefined;
  }, [state.unlockedAchievements, seenAchievements]);

  const navigate = (
    route: RouteId,
    opts?: { askTarushiPrompt?: string; lessonId?: string },
  ) => {
    if (opts?.askTarushiPrompt) setPendingTarushiPrompt(opts.askTarushiPrompt);
    if (opts?.lessonId) setPendingLessonId(opts.lessonId);
    setActiveRoute(route);
    dispatch({ type: 'SET_ROUTE', route });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const value = useMemo<AcademyContextValue>(
    () => ({
      state,
      dispatch,
      activeRoute,
      navigate,
      pendingTarushiPrompt,
      clearPendingTarushiPrompt: () => setPendingTarushiPrompt(null),
      pendingLessonId,
      clearPendingLessonId: () => setPendingLessonId(null),
      toastAchievement,
      dismissToast: () => setToastAchievement(null),
    }),
    [state, activeRoute, pendingTarushiPrompt, pendingLessonId, toastAchievement],
  );

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
};

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used within an AcademyProvider');
  }
  return ctx;
}
