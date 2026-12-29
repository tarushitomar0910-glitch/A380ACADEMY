import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageSquare,
  XCircle,
} from 'lucide-react';
import { GLOSSARY_BY_ID } from '../../content/glossary';
import { getSources } from '../../content/sources';
import { SlangChip, TarushiTipCard } from '../../components/Tarushi/TarushiUI';
import { Badge } from '../../components/ui/Primitives';
import type { Lesson } from '../../types';

interface LessonViewerProps {
  lesson: Lesson;
  completed: boolean;
  hasNext: boolean;
  onBack: () => void;
  onComplete: (lessonId: string, title: string) => void;
  onRecordQuiz: (lessonId: string, title: string, score: number, total: number) => void;
  onNext: () => void;
  onAskTarushi: (prompt: string) => void;
}

/**
 * Interactive lesson reader with structured sections, inline slang explanations,
 * Tarushi coaching intro/outro, illustrative specs, and an instant-feedback
 * knowledge check.
 */
export const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  completed,
  hasNext,
  onBack,
  onComplete,
  onRecordQuiz,
  onNext,
  onAskTarushi,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = lesson.quiz.every((q) => typeof answers[q.id] === 'number');
  const score = lesson.quiz.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const sources = getSources(lesson.sourceIds);

  const handleSubmit = () => {
    if (!allAnswered || submitted) return;
    setSubmitted(true);
    onRecordQuiz(lesson.id, lesson.title, score, lesson.quiz.length);
    onComplete(lesson.id, lesson.title);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#111b2b] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-400/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Curriculum</span>
        </button>
        <div className="flex items-center gap-2">
          <Badge tone="slate" mono>
            <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} MIN
          </Badge>
          {completed && (
            <Badge tone="green" mono>
              <CheckCircle2 className="h-3 w-3" /> COMPLETED
            </Badge>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-[#24354e] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">{lesson.subtitle}</p>
        {lesson.keyTermIds.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-instrument text-[10px] uppercase tracking-wider text-slate-500">
              Key Terms:
            </span>
            {lesson.keyTermIds.map((id) => (
              <SlangChip key={id} termId={id} />
            ))}
          </div>
        )}
      </header>

      {/* Tarushi Intro */}
      <TarushiTipCard title="Tarushi's Briefing" text={lesson.tarushiIntro} mood="happy" />

      {/* Lesson Body Sections */}
      <div className="space-y-6">
        {lesson.sections.map((section, idx) => (
          <section
            key={idx}
            className="rounded-lg border border-[#24354e] bg-[#101a2a] p-5"
          >
            <h2 className="text-lg font-semibold text-white">{section.heading}</h2>
            <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-slate-300">
              {section.body.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {section.specs && section.specs.length > 0 && (
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {section.specs.map((sp, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-md border border-[#283a54] bg-[#0a1220] px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-instrument text-[10px] uppercase tracking-wider text-slate-400">
                        {sp.label}
                      </span>
                      {sp.illustrative && (
                        <span className="font-instrument text-[9px] uppercase text-amber-400/80">
                          Illustrative
                        </span>
                      )}
                    </div>
                    <div className="font-instrument mt-1 text-sm font-semibold text-white">
                      {sp.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.callout && (
              <div
                className={`mt-4 rounded-md border p-3.5 text-xs leading-relaxed ${
                  section.callout.tone === 'slang'
                    ? 'border-amber-500/40 bg-amber-950/25 text-amber-100'
                    : section.callout.tone === 'caution'
                      ? 'border-rose-500/40 bg-rose-950/20 text-rose-100'
                      : 'border-sky-500/35 bg-sky-950/20 text-sky-100'
                }`}
              >
                <div className="font-instrument mb-1 text-[10px] font-semibold uppercase tracking-wider opacity-90">
                  {section.callout.label}
                </div>
                <p>{section.callout.text}</p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Key Terms Summary Box */}
      {lesson.keyTermIds.length > 0 && (
        <section className="rounded-lg border border-[#24354e] bg-[#0d1624] p-4">
          <div className="font-instrument mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            Quick Vocabulary Recap
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {lesson.keyTermIds.map((id) => {
              const t = GLOSSARY_BY_ID[id];
              if (!t) return null;
              return (
                <div
                  key={id}
                  className="rounded border border-[#1f2f47] bg-[#111c2d] p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-white">{t.term}</strong>
                    {t.isSlang && (
                      <span className="font-instrument text-[9px] uppercase text-amber-400">
                        Slang
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-slate-400">{t.shortMeaning}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Knowledge Check Quiz */}
      <section className="rounded-lg border border-[#3a5275] bg-[#111b2b] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#24354e] pb-3">
          <div>
            <div className="font-instrument text-[10px] font-semibold uppercase tracking-widest text-amber-400">
              Knowledge Check
            </div>
            <h2 className="text-lg font-semibold text-white">Lock It In</h2>
          </div>
          {submitted && (
            <Badge tone={score === lesson.quiz.length ? 'green' : 'amber'} mono>
              SCORE {score}/{lesson.quiz.length}
            </Badge>
          )}
        </div>

        <div className="mt-4 space-y-5">
          {lesson.quiz.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = submitted && chosen === q.correctIndex;
            const isWrong = submitted && chosen !== q.correctIndex;
            return (
              <div key={q.id} className="space-y-2.5">
                <p className="text-sm font-medium text-white">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let cls =
                      'border-[#283a54] bg-[#0b1320] text-slate-300 hover:border-sky-500/45';
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                      } else if (selected && optIdx !== q.correctIndex) {
                        cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                      }
                    } else if (selected) {
                      cls = 'border-amber-500/65 bg-amber-500/15 text-amber-200';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`flex w-full items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${cls}`}
                      >
                        <span className="font-instrument flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current text-[10px] font-bold">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {submitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        )}
                        {submitted && selected && optIdx !== q.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`rounded-md border p-3 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/35 bg-emerald-950/20 text-emerald-100'
                        : 'border-amber-500/40 bg-amber-950/20 text-amber-100'
                    }`}
                  >
                    <p>
                      <strong className="font-instrument uppercase">
                        {isCorrect ? 'Swish! ' : 'Good try — '}
                      </strong>
                      {q.explanation}
                    </p>
                    {isWrong && (
                      <p className="mt-1.5 text-amber-200/90">
                        <strong>Tarushi:</strong> {q.tarushiWrongHint}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="font-instrument rounded-md bg-amber-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Answers &amp; Complete Lesson
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="font-instrument rounded-md border border-[#283a54] bg-[#0b1320] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-sky-400/50"
              >
                Retake Quiz
              </button>
              {hasNext && (
                <button
                  type="button"
                  onClick={onNext}
                  className="font-instrument inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-emerald-400"
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={() =>
              onAskTarushi(`Can you explain "${lesson.title}" in simple terms with a basketball analogy?`)
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#0d1624] px-3 py-2 text-xs text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Ask Tarushi</span>
          </button>
        </div>
      </section>

      {submitted && (
        <TarushiTipCard
          title="Debrief"
          text={lesson.tarushiOutro}
          mood={score === lesson.quiz.length ? 'celebrate' : 'happy'}
        />
      )}

      {/* Sources */}
      {sources.length > 0 && (
        <footer className="border-t border-[#24354e] pt-4 text-[11px] text-slate-400">
          <div className="font-instrument uppercase tracking-wider text-slate-500">
            General Educational References
          </div>
          <ul className="mt-1.5 space-y-1">
            {sources.map((s) => (
              <li key={s.id}>
                • <strong className="text-slate-300">{s.title}</strong> — {s.publisher}.{' '}
                <span className="text-slate-500">{s.note}</span>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </div>
  );
};
