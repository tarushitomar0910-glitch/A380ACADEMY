import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  Compass,
  Gauge,
  Lock,
  Plane,
  Radio,
  Unlock,
  Wind,
} from 'lucide-react';
import { CURRICULUM_MODULES, LESSONS, LESSONS_BY_ID } from '../../content/lessons';
import { useAcademy } from '../../store/useAcademyStore';
import { Badge, SectionHeader } from '../../components/ui/Primitives';
import { TarushiTipCard } from '../../components/Tarushi/TarushiUI';
import { LessonViewer } from './LessonViewer';
import { GlossaryDrawer } from './LessonGlossaryDrawer';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Plane,
  Wind,
  Gauge,
  Cpu,
  Compass,
  Radio,
};

/**
 * Flight School Curriculum module.
 * Supports both Sequential Unlock mode and Free Navigation mode.
 */
export const FlightSchoolView: React.FC = () => {
  const { state, dispatch, navigate, pendingLessonId, clearPendingLessonId } = useAcademy();
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  useEffect(() => {
    if (pendingLessonId && LESSONS_BY_ID[pendingLessonId]) {
      setActiveLessonId(pendingLessonId);
      clearPendingLessonId();
    }
  }, [pendingLessonId, clearPendingLessonId]);

  const activeLesson = activeLessonId ? LESSONS_BY_ID[activeLessonId] : null;
  const activeIdx = activeLesson ? LESSONS.findIndex((l) => l.id === activeLesson.id) : -1;

  if (activeLesson) {
    return (
      <LessonViewer
        lesson={activeLesson}
        completed={state.completedLessons.includes(activeLesson.id)}
        hasNext={activeIdx >= 0 && activeIdx < LESSONS.length - 1}
        onBack={() => setActiveLessonId(null)}
        onComplete={(lessonId, lessonTitle) =>
          dispatch({ type: 'COMPLETE_LESSON', lessonId, lessonTitle })
        }
        onRecordQuiz={(lessonId, lessonTitle, score, total) =>
          dispatch({ type: 'RECORD_QUIZ', lessonId, lessonTitle, score, total })
        }
        onNext={() => {
          const next = LESSONS[activeIdx + 1];
          if (next) setActiveLessonId(next.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onAskTarushi={(prompt) => navigate('instructor', { askTarushiPrompt: prompt })}
      />
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <SectionHeader
        eyebrow="Structured Curriculum · 6 Modules"
        title="Flight School"
        subtitle="Bite-sized, accurate A380 lessons pairing formal aviation terminology with real pilot slang explained in context."
        actions={
          <>
            <button
              type="button"
              onClick={() => dispatch({ type: 'TOGGLE_SEQUENTIAL_LOCK' })}
              className={`font-instrument inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition ${
                state.sequentialLock
                  ? 'border-amber-500/45 bg-amber-500/12 text-amber-300'
                  : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              }`}
            >
              {state.sequentialLock ? (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  <span>Sequential Unlock</span>
                </>
              ) : (
                <>
                  <Unlock className="h-3.5 w-3.5" />
                  <span>Free Navigation</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#121e31] px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50"
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-400" />
              <span>Glossary &amp; Slang</span>
            </button>
          </>
        }
      />

      <TarushiTipCard
        title="Study Game Plan"
        text={
          state.sequentialLock
            ? 'You’re in Sequential mode—each lesson unlocks once you knock out the one before it. Want to skip straight to Systems or Radio? Flip Free Navigation on anytime!'
            : 'Free Navigation is ON—jump to whichever topic fires you up most, or run modules 1 through 6 like a full training camp!'
        }
        mood="happy"
      />

      <div className="grid gap-5 md:grid-cols-2">
        {CURRICULUM_MODULES.map((mod) => {
          const Icon = ICON_MAP[mod.icon] ?? Plane;
          const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
          const doneCount = modLessons.filter((l) =>
            state.completedLessons.includes(l.id),
          ).length;

          return (
            <section
              key={mod.id}
              className="flex flex-col rounded-xl border border-[#24354e] bg-[#101a2a] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#2f425e] bg-[#172438]">
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="font-instrument text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      Module 0{mod.order}
                    </div>
                    <h2 className="text-base font-semibold text-white">{mod.title}</h2>
                  </div>
                </div>
                <Badge tone={doneCount === modLessons.length ? 'green' : 'slate'} mono>
                  {doneCount}/{modLessons.length}
                </Badge>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                {mod.description}
              </p>

              <div className="mt-4 space-y-2">
                {modLessons.map((lesson) => {
                  const globalIdx = LESSONS.findIndex((l) => l.id === lesson.id);
                  const isDone = state.completedLessons.includes(lesson.id);
                  const isUnlocked =
                    !state.sequentialLock ||
                    globalIdx === 0 ||
                    state.completedLessons.includes(LESSONS[globalIdx - 1].id);

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition ${
                        !isUnlocked
                          ? 'cursor-not-allowed border-[#1e2c42] bg-[#0c1421] opacity-55'
                          : isDone
                            ? 'border-emerald-500/30 bg-emerald-950/15 hover:border-emerald-400/50'
                            : 'border-[#283a54] bg-[#0d1624] hover:border-amber-500/50'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white truncate">
                            {lesson.title}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
                          </span>
                          <span>· {lesson.quiz.length} quiz Qs</span>
                        </div>
                      </div>
                      {!isUnlocked ? (
                        <Lock className="h-4 w-4 shrink-0 text-slate-500" />
                      ) : isDone ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <span className="font-instrument shrink-0 rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300">
                          OPEN
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <GlossaryDrawer open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
};
