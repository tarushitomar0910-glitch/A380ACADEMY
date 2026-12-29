import React from 'react';
import { AlertTriangle, BookOpen, ShieldAlert } from 'lucide-react';

interface DisclaimerBannerProps {
  variant?: 'cockpit' | 'simulation';
  compact?: boolean;
}

/**
 * Persistent educational-use disclaimer displayed prominently on the
 * Interactive Cockpit and Flight Simulation screens.
 */
export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  variant = 'simulation',
  compact = false,
}) => {
  const text =
    variant === 'simulation'
      ? 'Educational simulator only — not an actual Airbus A380 operating procedure, checklist, or limitation. Provides zero flight qualification or certification.'
      : 'Educational flight-deck explorer — simplified layout and illustrative readouts only. Not real Airbus procedures, checklists, or flight qualification.';

  return (
    <div
      role="note"
      aria-label="Educational disclaimer"
      className={`flex items-center gap-2.5 rounded-md border border-amber-500/40 bg-amber-950/35 text-amber-200 ${
        compact ? 'px-3 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
      }`}
    >
      {variant === 'simulation' ? (
        <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
      ) : (
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
      )}
      <span className="leading-snug">
        <strong className="font-instrument uppercase tracking-wider text-amber-300">
          Edu Only:
        </strong>{' '}
        {text}
      </span>
    </div>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: 'amber' | 'cyan' | 'green' | 'slate' | 'red';
  mono?: boolean;
}

const BADGE_STYLES: Record<NonNullable<BadgeProps['tone']>, string> = {
  amber: 'border-amber-500/35 bg-amber-500/12 text-amber-300',
  cyan: 'border-sky-500/35 bg-sky-500/12 text-sky-300',
  green: 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300',
  slate: 'border-slate-600/60 bg-slate-800/70 text-slate-300',
  red: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
};

export const Badge: React.FC<BadgeProps> = ({ children, tone = 'slate', mono = false }) => (
  <span
    className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium ${
      mono ? 'font-instrument' : ''
    } ${BADGE_STYLES[tone]}`}
  >
    {children}
  </span>
);

interface ProgressRingProps {
  value: number; // 0..100
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 84,
  strokeWidth = 7,
  color = '#f59e0b',
  label,
  sublabel,
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#1e2d44"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-instrument text-base font-bold text-white">
          {label ?? `${Math.round(clamped)}%`}
        </span>
        {sublabel && <span className="text-[10px] text-slate-400">{sublabel}</span>}
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}> = ({ eyebrow, title, subtitle, actions }) => (
  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#24354e] pb-4">
    <div>
      {eyebrow && (
        <div className="font-instrument mb-1 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h1>
      {subtitle && <p className="mt-1 max-w-2xl text-sm text-slate-400">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
);
