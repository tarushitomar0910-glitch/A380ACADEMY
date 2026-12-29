import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Cloud,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AIRPORT_BY_ID, SIM_SCENARIOS, VIRTUAL_AIRPORTS } from '../../content/scenarios';
import { useAcademy } from '../../store/useAcademyStore';
import { Badge, DisclaimerBanner } from '../../components/ui/Primitives';
import { TarushiTipCard } from '../../components/Tarushi/TarushiUI';
import { FlightSimScene } from './scene/FlightSimScene';
import { SimHUD } from './components/SimHUD';
import {
  INITIAL_SIM_METRICS,
  createScenarioState,
  stepFlightPhysics,
  updateSimMetrics,
  type SimControlInputs,
} from './flightPhysics';
import type {
  SimCameraMode,
  SimFlightState,
  SimMetrics,
  SimWeather,
} from '../../types';

/**
 * Simplified 3D Flight Simulation module.
 * Features exterior A380 views, virtual airports, adjustable weather,
 * keyboard + touch/button flight controls, guided single-concept scenarios,
 * and persistent educational-use disclaimers.
 */
export const SimulationView: React.FC = () => {
  const { state: progress, dispatch } = useAcademy();
  const [scenarioId, setScenarioId] = useState(SIM_SCENARIOS[0].id);
  const scenario = SIM_SCENARIOS.find((s) => s.id === scenarioId) ?? SIM_SCENARIOS[0];
  const [airportId, setAirportId] = useState(scenario.airportId);
  const airport = AIRPORT_BY_ID[airportId] ?? VIRTUAL_AIRPORTS[0];

  const [weather, setWeather] = useState<SimWeather>(scenario.initialWeather);
  const [cameraMode, setCameraMode] = useState<SimCameraMode>('chase');
  const [hudState, setHudState] = useState<SimFlightState>(() => createScenarioState(scenario));
  const [metrics, setMetrics] = useState<SimMetrics>(INITIAL_SIM_METRICS);

  const flightStateRef = useRef<SimFlightState>(createScenarioState(scenario));
  const metricsRef = useRef<SimMetrics>(INITIAL_SIM_METRICS);
  const keysRef = useRef<Record<string, boolean>>({});
  const buttonInputsRef = useRef<SimControlInputs>({
    pitchInput: 0,
    rollInput: 0,
    throttleDelta: 0,
  });
  const uiSyncTimer = useRef(0);
  const scenarioLoggedRef = useRef<string | null>(null);

  const loadScenario = useCallback((id: string) => {
    const next = SIM_SCENARIOS.find((s) => s.id === id) ?? SIM_SCENARIOS[0];
    setScenarioId(next.id);
    setAirportId(next.airportId);
    setWeather(next.initialWeather);
    const fresh = createScenarioState(next);
    flightStateRef.current = fresh;
    metricsRef.current = INITIAL_SIM_METRICS;
    scenarioLoggedRef.current = null;
    setHudState(fresh);
    setMetrics(INITIAL_SIM_METRICS);
  }, []);

  const resetCurrent = () => {
    const fresh = createScenarioState(scenario);
    flightStateRef.current = fresh;
    metricsRef.current = INITIAL_SIM_METRICS;
    scenarioLoggedRef.current = null;
    setHudState(fresh);
    setMetrics(INITIAL_SIM_METRICS);
  };

  // Keyboard flight controls
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (e.code === 'KeyG') {
        flightStateRef.current = {
          ...flightStateRef.current,
          gearDown: !flightStateRef.current.gearDown,
        };
        setHudState(flightStateRef.current);
      }
      if (e.code === 'KeyF') {
        const nextFlaps = ((flightStateRef.current.flaps + 1) % 4) as 0 | 1 | 2 | 3;
        flightStateRef.current = { ...flightStateRef.current, flaps: nextFlaps };
        setHudState(flightStateRef.current);
      }
      if (e.code === 'Space') {
        e.preventDefault();
        flightStateRef.current = {
          ...flightStateRef.current,
          paused: !flightStateRef.current.paused,
        };
        setHudState(flightStateRef.current);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  const onTick = useCallback(
    (dt: number) => {
      const k = keysRef.current;
      const b = buttonInputsRef.current;
      const inputs: SimControlInputs = {
        pitchInput:
          (k.ArrowUp || k.KeyS ? 1 : 0) - (k.ArrowDown || k.KeyW ? 1 : 0) + b.pitchInput,
        rollInput:
          (k.ArrowRight || k.KeyD ? 1 : 0) - (k.ArrowLeft || k.KeyA ? 1 : 0) + b.rollInput,
        throttleDelta:
          (k.KeyE || k.Equal ? 1 : 0) - (k.KeyQ || k.Minus ? 1 : 0) + b.throttleDelta,
      };

      const next = stepFlightPhysics(
        flightStateRef.current,
        inputs,
        weather,
        airport.runwayHeadingDeg,
        dt,
      );
      flightStateRef.current = next;
      metricsRef.current = updateSimMetrics(metricsRef.current, next, dt);

      // Trigger achievement/progress logging once upon safe touchdown
      if (next.onGround && !next.crashed && scenarioLoggedRef.current !== scenario.id) {
        scenarioLoggedRef.current = scenario.id;
        dispatch({
          type: 'COMPLETE_SCENARIO',
          scenarioId: scenario.id,
          scenarioTitle: scenario.title,
          touchdownVsFpm: next.touchdownVsFpm,
        });
      }

      // Throttle React state HUD sync (~10 Hz) to keep 3D buttery smooth
      uiSyncTimer.current += dt;
      if (uiSyncTimer.current >= 0.09 || next.onGround !== hudState.onGround) {
        uiSyncTimer.current = 0;
        setHudState(next);
        setMetrics(metricsRef.current);
      }
    },
    [weather, airport.runwayHeadingDeg, scenario.id, scenario.title, dispatch, hudState.onGround],
  );

  const toggleGear = () => {
    flightStateRef.current = {
      ...flightStateRef.current,
      gearDown: !flightStateRef.current.gearDown,
    };
    setHudState(flightStateRef.current);
  };

  const cycleFlaps = () => {
    const next = ((flightStateRef.current.flaps + 1) % 4) as 0 | 1 | 2 | 3;
    flightStateRef.current = { ...flightStateRef.current, flaps: next };
    setHudState(flightStateRef.current);
  };

  const togglePause = () => {
    flightStateRef.current = {
      ...flightStateRef.current,
      paused: !flightStateRef.current.paused,
    };
    setHudState(flightStateRef.current);
  };

  const holdBtn = (key: keyof SimControlInputs, val: number) => ({
    onPointerDown: () => {
      buttonInputsRef.current[key] = val;
    },
    onPointerUp: () => {
      buttonInputsRef.current[key] = 0;
    },
    onPointerLeave: () => {
      buttonInputsRef.current[key] = 0;
    },
  });

  const flapLabels = ['UP', 'CONF 1', 'CONF 2/3', 'FULL'];

  return (
    <div className="mx-auto max-w-[1440px] space-y-4 px-4 py-4 sm:px-6">
      {/* Persistent Disclaimer Banner */}
      <DisclaimerBanner variant="simulation" />

      {/* Top Scenario Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-white sm:text-2xl">
            Simplified 3D Flight Simulation
          </h1>
          <p className="text-xs text-slate-400">
            Guided single-concept scenarios with adjustable virtual weather &amp; airports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Choose virtual airport"
            value={airportId}
            onChange={(e) => setAirportId(e.target.value)}
            className="font-instrument rounded-md border border-[#283a54] bg-[#111b2b] px-2.5 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
          >
            {VIRTUAL_AIRPORTS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.code} — {a.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={togglePause}
            className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-[#283a54] bg-[#111b2b] px-3 py-1.5 text-xs text-slate-200 hover:border-amber-400/50"
          >
            {hudState.paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-400" /> Resume
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-400" /> Pause
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetCurrent}
            className="font-instrument inline-flex items-center gap-1.5 rounded-md border border-amber-500/45 bg-amber-500/12 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/22"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {SIM_SCENARIOS.map((sc) => {
          const active = sc.id === scenarioId;
          const done = progress.completedScenarios.includes(sc.id);
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => loadScenario(sc.id)}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-left transition ${
                active
                  ? 'border-amber-500/60 bg-amber-500/14'
                  : 'border-[#24354e] bg-[#101a2a] hover:border-sky-500/45'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">{sc.title}</span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </div>
              <div className="font-instrument mt-0.5 text-[10px] text-slate-400">
                {sc.difficulty.toUpperCase()} · {sc.concept}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: 3D Viewport + Side Panel */}
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {/* 3D Canvas */}
          <div className="relative h-[430px] overflow-hidden rounded-xl border border-[#283a54] bg-[#0a1322] sm:h-[490px]">
            <Canvas camera={{ fov: 50, near: 0.5, far: 2500, position: [0, 52, -520] }}>
              <Suspense fallback={null}>
                <FlightSimScene
                  flightStateRef={flightStateRef}
                  weather={weather}
                  airport={airport}
                  cameraMode={cameraMode}
                  onTick={onTick}
                />
              </Suspense>
            </Canvas>

            {/* Top HUD Readout */}
            <div className="absolute inset-x-2.5 top-2.5">
              <SimHUD state={hudState} weather={weather} />
            </div>

            {/* Stall Warning */}
            {hudState.stallWarning && !hudState.onGround && (
              <div className="animate-annunciator absolute left-1/2 top-20 -translate-x-1/2 rounded-md border border-rose-500 bg-rose-950/90 px-4 py-1.5 font-instrument text-xs font-bold uppercase tracking-widest text-rose-200">
                <AlertTriangle className="mr-1.5 inline h-3.5 w-3.5" />
                STALL WARNING — LOWER NOSE / ADD POWER
              </div>
            )}

            {/* Touchdown Debrief Overlay */}
            {hudState.onGround && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]">
                <div className="w-full max-w-md rounded-xl border border-[#3a5275] bg-[#0e1726] p-5 text-center shadow-2xl">
                  <Badge tone={hudState.crashed ? 'red' : hudState.touchdownRating === 'greaser' ? 'amber' : 'green'} mono>
                    {hudState.crashed
                      ? 'HARD / OFF-RUNWAY — TRY AGAIN'
                      : `${hudState.touchdownRating?.toUpperCase()} TOUCHDOWN!`}
                  </Badge>
                  <div className="font-instrument mt-3 text-2xl font-bold text-white">
                    {hudState.touchdownVsFpm} fpm
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Centerline offset: {hudState.touchdownOffsetM} m · Gear:{' '}
                    {hudState.gearDown ? 'DOWN' : 'UP'}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-200">
                    {hudState.crashed
                      ? 'No stress—every great pilot drills approaches! Lower gear, aim gently down the centerline, and ease the nose up just before touchdown.'
                      : hudState.touchdownRating === 'greaser'
                        ? `Total swish! ${scenario.debriefSuccess}`
                        : scenario.debriefSuccess}
                  </p>
                  <button
                    type="button"
                    onClick={resetCurrent}
                    className="font-instrument mt-4 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-400"
                  >
                    Fly Scenario Again
                  </button>
                </div>
              </div>
            )}

            {/* Camera View Selector */}
            <div className="absolute bottom-2.5 left-2.5 flex gap-1.5">
              {(['chase', 'wing', 'tower', 'orbit'] as SimCameraMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCameraMode(mode)}
                  className={`font-instrument rounded border px-2.5 py-1 text-[10px] font-semibold uppercase transition ${
                    cameraMode === mode
                      ? 'border-amber-500/60 bg-amber-500/20 text-amber-300'
                      : 'border-[#283a54] bg-[#0a1220]/85 text-slate-300 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Flight Controls Bar (touch & desktop friendly) */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#24354e] bg-[#101a2a] p-3">
            <div className="flex items-center gap-1.5">
              <span className="font-instrument mr-1 text-[10px] uppercase text-slate-400">
                Flight:
              </span>
              <button type="button" {...holdBtn('rollInput', -1)} className="rounded border border-[#283a54] bg-[#162336] p-2 text-slate-200 active:bg-amber-500/25" title="Bank Left (A / Left)">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" {...holdBtn('pitchInput', 1)} className="rounded border border-[#283a54] bg-[#162336] p-2 text-slate-200 active:bg-amber-500/25" title="Nose Up (S / Up)">
                <ArrowUp className="h-4 w-4" />
              </button>
              <button type="button" {...holdBtn('pitchInput', -1)} className="rounded border border-[#283a54] bg-[#162336] p-2 text-slate-200 active:bg-amber-500/25" title="Nose Down (W / Down)">
                <ArrowDown className="h-4 w-4" />
              </button>
              <button type="button" {...holdBtn('rollInput', 1)} className="rounded border border-[#283a54] bg-[#162336] p-2 text-slate-200 active:bg-amber-500/25" title="Bank Right (D / Right)">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex min-w-[180px] flex-1 items-center gap-2.5 px-2">
              <span className="font-instrument text-[10px] uppercase text-slate-400">
                THR
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(hudState.throttle * 100)}
                onChange={(e) => {
                  const val = Number(e.target.value) / 100;
                  flightStateRef.current = { ...flightStateRef.current, throttle: val };
                  setHudState(flightStateRef.current);
                }}
                className="deck-slider"
                aria-label="Throttle percentage"
              />
              <span className="font-instrument w-10 text-right text-xs font-bold text-amber-300">
                {Math.round(hudState.throttle * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleFlaps}
                className="font-instrument rounded border border-sky-500/40 bg-sky-500/12 px-2.5 py-1.5 text-[11px] font-semibold text-sky-300"
              >
                FLAPS: {flapLabels[hudState.flaps]} [F]
              </button>
              <button
                type="button"
                onClick={toggleGear}
                className={`font-instrument rounded border px-2.5 py-1.5 text-[11px] font-semibold ${
                  hudState.gearDown
                    ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                    : 'border-amber-500/45 bg-amber-500/12 text-amber-300'
                }`}
              >
                GEAR: {hudState.gearDown ? 'DN' : 'UP'} [G]
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Panel: Briefing, Objectives & Weather Controls */}
        <aside className="space-y-4">
          <div className="rounded-xl border border-[#24354e] bg-[#101a2a] p-4">
            <div className="flex items-center justify-between">
              <Badge tone="amber" mono>
                {scenario.difficulty.toUpperCase()}
              </Badge>
              <span className="font-instrument text-[10px] text-slate-400">
                {airport.code}
              </span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">{scenario.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {scenario.briefing}
            </p>

            <div className="mt-4 space-y-2 border-t border-[#24354e] pt-3">
              <div className="font-instrument text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                Scenario Objectives
              </div>
              {scenario.objectives.map((obj) => {
                const done = obj.check(hudState, weather, metrics);
                return (
                  <div
                    key={obj.id}
                    className={`flex items-start gap-2 rounded border px-2.5 py-2 text-xs ${
                      done
                        ? 'border-emerald-500/35 bg-emerald-950/20 text-emerald-200'
                        : 'border-[#24354e] bg-[#0b1320] text-slate-300'
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        done ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    />
                    <div>
                      <div className="font-medium">{obj.label}</div>
                      {!done && <div className="mt-0.5 text-[10px] text-slate-400">{obj.hint}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <TarushiTipCard
            compact
            title="Tarushi's Coach Tip"
            text={scenario.tarushiCoachTip}
            mood="coaching"
          />

          {/* Weather Sliders */}
          <div className="rounded-xl border border-[#24354e] bg-[#101a2a] p-4">
            <div className="font-instrument mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              <Cloud className="h-3.5 w-3.5" />
              <span>Weather Controls</span>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-slate-400">Wind Direction</span>
                  <span className="font-instrument text-white">{weather.windDirDeg}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={359}
                  value={weather.windDirDeg}
                  onChange={(e) => setWeather((w) => ({ ...w, windDirDeg: Number(e.target.value) }))}
                  className="deck-slider"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-slate-400">Wind Speed</span>
                  <span className="font-instrument text-white">{weather.windSpeedKts} kt</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  value={weather.windSpeedKts}
                  onChange={(e) => setWeather((w) => ({ ...w, windSpeedKts: Number(e.target.value) }))}
                  className="deck-slider"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-slate-400">Visibility</span>
                  <span className="font-instrument text-white">{weather.visibilityKm} km</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={25}
                  value={weather.visibilityKm}
                  onChange={(e) => setWeather((w) => ({ ...w, visibilityKm: Number(e.target.value) }))}
                  className="deck-slider"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-slate-400">Cloud Density</span>
                  <span className="font-instrument text-white">{Math.round(weather.cloudDensity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(weather.cloudDensity * 100)}
                  onChange={(e) =>
                    setWeather((w) => ({ ...w, cloudDensity: Number(e.target.value) / 100 }))
                  }
                  className="deck-slider"
                />
              </div>
            </div>
            <p className="mt-3 text-[10px] text-slate-500">
              Controls: Arrows / WASD pitch &amp; roll · Q/E throttle · F flaps · G gear · Space pause
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
