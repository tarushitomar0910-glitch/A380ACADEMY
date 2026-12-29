import type { SimFlightState, SimMetrics, SimScenario, SimWeather } from '../../types';

/**
 * Simplified educational flight physics for A380 Academy scenarios.
 * Deliberately lightweight and transparent — NOT a certified flight model
 * and NOT representative of real Airbus A380 operating procedures or limits.
 */

export interface SimControlInputs {
  pitchInput: number; // -1 (nose down) .. +1 (nose up)
  rollInput: number; // -1 (left) .. +1 (right)
  throttleDelta: number; // -1 .. +1 continuous adjustment
}

export const DEFAULT_SIM_STATE: SimFlightState = {
  x: 0,
  y: 230,
  z: -2400,
  airspeedKts: 150,
  headingDeg: 270,
  pitchDeg: -2,
  bankDeg: 0,
  verticalSpeedFpm: -600,
  throttle: 0.42,
  flaps: 2,
  gearDown: true,
  enginesActive: [true, true, true, true],
  stallWarning: false,
  onGround: false,
  crashed: false,
  touchdownRating: null,
  touchdownVsFpm: null,
  touchdownOffsetM: null,
  glideRatio: 15,
  crosswindComponentKts: 0,
  headwindComponentKts: 0,
  elapsedSec: 0,
  paused: false,
};

export const INITIAL_SIM_METRICS: SimMetrics = {
  maxBankAbsDeg: 0,
  minAirspeedKts: 999,
  stableGlideSeconds: 0,
  alignedSeconds: 0,
  completedLanding: false,
};

export function createScenarioState(scenario: SimScenario): SimFlightState {
  return {
    ...DEFAULT_SIM_STATE,
    ...scenario.initialState,
    enginesActive: scenario.initialState.enginesActive
      ? [...scenario.initialState.enginesActive]
      : [true, true, true, true],
  };
}

/** Compute illustrative headwind & crosswind components relative to runway heading. */
export function computeWindComponents(
  runwayHeadingDeg: number,
  windDirDeg: number,
  windSpeedKts: number,
): { headwindKts: number; crosswindKts: number } {
  // Angle wind is coming FROM relative to runway heading
  const relRad = ((windDirDeg - runwayHeadingDeg) * Math.PI) / 180;
  return {
    headwindKts: Math.round(windSpeedKts * Math.cos(relRad) * 10) / 10,
    // Positive = wind pushing aircraft from right to left (drifting left -> negative X)
    crosswindKts: Math.round(windSpeedKts * Math.sin(relRad) * 10) / 10,
  };
}

/** Classify touchdown vertical speed into approachable pilot slang. */
export function rateTouchdown(vsFpm: number, bankDeg: number): NonNullable<SimFlightState['touchdownRating']> {
  const absVs = Math.abs(vsFpm);
  const absBank = Math.abs(bankDeg);
  if (absVs > 1050 || absBank > 18) return 'hard';
  if (absVs <= 220 && absBank <= 6) return 'greaser';
  if (absVs <= 480 && absBank <= 10) return 'smooth';
  return 'firm';
}

/** Compute illustrative lift-to-drag glide ratio depending on configuration. */
export function computeGlideRatio(flaps: SimFlightState['flaps'], gearDown: boolean): number {
  const baseClean = 16.0;
  const flapPenalty = [0, 2.2, 4.1, 5.6][flaps] ?? 0;
  const gearPenalty = gearDown ? 2.4 : 0;
  return Math.max(5.5, Number((baseClean - flapPenalty - gearPenalty).toFixed(1)));
}

