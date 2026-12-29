import React from 'react';
import { GLOSSARY_BY_ID } from '../../content/glossary';

interface TarushiAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  mood?: 'happy' | 'coaching' | 'thinking' | 'celebrate';
  showBadge?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<TarushiAvatarProps['size']>, string> = {
  xs: 'h-7 w-7',
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
};

const RING_COLORS: Record<NonNullable<TarushiAvatarProps['mood']>, string> = {
  happy: 'ring-amber-400/60',
  coaching: 'ring-sky-400/60',
  thinking: 'ring-slate-400/60',
  celebrate: 'ring-emerald-400/80',
};

/**
 * Consistent avatar treatment for Tarushi across all modules.
 * Displays her custom dark-deck illustrated portrait with mood-colored rim ring.
 */
export const TarushiAvatar: React.FC<TarushiAvatarProps> = ({
  size = 'md',
  mood = 'happy',
  showBadge = false,
  className = '',
}) => {
  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <img
        src="/images/tarushi-avatar.jpg"
        alt="Tarushi, AI Flight Instructor"
        className={`${SIZE_CLASSES[size]} rounded-full object-cover object-top ring-2 ${RING_COLORS[mood]} bg-[#0b1220]`}
      />
      {showBadge && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0a111d] bg-emerald-400"
          title="Tarushi online"
        />
      )}
    </div>
  );
};

interface TarushiTipCardProps {
  title?: string;
  text: string;
  mood?: 'happy' | 'coaching' | 'thinking' | 'celebrate';
  compact?: boolean;
  action?: React.ReactNode;
}

export const TarushiTipCard: React.FC<TarushiTipCardProps> = ({
  title = 'Tarushi Says',
  text,
  mood = 'coaching',
  compact = false,
  action,
}) => {
  return (
    <div
      className={`flex gap-3 rounded-lg border border-amber-500/25 bg-[#141f31] ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <TarushiAvatar size={compact ? 'sm' : 'md'} mood={mood} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            {title}
          </span>
          <span className="text-[11px] text-slate-400">Flight Instructor</span>
        </div>
        <p className={`mt-1 leading-relaxed text-slate-200 ${compact ? 'text-xs' : 'text-sm'}`}>
          {text}
        </p>
        {action && <div className="mt-2.5">{action}</div>}
      </div>
    </div>
  );
};

/**
 * Renders a small interactive term/slang pill that displays its full
 * explanation inline when clicked or hovered so slang is never left undefined.
 */
export const SlangChip: React.FC<{ termId: string; inlineLabel?: string }> = ({
  termId,
  inlineLabel,
}) => {
  const [open, setOpen] = React.useState(false);
  const term = GLOSSARY_BY_ID[termId];
  if (!term) return null;

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium transition ${
          term.isSlang
            ? 'border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            : 'border-sky-500/35 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
        }`}
      >
        <span className="font-instrument text-[10px] uppercase opacity-80">
          {term.isSlang ? 'SLANG' : 'TERM'}
        </span>
        <span>{inlineLabel ?? term.term}</span>
      </button>
      {open && (
        <span
          role="dialog"
          className="absolute bottom-full left-0 z-40 mb-2 block w-72 max-w-[85vw] rounded-lg border border-[#3a5275] bg-[#0e1726] p-3 text-left shadow-xl"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">{term.term}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[11px] text-slate-400 hover:text-white"
            >
              Close
            </button>
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-slate-300">
            {term.explanation}
          </span>
          <span className="mt-1.5 block border-l-2 border-amber-500/50 pl-2 text-[11px] italic text-slate-400">
            {term.exampleSentence}
          </span>
        </span>
      )}
    </span>
  );
};
