import React from 'react';
import { MessageSquare, Power, X } from 'lucide-react';
import { getSources } from '../../../content/sources';
import { SlangChip, TarushiTipCard } from '../../../components/Tarushi/TarushiUI';
import { Badge } from '../../../components/ui/Primitives';
import type { CockpitItem, CockpitTelemetry } from '../../../types';
import type { CockpitToggleKey } from '../useCockpitSim';

interface InstrumentCardProps {
  item: CockpitItem;
  telemetry: CockpitTelemetry;
  onClose: () => void;
  onToggleControl: (key: CockpitToggleKey) => void;
  onCycleFlaps?: () => void;
  onAskTarushi: (prompt: string) => void;
}

/**
 * Rich educational inspector card opened when clicking any instrument, screen,
 * lever, or overhead panel section inside the Interactive Cockpit.
 */
export const InstrumentCard: React.FC<InstrumentCardProps> = ({
  item,
  telemetry,
  onClose,
  onToggleControl,
  onCycleFlaps,
  onAskTarushi,
}) => {
  const readout = item.readout ? item.readout(telemetry) : null;
  const sources = getSources(item.sourceIds);
  const toggleActive = item.toggleKey ? Boolean(telemetry[item.toggleKey]) : false;

  return (
    <aside
      aria-label={`Inspector: ${item.name}`}
      className="flex h-full flex-col overflow-y-auto border-l border-[#283a54] bg-[#0e1726] p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#24354e] pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="cyan" mono>
              {item.zone.toUpperCase()}
            </Badge>
            <Badge tone="slate" mono>
              {item.category.toUpperCase()}
            </Badge>
          </div>
          <h2 className="mt-2 text-lg font-semibold leading-snug text-white">
            {item.name}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#283a54] p-1.5 text-slate-400 transition hover:bg-[#1a2940] hover:text-white"
          aria-label="Close instrument card"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Live Illustrative Readout */}
      {readout && (
        <div className="mt-4 flex items-center justify-between rounded-md border border-[#283a54] bg-[#09111d] px-3.5 py-2.5">
          <span className="font-instrument text-[11px] uppercase tracking-wider text-slate-400">
            {readout.label}
          </span>
          <span
            className={`font-instrument text-sm font-semibold ${
              readout.status === 'active'
                ? 'text-emerald-400'
                : readout.status === 'caution'
                  ? 'text-amber-400'
                  : 'text-slate-100'
            }`}
          >
            {readout.value}
          </span>
        </div>
      )}

      {/* Interactive Toggle / Flaps cycle */}
      {item.toggleKey && (
        <button
          type="button"
          onClick={() => onToggleControl(item.toggleKey!)}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition ${
            toggleActive
              ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
              : 'border-amber-500/45 bg-amber-500/12 text-amber-300 hover:bg-amber-500/22'
          }`}
        >
          <Power className="h-3.5 w-3.5" />
          <span>{item.toggleLabel ?? 'Toggle (Sim)'}</span>
          <span className="font-instrument ml-1 opacity-80">
            [{toggleActive ? 'ON' : 'OFF'}]
          </span>
        </button>
      )}
      {item.id === 'flaps-lever' && onCycleFlaps && (
        <button
          type="button"
          onClick={onCycleFlaps}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-sky-500/45 bg-sky-500/12 px-3 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/22"
        >
          Cycle Flaps Detent (Current: CONF {telemetry.flapsSetting})
        </button>
      )}

      {/* Purpose & Principle */}
      <div className="mt-4 space-y-3.5 text-sm">
        <div>
          <div className="font-instrument text-[10px] font-semibold uppercase tracking-widest text-amber-400">
            Purpose
          </div>
          <p className="mt-1 leading-relaxed text-slate-200">{item.purpose}</p>
        </div>

        <div>
          <div className="font-instrument text-[10px] font-semibold uppercase tracking-widest text-sky-400">
            How &amp; Why It Works
          </div>
          <p className="mt-1 leading-relaxed text-slate-300">{item.principle}</p>
        </div>

        {item.slangTermId && (
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-[#24354e] bg-[#131f31] p-2.5">
            <span className="text-[11px] text-slate-400">Related term:</span>
            <SlangChip termId={item.slangTermId} />
          </div>
        )}
      </div>

      {/* Tarushi Tip */}
      <div className="mt-4">
        <TarushiTipCard
          compact
          title="Tarushi's Tip"
          text={item.tarushiTip}
          mood="happy"
          action={
            <button
              type="button"
              onClick={() => onAskTarushi(`Tell me more about the ${item.name} in the A380 cockpit.`)}
              className="inline-flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 transition hover:bg-amber-500/20"
            >
              <MessageSquare className="h-3 w-3" />
              <span>Ask Tarushi about this</span>
            </button>
          }
        />
      </div>

      {item.illustrativeNote && (
        <p className="mt-4 rounded border border-[#24354e] bg-[#0b1320] p-2.5 text-[11px] text-slate-400">
          {item.illustrativeNote}
        </p>
      )}

      {sources.length > 0 && (
        <div className="mt-4 border-t border-[#24354e] pt-3">
          <div className="font-instrument text-[10px] uppercase tracking-wider text-slate-500">
            General Sources
          </div>
          <ul className="mt-1 space-y-1 text-[11px] text-slate-400">
            {sources.map((s) => (
              <li key={s.id}>• {s.title} ({s.publisher})</li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};
