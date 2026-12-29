import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SIM_STATE,
  computeGlideRatio,
  computeWindComponents,
  rateTouchdown,
  stepFlightPhysics,
} from '../features/simulation/flightPhysics';

describe('flightPhysics', () => {
  it('computes headwind and crosswind components accurately', () => {
    const pureHead = computeWindComponents(270, 270, 20);
    expect(pureHead.headwindKts).toBeCloseTo(20, 1);
    expect(pureHead.crosswindKts).toBeCloseTo(0, 1);

    const pureRightCross = computeWindComponents(270, 360, 15);
    expect(pureRightCross.headwindKts).toBeCloseTo(0, 1);
    expect(pureRightCross.crosswindKts).toBeCloseTo(15, 1);
  });

  it('reduces glide ratio when flaps and gear extend', () => {
    const clean = computeGlideRatio(0, false);
    const dirty = computeGlideRatio(3, true);
    expect(clean).toBeGreaterThan(dirty);
    expect(clean).toBe(16);
  });

  it('classifies touchdowns accurately including greaser and hard', () => {
    expect(rateTouchdown(-140, 2)).toBe('greaser');
    expect(rateTouchdown(-340, 4)).toBe('smooth');
    expect(rateTouchdown(-650, 5)).toBe('firm');
    expect(rateTouchdown(-1200, 3)).toBe('hard');
    expect(rateTouchdown(-200, 22)).toBe('hard');
  });

  it('advances position forward and drifts under crosswind', () => {
    const next = stepFlightPhysics(
      { ...DEFAULT_SIM_STATE, y: 200, z: -2000, x: 0 },
      { pitchInput: 0, rollInput: 0, throttleDelta: 0 },
      { windDirDeg: 360, windSpeedKts: 20, visibilityKm: 15, cloudDensity: 0.2 },
      270,
      0.05,
    );
    expect(next.z).toBeGreaterThan(-2000);
    expect(next.x).toBeLessThan(0); // Right crosswind pushes aircraft left (-X)
  });
});
