import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../content/achievements';
import { COCKPIT_ITEMS } from '../../content/cockpitItems';
import { CURRICULUM_MODULES, LESSONS } from '../../content/lessons';
import { SIM_SCENARIOS } from '../../content/scenarios';
import { useAcademy } from '../../store/useAcademyStore';
import { Badge, ProgressRing, SectionHeader } from '../../components/ui/Primitives';
import { TarushiTipCard } from '../../components/Tarushi/TarushiUI';

/**
 * Student Dashboard tracking persisted learning progress, module breakdowns,
 * quiz accuracy, unlockable badges, and personal learning history.
 */
export const DashboardView: React.FC = () => {
  const { state, dispatch, navigate } = useAcademy();
  const [confirmReset, setConfirmReset] = useState(false);

  const lessonPct = Math.round((state.completedLessons.length / LESSONS.length) * 100);
  const cockpitPct = Math.round(
    (state.inspectedCockpitItems.length / COCKPIT_ITEMS.length) * 100,
  );
  const simPct = Math.round((state.completedScenarios.length / SIM_SCENARIOS.length) * 100);
  const avgQuiz =
    state.quizAttempts.length > 0
      ? Math.round(
          state.quizAttempts.reduce((s, a) => s + a.percentage, 0) /
            state.quizAttempts.length,
        )
      : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <SectionHeader
        eyebrow="Saved Locally in Your Browser"
        title="Student Dashboard"
        subtitle="Track completed lessons, cockpit controls explored, quiz accuracy, milestones, and flight-deck history."
        actions={
          !confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#111b2b] px-3 py-1.5 text-xs text-slate-400 hover:border-rose-500/45 hover:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'RESET_PROGRESS' });
                  setConfirmReset(false);
                }}
                className="font-instrument inline-flex items-center gap-1 rounded-md border border-rose-500/60 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-200"
              >
                <Trash2 className="h-3.5 w-3.5" /> Confirm Wipe
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="font-instrument rounded-md border border-[#283a54] px-2.5 py-1.5 text-xs text-slate-300"
              >
                Cancel
              </button>
            </div>
          )
        }
      />

      {/* Top KPI Rings */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <RingCard
          value={lessonPct}
          color="#f59e0b"
          title="Flight School"
          detail={`${state.completedLessons.length}/${LESSONS.length} lessons`}
          onClick={() => navigate('school')}
        />
        <RingCard
          value={cockpitPct}
          color="#38bdf8"
          title="3D Cockpit"
          detail={`${state.inspectedCockpitItems.length}/${COCKPIT_ITEMS.length} controls`}
          onClick={() => navigate('cockpit')}
        />
        <RingCard
          value={simPct}
          color="#34d399"
          title="Sim Scenarios"
          detail={`${state.completedScenarios.length}/${SIM_SCENARIOS.length} cleared`}
          onClick={() => navigate('simulation')}
        />
        <RingCard
          value={avgQuiz}
          color="#e879f9"
          title="Quiz Accuracy"
          detail={
            state.quizAttempts.length > 0
              ? `${state.quizAttempts.length} attempt(s)`
              : 'No quizzes yet'
          }
          onClick={() => navigate('instructor')}
        />
      </div>

      {/* Tarushi Scouting Note */}
      <TarushiTipCard
        title="Tarushi's Logbook Note"
        mood={lessonPct >= 50 ? 'celebrate' : 'happy'}
        text={
          state.bestTouchdownVsFpm !== null
            ? `Your smoothest simulated touchdown so far is ${state.bestTouchdownVsFpm} fpm! ${
                Math.abs(state.bestTouchdownVsFpm) <= 220
                  ? 'Official Greaser Club material!'
                  : 'Keep dialing in that gentle flare to break -220 fpm!'
              }`
            : 'Everything you inspect, answer, or fly stays saved automatically in local storage. Next mission: click around the 3D Cockpit or run Calm Approach in the Flight Sim!'
        }
      />

      {/* Module Breakdown + Achievements */}
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="rounded-xl border border-[#24354e] bg-[#101a2a] p-5">
          <h2 className="text-base font-semibold text-white">Curriculum Breakdown</h2>
          <div className="mt-4 space-y-3.5">
            {CURRICULUM_MODULES.map((mod) => {
              const mods = LESSONS.filter((l) => l.moduleId === mod.id);
              const done = mods.filter((l) => state.completedLessons.includes(l.id)).length;
              const pct = Math.round((done / mods.length) * 100);
              return (
                <div key={mod.id}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">{mod.title}</span>
                    <span className="font-instrument text-slate-400">
                      {done}/{mods.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#1a283f]">
                    <div
                      className="h-full rounded-full bg-amber-400 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-[#24354e] bg-[#101a2a] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Achievements &amp; Badges</h2>
            <Badge tone="amber" mono>
              {state.unlockedAchievements.length}/{ACHIEVEMENTS.length}
            </Badge>
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = state.unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 ${
                    unlocked
                      ? 'border-amber-500/45 bg-amber-500/10'
                      : 'border-[#202f46] bg-[#0b1320] opacity-60'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded border ${
                      unlocked
                        ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                        : 'border-[#283a54] bg-[#111c2d] text-slate-500'
                    }`}
                  >
                    {unlocked ? <Award className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                  </div>
                  <div className="min-w-0">
                    <div className="font-instrument text-[9px] uppercase text-slate-400">
                      {ach.badgeCode}
                    </div>
                    <div className="text-xs font-semibold text-white">{ach.title}</div>
                    <div className="mt-0.5 text-[10px] leading-snug text-slate-400">
                      {ach.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Quiz Performance + Personal Learning History */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#24354e] bg-[#101a2a] p-5">
          <h2 className="text-base font-semibold text-white">Recent Quiz Attempts</h2>
          {state.quizAttempts.length === 0 ? (
            <p className="mt-3 text-xs text-slate-400">
              No lesson quizzes completed yet. Finish any Flight School knowledge check to see your score history here.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {state.quizAttempts.slice(0, 8).map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-md border border-[#202f46] bg-[#0b1320] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0 pr-3">
                    <div className="truncate font-medium text-white">{q.lessonTitle}</div>
                    <div className="font-instrument text-[10px] text-slate-400">
                      {new Date(q.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <Badge tone={q.percentage === 100 ? 'green' : q.percentage >= 50 ? 'amber' : 'red'} mono>
                    {q.score}/{q.total} · {q.percentage}%
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#24354e] bg-[#101a2a] p-5">
          <h2 className="text-base font-semibold text-white">Learning History</h2>
          {state.history.length === 0 ? (
            <p className="mt-3 text-xs text-slate-400">
              Your logbook is brand new! Explore the cockpit, finish a lesson, or ask Tarushi a question to start recording milestones.
            </p>
          ) : (
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
              {state.history.slice(0, 20).map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start gap-2.5 rounded-md border border-[#202f46] bg-[#0b1320] px-3 py-2 text-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-slate-100">{ev.title}</div>
                    <div className="text-[11px] text-slate-400">{ev.detail}</div>
                  </div>
                  <span className="font-instrument inline-flex shrink-0 items-center gap-1 text-[10px] text-slate-500">
                    <Clock className="h-3 w-3" />
                    {new Date(ev.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const RingCard: React.FC<{
  value: number;
  color: string;
  title: string;
  detail: string;
  onClick: () => void;
}> = ({ value, color, title, detail, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-4 rounded-xl border border-[#24354e] bg-[#101a2a] p-4 text-left transition hover:border-amber-500/45"
  >
    <ProgressRing value={value} color={color} size={74} strokeWidth={6} />
    <div>
      <div className="font-instrument text-[10px] uppercase tracking-wider text-slate-400">
        {title}
      </div>
      <div className="mt-0.5 text-sm font-semibold text-white">{detail}</div>
      <div className="mt-1 text-[11px] text-amber-400/90">Open →</div>
    </div>
  </button>
);
