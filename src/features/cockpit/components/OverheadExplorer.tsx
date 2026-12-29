import React from 'react';
import { Power, X } from 'lucide-react';
import { COCKPIT_ITEMS_BY_ID } from '../../../content/cockpitItems';
import type { CockpitTelemetry } from '../../../types';
import type { CockpitToggleKey } from '../useCockpitSim';

interface OverheadExplorerProps {
  telemetry: CockpitTelemetry;
  onToggleControl: (key: CockpitToggleKey, itemId?: string) => void;
  onInspectItem: (itemId: string) => void;
  onClose: () => void;
}

interface OverheadBlock {
  itemId: string;
  label: string;
  switches: {
    key: CockpitToggleKey;
    label: string;
    onText: string;
    offText: string;
    tone: 'cyan' | 'green' | 'amber';
  }[];
  summary: string;
}

const OVERHEAD_BLOCKS: OverheadBlock[] = [
  {
    itemId: 'ovh-elec',
    label: 'ELECTRICAL',
    summary: 'Redundant battery & AC generator bus ties',
    switches: [
      { key: 'batteriesOn', label: 'BAT 1+2', onText: 'AUTO', offText: 'OFF', tone: 'cyan' },
      { key: 'genAuto', label: 'GEN 1–4', onText: 'AUTO', offText: 'MAN', tone: 'green' },
    ],
  },
  {
    itemId: 'ovh-hyd',
    label: 'HYDRAULICS',
    summary: 'High-pressure flight control & gear actuators',
    switches: [
      { key: 'hydAuto', label: 'HYD SYS', onText: 'PRESS', offText: 'ISOL', tone: 'green' },
    ],
  },
  {
    itemId: 'ovh-fuel',
    label: 'FUEL SYSTEM',
    summary: 'Wing tank pumps & CG trim distribution',
    switches: [
      { key: 'fuelPumpsOn', label: 'PUMPS', onText: 'ON', offText: 'OFF', tone: 'green' },
    ],
  },
  {
    itemId: 'ovh-air',
    label: 'AIR / PACKS',
    summary: 'Cabin pressurization & airflow packs',
    switches: [
      { key: 'packsOn', label: 'PACK 1+2', onText: 'NORM', offText: 'OFF', tone: 'cyan' },
    ],
  },
  {
    itemId: 'ovh-apu',
    label: 'APU',
    summary: 'Tail-cone auxiliary power & start bleed air',
    switches: [
      { key: 'apuMaster', label: 'MASTER', onText: 'AVAIL', offText: 'OFF', tone: 'green' },
      { key: 'apuBleed', label: 'BLEED', onText: 'OPEN', offText: 'SHUT', tone: 'cyan' },
    ],
  },
  {
    itemId: 'ovh-antiice',
    label: 'ANTI-ICE',
    summary: 'Heated wing leading edges & engine inlets',
    switches: [
      { key: 'antiIceOn', label: 'WING/ENG', onText: 'ON', offText: 'OFF', tone: 'amber' },
    ],
  },
  {
    itemId: 'ovh-lights',
    label: 'LIGHTS & SIGNS',
    summary: 'External conspicuity & passenger cabin signs',
    switches: [
      { key: 'navLights', label: 'NAV', onText: 'ON', offText: 'OFF', tone: 'green' },
      { key: 'strobeLights', label: 'STROBE', onText: 'AUTO', offText: 'OFF', tone: 'cyan' },
      { key: 'landingLights', label: 'LDG', onText: 'ON', offText: 'OFF', tone: 'amber' },
      { key: 'seatbeltSign', label: 'SEATBELT', onText: 'ON', offText: 'OFF', tone: 'cyan' },
    ],
  },
];

/**
 * Dedicated Overhead Panel schematic explorer synced live with the 3D scene.
 * Lets learners clearly toggle systems and inspect Airbus dark-cockpit logic.
 */
export const OverheadExplorer: React.FC<OverheadExplorerProps> = ({
  telemetry,
  onToggleControl,
  onInspectItem,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#3a5275] bg-[#0c1422] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#24354e] px-5 py-4">
          <div>
            <div className="font-instrument text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">
              Dedicated Explorer · Synced With 3D Deck
            </div>
            <h2 className="text-lg font-semibold text-white">
              A380-Inspired Overhead Panel
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#283a54] p-1.5 text-slate-400 hover:bg-[#1a2940] hover:text-white"
            aria-label="Close overhead explorer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6">
          <p className="mb-4 text-xs leading-relaxed text-slate-300">
            Modern Airbus cockpits follow a <strong className="text-white">"dark cockpit" philosophy</strong>:
            when systems are healthy and in normal AUTO mode, overhead pushbuttons stay quiet and unlit.
            Amber illuminates when a system is off, isolated, or needs crew attention.{' '}
            <span className="text-amber-300">(Simplified educational simulation only.)</span>
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OVERHEAD_BLOCKS.map((block) => {
              const item = COCKPIT_ITEMS_BY_ID[block.itemId];
              return (
                <div
                  key={block.itemId}
                  className="flex flex-col rounded-lg border border-[#283a54] bg-[#121d2f] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-instrument text-xs font-bold tracking-wider text-white">
                        {block.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{block.summary}</div>
                    </div>
                    {item && (
                      <button
                        type="button"
                        onClick={() => {
                          onInspectItem(block.itemId);
                          onClose();
                        }}
                        className="font-instrument shrink-0 rounded border border-sky-500/35 bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-300 hover:bg-sky-500/20"
                      >
                        Info
                      </button>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {block.switches.map((sw) => {
                      const active = Boolean(telemetry[sw.key]);
                      return (
                        <button
                          key={sw.key}
                          type="button"
                          onClick={() => onToggleControl(sw.key, block.itemId)}
                          className={`flex min-w-[76px] flex-1 flex-col items-center rounded-md border px-2.5 py-2 transition ${
                            active
                              ? sw.tone === 'amber'
                                ? 'border-amber-400/70 bg-amber-500/18 text-amber-200'
                                : sw.tone === 'green'
                                  ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                                  : 'border-sky-400/60 bg-sky-500/15 text-sky-200'
                              : 'border-[#2f425e] bg-[#0b1220] text-slate-400 hover:border-slate-500'
                          }`}
                        >
                          <Power className="mb-1 h-3 w-3 opacity-80" />
                          <span className="font-instrument text-[10px] font-semibold">
                            {sw.label}
                          </span>
                          <span className="font-instrument mt-0.5 text-[11px] font-bold">
                            {active ? sw.onText : sw.offText}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
