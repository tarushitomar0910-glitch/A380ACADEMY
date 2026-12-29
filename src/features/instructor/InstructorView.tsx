import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Send, Sparkles, XCircle } from 'lucide-react';
import { useAcademy } from '../../store/useAcademyStore';
import { SlangChip, TarushiAvatar } from '../../components/Tarushi/TarushiUI';
import { SectionHeader } from '../../components/ui/Primitives';
import { createWelcomeMessage, generateTarushiReply } from './tarushiEngine';
import type { ChatMessage } from '../../types';

/**
 * Conversational AI Flight Instructor module featuring Tarushi.
 * Runs fully offline using our structured aviation knowledge base, progress
 * awareness, embedded interactive pop quizzes, and patient wrong-answer coaching.
 */
export const InstructorView: React.FC = () => {
  const { state, dispatch, pendingTarushiPrompt, clearPendingTarushiPrompt } = useAcademy();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(state),
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const studentMsg: ChatMessage = {
      id: `student-${Date.now()}`,
      role: 'student',
      text: trimmed,
      timestamp: Date.now(),
    };
    const { message: reply, topic } = generateTarushiReply(trimmed, state);
    setMessages((prev) => [...prev, studentMsg, reply]);
    dispatch({ type: 'RECORD_CHAT_QUESTION', topic });
    setInput('');
  };

  // Auto-send prompts forwarded from Cockpit or Flight School
  useEffect(() => {
    if (pendingTarushiPrompt) {
      sendPrompt(pendingTarushiPrompt);
      clearPendingTarushiPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingTarushiPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const answerInlineQuiz = (msgId: string, optionIdx: number) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId || !m.quiz || typeof m.answeredIndex === 'number') return m;
        const correct = optionIdx === m.quiz.correctIndex;
        dispatch({
          type: 'RECORD_CHAT_QUIZ',
          correct,
          topic: m.quiz.prompt.slice(0, 32),
        });
        return { ...m, answeredIndex: optionIdx };
      }),
    );
  };

  const renderRichText = (txt: string) => {
    const parts = txt.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((p, i) =>
      p.startsWith('**') && p.endsWith('**') ? (
        <strong key={i} className="font-semibold text-white">
          {p.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{p}</React.Fragment>
      ),
    );
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-4xl flex-col px-4 py-5 sm:px-6 lg:h-[calc(100vh-1.5rem)]">
      <SectionHeader
        eyebrow="Offline Knowledge Base · Progress-Aware Tutor"
        title="Ask Tarushi"
        subtitle="Clear explanations, basketball metaphors, pop quizzes, and patient breakdowns whenever an answer misses the mark."
      />

      {/* Quick Starter Chips */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {[
          'Quiz me!',
          'Explain fly-by-wire',
          'What is a slam dunk?',
          'Explain "the magic smoke"',
          'How do I play defense on crosswinds?',
          'How am I progressing?',
        ].map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendPrompt(chip)}
            className="font-instrument shrink-0 rounded-full border border-[#283a54] bg-[#111c2d] px-3 py-1.5 text-[11px] text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Message Stream */}
      <div className="mt-3 flex-1 space-y-4 overflow-y-auto rounded-xl border border-[#24354e] bg-[#0c1422] p-4">
        {messages.map((msg) => {
          const isTarushi = msg.role === 'tarushi';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isTarushi ? 'items-start' : 'flex-row-reverse items-start'}`}
            >
              {isTarushi && (
                <TarushiAvatar size="sm" mood={msg.mood ?? 'happy'} showBadge />
              )}
              <div
                className={`max-w-[85%] space-y-2.5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                  isTarushi
                    ? 'border-[#283a54] bg-[#131f33] text-slate-200'
                    : 'border-amber-500/40 bg-amber-500/14 text-amber-50'
                }`}
              >
                {isTarushi && (
                  <div className="font-instrument text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                    Tarushi · Flight Instructor
                  </div>
                )}
                <p>{renderRichText(msg.text)}</p>

                {/* Related Terms */}
                {msg.relatedTermIds && msg.relatedTermIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.relatedTermIds.map((id) => (
                      <SlangChip key={id} termId={id} />
                    ))}
                  </div>
                )}

                {/* Embedded Interactive Pop Quiz */}
                {msg.quiz && (
                  <div className="mt-2 space-y-2 rounded-lg border border-[#324869] bg-[#0b1321] p-3">
                    <div className="font-instrument flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                      <Sparkles className="h-3 w-3" />
                      <span>Pop Quiz</span>
                    </div>
                    <p className="text-xs font-medium text-white">{msg.quiz.prompt}</p>
                    <div className="space-y-1.5">
                      {msg.quiz.options.map((opt, idx) => {
                        const answered = typeof msg.answeredIndex === 'number';
                        const isChosen = msg.answeredIndex === idx;
                        const isCorrect = idx === msg.quiz!.correctIndex;
                        let style =
                          'border-[#283a54] bg-[#111c2d] text-slate-300 hover:border-amber-400/50';
                        if (answered) {
                          if (isCorrect) style = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                          else if (isChosen) style = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={answered}
                            onClick={() => answerInlineQuiz(msg.id, idx)}
                            className={`flex w-full items-center gap-2 rounded border px-2.5 py-2 text-left text-xs transition ${style}`}
                          >
                            <span className="font-instrument font-bold">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <span className="flex-1">{opt}</span>
                            {answered && isCorrect && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            )}
                            {answered && isChosen && !isCorrect && (
                              <XCircle className="h-3.5 w-3.5 text-rose-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {typeof msg.answeredIndex === 'number' && (
                      <div
                        className={`rounded border p-2.5 text-xs ${
                          msg.answeredIndex === msg.quiz.correctIndex
                            ? 'border-emerald-500/35 bg-emerald-950/25 text-emerald-100'
                            : 'border-amber-500/40 bg-amber-950/25 text-amber-100'
                        }`}
                      >
                        <strong>
                          {msg.answeredIndex === msg.quiz.correctIndex
                            ? 'Swish! '
                            : 'Good shot — here’s the breakdown: '}
                        </strong>
                        {msg.quiz.explanation}
                        {msg.answeredIndex !== msg.quiz.correctIndex && (
                          <p className="mt-1 text-amber-200/90">
                            {msg.quiz.tarushiWrongHint}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Follow-up Prompts */}
                {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => sendPrompt(p)}
                        className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[11px] text-sky-300 transition hover:bg-sky-500/20"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="mt-3 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Ask about the PFD, QNH, "greaser", or type "quiz me"...'
          className="flex-1 rounded-lg border border-[#283a54] bg-[#0e1726] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
};