/** Pure step function advancing the simplified educational flight simulation. */
export function stepFlightPhysics(
  state: SimFlightState,
  inputs: SimControlInputs,
  weather: SimWeather,
  runwayHeadingDeg: number,
  dtRaw: number,
): SimFlightState {
  if (state.paused || state.onGround || state.crashed) {
    return state;
  }

  const dt = Math.min(Math.max(dtRaw, 0.001), 0.08);
  const activeEngineCount = state.enginesActive.filter(Boolean).length;
  const engineFactor = activeEngineCount / 4;

  // Controls
  const throttle = Math.max(0, Math.min(1, state.throttle + inputs.throttleDelta * dt * 0.5));
  const targetBank =
    Math.abs(inputs.rollInput) > 0.01
      ? state.bankDeg + inputs.rollInput * 36 * dt
      : state.bankDeg * (1 - dt * 1.4); // gentle self-leveling stability
  const bankDeg = Math.max(-32, Math.min(32, targetBank));

  const pitchDeg = Math.max(
    -14,
    Math.min(14, state.pitchDeg + inputs.pitchInput * 14 * dt),
  );

  // Heading changes with bank angle
  const turnRateDegPerSec = Math.sin((bankDeg * Math.PI) / 180) * 6.5;
  const headingDeg = (state.headingDeg + turnRateDegPerSec * dt + 360) % 360;

  // Configuration drag & stall threshold (illustrative values only)
  const flapDrag = [0, 3.2, 6.4, 9.2][state.flaps] ?? 0;
  const gearDrag = state.gearDown ? 3.5 : 0;
  const stallSpeed = 128 - state.flaps * 6.5; // flaps reduce stall speed
  const glideRatio = computeGlideRatio(state.flaps, state.gearDown);

  // Airspeed response: thrust + gravity component (pitching down accelerates!) - drag
  const thrustAccel = throttle * engineFactor * 22;
  const pitchGravityAccel = -Math.sin((pitchDeg * Math.PI) / 180) * 18;
  const aeroDrag = ((state.airspeedKts - 90) / 80) * 6.2 + flapDrag * 0.7 + gearDrag * 0.6;
  const nextSpeed = Math.max(
    88,
    Math.min(265, state.airspeedKts + (thrustAccel + pitchGravityAccel - aeroDrag) * dt),
  );

  const stallWarning = nextSpeed < stallSpeed + 5;

  // Wind components relative to runway centerline
  const wind = computeWindComponents(runwayHeadingDeg, weather.windDirDeg, weather.windSpeedKts);

  // True heading offset from runway axis (- = nose left, + = nose right)
  let hdgOffset = headingDeg - runwayHeadingDeg;
  if (hdgOffset > 180) hdgOffset -= 360;
  if (hdgOffset < -180) hdgOffset += 360;

  const tasMps = nextSpeed * 0.5144;
  const windXPushMps = -wind.crosswindKts * 0.5144; // positive crosswind (from right) pushes left
  const forwardMps = Math.max(25, tasMps * Math.cos((hdgOffset * Math.PI) / 180) - wind.headwindKts * 0.35);
  const lateralMps = tasMps * Math.sin((hdgOffset * Math.PI) / 180) + windXPushMps * 0.75;

  // Vertical speed (meters per second -> converted to fpm for readout)
  const sinkFromDrag = -(nextSpeed / glideRatio) * 0.088;
  const liftFromPitch = Math.sin((pitchDeg * Math.PI) / 180) * tasMps * 0.48;
  const climbFromThrust = (throttle * engineFactor - 0.32) * 3.8;
  const stallSink = stallWarning ? -5.5 : 0;
  const vsMps = sinkFromDrag + liftFromPitch + climbFromThrust + stallSink;
  const verticalSpeedFpm = Math.round(vsMps * 196.85);

  const nextX = Math.max(-900, Math.min(900, state.x + lateralMps * dt));
  const nextZ = state.z + forwardMps * dt;
  const nextY = state.y + vsMps * dt;

  // Touchdown check
  if (nextY <= 0) {
    const rating = rateTouchdown(verticalSpeedFpm, bankDeg);
    const onRunway = Math.abs(nextX) <= 65 && nextZ >= -250 && nextZ <= 3600;
    const crashed = !onRunway || rating === 'hard' || !state.gearDown;
    return {
      ...state,
      x: nextX,
      y: 0,
      z: nextZ,
      airspeedKts: Number(nextSpeed.toFixed(1)),
      headingDeg,
      pitchDeg: 0,
      bankDeg: 0,
      verticalSpeedFpm,
      throttle: 0,
      stallWarning: false,
      glideRatio,
      crosswindComponentKts: wind.crosswindKts,
      headwindComponentKts: wind.headwindKts,
      onGround: true,
      crashed,
      touchdownRating: crashed ? 'hard' : rating,
      touchdownVsFpm: verticalSpeedFpm,
      touchdownOffsetM: Math.round(Math.abs(nextX)),
      elapsedSec: state.elapsedSec + dt,
    };
  }

  return {
    ...state,
    x: nextX,
    y: nextY,
    z: nextZ,
    airspeedKts: Number(nextSpeed.toFixed(1)),
    headingDeg,
    pitchDeg,
    bankDeg,
    verticalSpeedFpm,
    throttle,
    stallWarning,
    glideRatio,
    crosswindComponentKts: wind.crosswindKts,
    headwindComponentKts: wind.headwindKts,
    elapsedSec: state.elapsedSec + dt,
  };
}

/** Update cumulative metrics used to check guided scenario objectives. */
export function updateSimMetrics(
  prev: SimMetrics,
  state: SimFlightState,
  dt: number,
): SimMetrics {
  const aligned = !state.onGround && Math.abs(state.x) <= 50;
  const stableGlide = !state.onGround && !state.stallWarning && state.airspeedKts >= 135;

  return {
    maxBankAbsDeg: Math.max(prev.maxBankAbsDeg, Math.abs(state.bankDeg)),
    minAirspeedKts: Math.min(prev.minAirspeedKts, state.airspeedKts),
    alignedSeconds: prev.alignedSeconds + (aligned ? dt : 0),
    stableGlideSeconds: prev.stableGlideSeconds + (stableGlide ? dt : 0),
    completedLanding: prev.completedLanding || (state.onGround && !state.crashed),
  };
}
