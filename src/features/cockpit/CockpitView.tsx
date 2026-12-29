import React, { Component, Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Camera,
  Eye,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CAMERA_PRESETS, COCKPIT_ITEMS, COCKPIT_ITEMS_BY_ID } from '../../content/cockpitItems';
import { useAcademy } from '../../store/useAcademyStore';
import { DisclaimerBanner } from '../../components/ui/Primitives';
import { TarushiAvatar } from '../../components/Tarushi/TarushiUI';
import { A380CockpitScene } from './scene/A380CockpitScene';
import { InstrumentCard } from './components/InstrumentCard';
import { OverheadExplorer } from './components/OverheadExplorer';
import { useCockpitSim } from './useCockpitSim';
import type { CockpitFlightPhase, CockpitZoneId } from '../../types';

/** Simple WebGL error boundary so environments without GPU/WebGL stay graceful. */
class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full flex-col items-center justify-center bg-[#0a1220] p-6 text-center">
          <div className="font-instrument text-sm font-semibold text-amber-400">
            WebGL 3D View Unavailable
          </div>
          <p className="mt-2 max-w-md text-xs text-slate-300">
            Your browser or graphics context couldn’t start the 3D cockpit canvas. You can still
            explore every single instrument using the Quick List and Overhead Explorer!
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Primary Interactive 3D Cockpit Module.
 * Prioritized as the signature experience of A380 Academy.
 */
export const CockpitView: React.FC = () => {
  const { state, dispatch, navigate } = useAcademy();
  const { telemetry, livePaused, setLivePaused, setPhase, toggleControl, cycleFlaps } =
    useCockpitSim();

  const [activeZone, setActiveZone] = useState<CockpitZoneId>('overview');
  const [transitionToken, setTransitionToken] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState<string | null>('capt-pfd');
  const [showOverheadModal, setShowOverheadModal] = useState(false);
  const [showListDrawer, setShowListDrawer] = useState(false);
  const [query, setQuery] = useState('');

  // Log overview visit once
  useEffect(() => {
    dispatch({ type: 'VISIT_COCKPIT_ZONE', zone: activeZone });
  }, [activeZone, dispatch]);

  const selectZone = (zone: CockpitZoneId) => {
    setActiveZone(zone);
    setTransitionToken((n) => n + 1);
  };

  const handleSelectItem = (itemId: string) => {
    const item = COCKPIT_ITEMS_BY_ID[itemId];
    if (!item) return;
    setSelectedItemId(itemId);
    dispatch({ type: 'INSPECT_COCKPIT_ITEM', itemId, itemName: item.name });
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COCKPIT_ITEMS.filter(
      (i) =>
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.zone.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q),
    );
  }, [query]);

  const selectedItem = selectedItemId ? COCKPIT_ITEMS_BY_ID[selectedItemId] : null;
  const activePreset = CAMERA_PRESETS.find((p) => p.id === activeZone) ?? CAMERA_PRESETS[0];

  const phases: { id: CockpitFlightPhase; label: string }[] = [
    { id: 'ground', label: 'Gate / Ground' },
    { id: 'approach', label: 'Final Approach' },
    { id: 'cruise', label: 'FL390 Cruise' },
  ];

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col lg:h-screen lg:overflow-hidden">
      {/* Top Control Strip */}
      <div className="space-y-2.5 border-b border-[#1f2f47] bg-[#0c1422] px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <TarushiAvatar size="sm" mood="happy" />
            <div>
              <h1 className="text-base font-semibold text-white sm:text-lg">
                Interactive 3D A380 Flight Deck
              </h1>
              <p className="font-instrument text-[11px] text-slate-400">
                {state.inspectedCockpitItems.length}/{COCKPIT_ITEMS.length} controls explored ·
                Click any screen, lever, or switch
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Flight Phase Presets */}
            <div className="flex overflow-hidden rounded-md border border-[#283a54] bg-[#09111d]">
              {phases.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPhase(p.id)}
                  className={`font-instrument px-2.5 py-1.5 text-[11px] font-medium transition ${
                    telemetry.phase === p.id
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLivePaused((v) => !v)}
              className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#121e31] px-2.5 py-1.5 text-[11px] text-slate-200 hover:border-sky-400/50"
            >
              {livePaused ? <Play className="h-3.5 w-3.5 text-emerald-400" /> : <Pause className="h-3.5 w-3.5 text-amber-400" />}
              <span>{livePaused ? 'Resume' : 'Live'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOverheadModal(true)}
              className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/12 px-2.5 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/22"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Overhead Explorer</span>
            </button>

            <button
              type="button"
              onClick={() => setShowListDrawer((v) => !v)}
              className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#121e31] px-2.5 py-1.5 text-[11px] text-slate-200 hover:border-amber-400/50"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>

        <DisclaimerBanner variant="cockpit" compact />
      </div>

      {/* Main Split Workspace: 3D Canvas + Right Inspector */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        {/* 3D Viewport */}
        <div className="relative h-[56vh] min-h-[360px] w-full shrink-0 bg-[#070d18] lg:h-full lg:min-h-0 lg:min-w-0 lg:flex-1">
          <CanvasErrorBoundary>
            <Canvas
              style={{ width: '100%', height: '100%' }}
              camera={{ fov: 50, near: 0.08, far: 60, position: [0, 1.92, 2.38] }}
              dpr={[1, 1.75]}
            >
              <Suspense fallback={null}>
                <A380CockpitScene
                  telemetry={telemetry}
                  selectedItemId={selectedItemId}
                  activeZone={activeZone}
                  transitionToken={transitionToken}
                  onSelectItem={handleSelectItem}
                />
              </Suspense>
            </Canvas>
          </CanvasErrorBoundary>

          {/* Compact Zone HUD Readout (Top Left Overlay) */}
          <div className="pointer-events-none absolute left-3 top-3 max-w-[260px] rounded-md border border-[#283a54] bg-[#09111d]/85 px-3 py-2 backdrop-blur-sm">
            <div className="font-instrument flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              <Camera className="h-3 w-3" />
              <span>{activePreset.label}</span>
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
              {activePreset.description}
            </p>
          </div>

          {/* Live Mini Telemetry Ribbon (Top Right Overlay) */}
          <div className="pointer-events-none absolute right-3 top-3 hidden gap-2 rounded-md border border-[#283a54] bg-[#09111d]/85 px-3 py-2 backdrop-blur-sm sm:flex">
            <div>
              <div className="font-instrument text-[9px] text-slate-400">IAS</div>
              <div className="font-instrument text-xs font-bold text-white">
                {Math.round(telemetry.iasKts)} kt
              </div>
            </div>
            <div className="w-px bg-[#24354e]" />
            <div>
              <div className="font-instrument text-[9px] text-slate-400">ALT</div>
              <div className="font-instrument text-xs font-bold text-emerald-400">
                {Math.round(telemetry.altitudeFt).toLocaleString()} ft
              </div>
            </div>
            <div className="w-px bg-[#24354e]" />
            <div>
              <div className="font-instrument text-[9px] text-slate-400">HDG</div>
              <div className="font-instrument text-xs font-bold text-sky-400">
                {String(Math.round(telemetry.headingDeg)).padStart(3, '0')}°
              </div>
            </div>
          </div>

          {/* Reset Camera Pill */}
          <button
            type="button"
            onClick={() => selectZone(activeZone)}
            className="font-instrument absolute bottom-16 right-3 inline-flex items-center gap-1 rounded border border-[#283a54] bg-[#0b1423]/90 px-2.5 py-1 text-[10px] text-slate-300 backdrop-blur hover:border-amber-400/50 hover:text-white"
            title="Re-center camera"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset View</span>
          </button>

          {/* Bottom Camera Zone Switcher */}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 overflow-x-auto border-t border-[#1f2f47] bg-[#09111d]/92 px-3 py-2 backdrop-blur">
            {CAMERA_PRESETS.map((preset) => {
              const active = activeZone === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectZone(preset.id)}
                  className={`font-instrument shrink-0 rounded border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'border-amber-500/60 bg-amber-500/18 text-amber-300'
                      : 'border-[#283a54] bg-[#111c2e] text-slate-300 hover:border-sky-500/40 hover:text-white'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Searchable Control Index Overlay */}
          {showListDrawer && (
            <div className="absolute inset-y-3 left-3 z-20 flex w-72 max-w-[calc(100%-1.5rem)] flex-col overflow-hidden rounded-lg border border-[#3a5275] bg-[#0c1524]/95 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-[#24354e] p-2.5">
                <Search className="h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find instrument or panel..."
                  className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowListDrawer(false)}
                  className="text-[11px] text-slate-400 hover:text-white"
                >
                  Close
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-1.5">
                {filteredItems.map((it) => {
                  const seen = state.inspectedCockpitItems.includes(it.id);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => {
                        handleSelectItem(it.id);
                        selectZone(it.zone);
                        setShowListDrawer(false);
                      }}
                      className={`flex w-full items-center justify-between rounded px-2.5 py-2 text-left text-xs transition ${
                        selectedItemId === it.id
                          ? 'bg-amber-500/18 text-amber-200'
                          : 'text-slate-300 hover:bg-[#17253b]'
                      }`}
                    >
                      <span className="truncate">{it.name}</span>
                      <span className="font-instrument ml-2 shrink-0 text-[9px] uppercase text-slate-400">
                        {seen ? '✓' : it.zone}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Inspector Column */}
        <div className="w-full min-w-0 shrink-0 lg:h-full lg:w-80 xl:w-96">
          {selectedItem ? (
            <InstrumentCard
              item={selectedItem}
              telemetry={telemetry}
              onClose={() => setSelectedItemId(null)}
              onToggleControl={toggleControl}
              onCycleFlaps={cycleFlaps}
              onAskTarushi={(prompt) => navigate('instructor', { askTarushiPrompt: prompt })}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center border-l border-[#283a54] bg-[#0e1726] p-6 text-center">
              <Eye className="h-8 w-8 text-sky-400/70" />
              <h2 className="mt-3 text-sm font-semibold text-white">
                Click Any Cockpit Control
              </h2>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-400">
                Orbit freely around the flight deck, jump between seats and panels using the bar
                below, or open the Overhead Explorer to toggle systems live.
              </p>
            </div>
          )}
        </div>
      </div>

      {showOverheadModal && (
        <OverheadExplorer
          telemetry={telemetry}
          onToggleControl={(key, itemId) => {
            toggleControl(key);
            if (itemId) handleSelectItem(itemId);
          }}
          onInspectItem={handleSelectItem}
          onClose={() => setShowOverheadModal(false)}
        />
      )}
    </div>
  );
};
