import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../../content/glossary';
import { Badge } from '../../components/ui/Primitives';

interface GlossaryDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Searchable aviation terminology and slang dictionary so learners can look up
 * formal terms and real pilot slang at any time.
 */
export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [onlySlang, setOnlySlang] = useState(false);

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (onlySlang && !t.isSlang) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.shortMeaning.toLowerCase().includes(q) ||
        t.explanation.toLowerCase().includes(q)
      );
    });
  }, [query, onlySlang]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#3a5275] bg-[#0c1422] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#24354e] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-amber-400" />
            <div>
              <h2 className="text-base font-semibold text-white">Aviation Glossary &amp; Slang</h2>
              <p className="text-[11px] text-slate-400">
                {GLOSSARY_TERMS.length} terms explained in context
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#283a54] p-1.5 text-slate-400 hover:text-white"
            aria-label="Close glossary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5 border-b border-[#24354e] p-4">
          <div className="flex items-center gap-2 rounded-md border border-[#283a54] bg-[#09111d] px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search "greaser", "QNH", "dog-house"...'
              className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOnlySlang(false)}
              className={`font-instrument rounded border px-2.5 py-1 text-[11px] ${
                !onlySlang
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-300'
                  : 'border-[#283a54] text-slate-400'
              }`}
            >
              All ({GLOSSARY_TERMS.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlySlang(true)}
              className={`font-instrument rounded border px-2.5 py-1 text-[11px] ${
                onlySlang
                  ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                  : 'border-[#283a54] text-slate-400'
              }`}
            >
              Slang Only ({GLOSSARY_TERMS.filter((t) => t.isSlang).length})
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {terms.map((t) => (
            <div key={t.id} className="rounded-lg border border-[#24354e] bg-[#111c2d] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{t.term}</h3>
                <Badge tone={t.isSlang ? 'amber' : 'cyan'} mono>
                  {t.isSlang ? 'SLANG' : t.category.toUpperCase()}
                </Badge>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.explanation}</p>
              <p className="mt-2 border-l-2 border-amber-500/40 pl-2 text-[11px] italic text-slate-400">
                {t.exampleSentence}
              </p>
              {t.tarushiNote && (
                <p className="mt-2 rounded bg-[#0c1422] px-2.5 py-1.5 text-[11px] text-amber-200/90">
                  <strong className="font-instrument text-amber-400">Tarushi:</strong>{' '}
                  {t.tarushiNote}
                </p>
              )}
            </div>
          ))}
          {terms.length === 0 && (
            <p className="py-8 text-center text-xs text-slate-400">
              No matching terms found. Try another keyword!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
