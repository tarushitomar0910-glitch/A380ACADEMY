import React from 'react';
import type { SimFlightState, SimWeather } from '../../../types';

interface SimHUDProps {
  state: SimFlightState;
  weather: SimWeather;
}

/**
 * Crisp monospaced flight instrument readout overlay matching the dark
 * flight-deck aesthetic.
 */
export const SimHUD: React.FC<SimHUDProps> = ({ state, weather }) => {
  const activeEngines = state.enginesActive.filter(Boolean).length;
  const distToThresholdM = Math.round(-state.z);

  return (
    <div className="pointer-events-none grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7">
      <Cell label="IAS" value={`${Math.round(state.airspeedKts)} kt`} accent={state.stallWarning ? 'text-rose-400 animate-annunciator' : 'text-white'} />
      <Cell label="ALT AGL" value={`${Math.round(state.y * 3.281)} ft`} accent="text-emerald-400" />
      <Cell label="V/S" value={`${state.verticalSpeedFpm >= 0 ? '+' : ''}${state.verticalSpeedFpm} fpm`} accent={state.verticalSpeedFpm < -850 ? 'text-amber-400' : 'text-sky-300'} />
      <Cell label="HDG / PITCH" value={`${String(Math.round(state.headingDeg)).padStart(3, '0')}° · ${state.pitchDeg.toFixed(1)}°`} />
      <Cell label="DIST / OFF" value={`${distToThresholdM >= 0 ? `${distToThresholdM}m` : `+${Math.abs(distToThresholdM)}m`} · ${Math.round(state.x)}m`} />
      <Cell label="L/D · ENG" value={`${state.glideRatio}:1 · ${activeEngines}/4`} accent={activeEngines < 4 ? 'text-amber-400' : 'text-emerald-400'} />
      <Cell
        label="WIND (X/W)"
        value={`${weather.windDirDeg}°/${weather.windSpeedKts}kt (${Math.abs(state.crosswindComponentKts).toFixed(0)})`}
        accent={Math.abs(state.crosswindComponentKts) > 12 ? 'text-amber-300' : 'text-slate-200'}
      />
    </div>
  );
};

const Cell: React.FC<{ label: string; value: string; accent?: string }> = ({
  label,
  value,
  accent = 'text-slate-100',
}) => (
  <div className="rounded border border-[#283a54] bg-[#080f1b]/88 px-2.5 py-1.5 backdrop-blur-sm">
    <div className="font-instrument text-[9px] uppercase tracking-wider text-slate-400">
      {label}
    </div>
    <div className={`font-instrument text-xs font-bold ${accent}`}>{value}</div>
  </div>
);
