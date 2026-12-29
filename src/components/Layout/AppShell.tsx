import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gauge,
  LayoutDashboard,
  MessageSquare,
  Plane,
  X,
} from 'lucide-react';
import { useAcademy } from '../../store/useAcademyStore';
import { TarushiAvatar } from '../Tarushi/TarushiUI';
import { LESSONS } from '../../content/lessons';
import type { RouteId } from '../../types';

const NAV_ITEMS: { id: RouteId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Briefing Room', shortLabel: 'Home', icon: Plane },
  { id: 'cockpit', label: '3D Cockpit', shortLabel: 'Cockpit', icon: Gauge },
  { id: 'school', label: 'Flight School', shortLabel: 'School', icon: BookOpen },
  { id: 'simulation', label: 'Flight Sim', shortLabel: 'Sim', icon: Compass },
  { id: 'instructor', label: 'Ask Tarushi', shortLabel: 'Tarushi', icon: MessageSquare },
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Progress', icon: LayoutDashboard },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeRoute, navigate, state, toastAchievement, dismissToast } = useAcademy();
  const pct = Math.round((state.completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="flex min-h-screen bg-[#0a111d] text-[#e8eef7]">
      {/* Desktop / Tablet Left Navigation Rail */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-[#1f2f47] bg-[#080e18] lg:flex">
        {/* Brand Header */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3 border-b border-[#1f2f47] px-5 py-4 text-left transition hover:bg-[#0e1726]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/10">
            <Plane className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="font-instrument text-sm font-bold tracking-wider text-white">
              A380 ACADEMY
            </div>
            <div className="font-instrument text-[10px] uppercase tracking-[0.16em] text-slate-400">
              EDU FLIGHT DECK
            </div>
          </div>
        </button>

        {/* Nav Links */}
        <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            const isPriority = item.id === 'cockpit';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`group flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'border border-amber-500/40 bg-amber-500/12 text-amber-300'
                    : 'border border-transparent text-slate-300 hover:bg-[#121d2f] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${
                      active ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                {isPriority && !active && (
                  <span className="font-instrument rounded border border-sky-500/35 bg-sky-500/10 px-1.5 py-0.5 text-[9px] uppercase text-sky-300">
                    3D
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Compact Progress + Tarushi Footer */}
        <div className="space-y-3 border-t border-[#1f2f47] p-4">
          <div className="rounded-md border border-[#24354e] bg-[#0f1928] p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-instrument uppercase tracking-wider text-slate-400">
                Syllabus
              </span>
              <span className="font-instrument font-semibold text-amber-400">{pct}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1e2d44]">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="font-instrument mt-1.5 text-[10px] text-slate-400">
              {state.completedLessons.length}/{LESSONS.length} lessons ·{' '}
              {state.unlockedAchievements.length} badges
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('instructor')}
            className="flex w-full items-center gap-2.5 rounded-md border border-[#24354e] bg-[#0f1928] p-2.5 text-left transition hover:border-amber-500/40"
          >
            <TarushiAvatar size="sm" mood="happy" showBadge />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-white">Tarushi</div>
              <div className="truncate text-[10px] text-slate-400">Ask anything or quiz me</div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        {/* Compact Top Bar for Mobile / Tablet */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#1f2f47] bg-[#080e18]/95 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded border border-amber-500/40 bg-amber-500/10">
              <Plane className="h-4 w-4 text-amber-400" />
            </div>
            <span className="font-instrument text-sm font-bold tracking-wider text-white">
              A380 ACADEMY
            </span>
          </button>
          <span className="font-instrument rounded border border-[#283a54] bg-[#111b2b] px-2 py-1 text-[10px] text-amber-300">
            {pct}% DONE
          </span>
        </header>

        <main className={activeRoute === 'cockpit' ? 'flex-1 pb-20 lg:pb-0' : 'flex-1 pb-20 lg:pb-6'}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="pb-safe fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[#1f2f47] bg-[#080e18]/95 px-1 pt-1.5 backdrop-blur lg:hidden"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center gap-0.5 rounded px-2 py-1 text-[10px] font-medium transition ${
                active ? 'text-amber-400' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Achievement Unlocked Toast */}
      {toastAchievement && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 flex max-w-xs items-start gap-3 rounded-lg border border-amber-500/50 bg-[#101a2a] p-3.5 shadow-2xl lg:bottom-auto lg:top-4"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-amber-400/40 bg-amber-500/15">
            <Award className="h-5 w-5 text-amber-400" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-instrument text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              Badge Unlocked · {toastAchievement.badgeCode}
            </div>
            <div className="text-sm font-semibold text-white">{toastAchievement.title}</div>
            <div className="mt-0.5 text-xs text-slate-300">{toastAchievement.description}</div>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            className="text-slate-400 hover:text-white"
            aria-label="Dismiss badge notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
