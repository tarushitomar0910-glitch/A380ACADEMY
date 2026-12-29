import { useCallback, useEffect, useState } from 'react';
import { INITIAL_TELEMETRY } from '../../content/cockpitItems';
import type { CockpitFlightPhase, CockpitItem, CockpitTelemetry } from '../../types';

export type CockpitToggleKey = NonNullable<CockpitItem['toggleKey']>;

/**
 * Provides plausible, gently animated flight-deck telemetry for the
 * Interactive Cockpit displays. All values are illustrative for education.
 */
export function useCockpitSim() {
  const [telemetry, setTelemetry] = useState<CockpitTelemetry>(INITIAL_TELEMETRY.approach);
  const [livePaused, setLivePaused] = useState(false);

  useEffect(() => {
    if (livePaused) return undefined;
    const id = window.setInterval(() => {
      setTelemetry((prev) => {
        const t = performance.now() * 0.001;
        const wobble = Math.sin(t * 0.9);
        const wobble2 = Math.cos(t * 0.65);

        if (prev.phase === 'ground') {
          return {
            ...prev,
            n1Percent: prev.n1Percent.map((base, idx) =>
              Number((21.8 + idx * 0.1 + Math.sin(t * 1.4 + idx) * 0.3 + (base > 25 ? 0 : 0)).toFixed(1)),
            ) as [number, number, number, number],
            egtC: [
              Math.round(410 + wobble * 3),
              Math.round(413 + wobble2 * 3),
              Math.round(409 - wobble * 2),
              Math.round(412 + wobble * 3),
            ],
          };
        }

        if (prev.phase === 'approach') {
          const newAlt = prev.altitudeFt > 900 ? prev.altitudeFt - 3.2 : 2450;
          const newIas = 146 + wobble * 2.2;
          const newHdg = (273 + wobble2 * 1.6 + 360) % 360;
          return {
            ...prev,
            altitudeFt: newAlt,
            iasKts: Number(newIas.toFixed(1)),
            mach: Number((newIas / 610).toFixed(2)),
            headingDeg: newHdg,
            vsFpm: Math.round(-710 + wobble * 35),
            pitchDeg: Number((2.5 + wobble * 0.4).toFixed(1)),
            bankDeg: Number((-2.8 + wobble2 * 1.8).toFixed(1)),
            n1Percent: [
              Number((56.2 + wobble * 1.4).toFixed(1)),
              Number((56.0 + wobble2 * 1.2).toFixed(1)),
              Number((56.5 + wobble * 1.1).toFixed(1)),
              Number((56.1 - wobble2 * 1.0).toFixed(1)),
            ],
            egtC: [
              Math.round(568 + wobble * 6),
              Math.round(570 + wobble2 * 5),
              Math.round(565 + wobble * 5),
              Math.round(569 - wobble2 * 4),
            ],
          };
        }

        // Cruise
        return {
          ...prev,
          iasKts: Number((282 + wobble * 1.5).toFixed(1)),
          mach: Number((0.85 + wobble2 * 0.004).toFixed(3)),
          altitudeFt: 39000 + Math.round(wobble * 12),
          headingDeg: (62 + wobble2 * 0.6 + 360) % 360,
          vsFpm: Math.round(wobble * 20),
          pitchDeg: Number((2.1 + wobble * 0.15).toFixed(1)),
          bankDeg: Number((wobble2 * 0.3).toFixed(1)),
          n1Percent: [
            Number((84.5 + wobble * 0.6).toFixed(1)),
            Number((84.3 + wobble2 * 0.5).toFixed(1)),
            Number((84.8 + wobble * 0.4).toFixed(1)),
            Number((84.4 - wobble2 * 0.5).toFixed(1)),
          ],
          egtC: [
            Math.round(748 + wobble * 4),
            Math.round(751 + wobble2 * 4),
            Math.round(744 + wobble * 3),
            Math.round(749 - wobble2 * 3),
          ],
        };
      });
    }, 320);

    return () => window.clearInterval(id);
  }, [livePaused]);

  const setPhase = useCallback((phase: CockpitFlightPhase) => {
    setTelemetry(INITIAL_TELEMETRY[phase]);
  }, []);

  const toggleControl = useCallback((key: CockpitToggleKey) => {
    setTelemetry((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (key === 'masterCaution' && next.masterCaution) {
        next.masterWarning = false;
      }
      if (key === 'masterWarning' && next.masterWarning) {
        next.masterCaution = false;
      }
      return next;
    });
  }, []);

  const cycleFlaps = useCallback(() => {
    const order: CockpitTelemetry['flapsSetting'][] = ['UP', '1', '2', '3', 'FULL'];
    setTelemetry((prev) => {
      const idx = order.indexOf(prev.flapsSetting);
      return { ...prev, flapsSetting: order[(idx + 1) % order.length] };
    });
  }, []);

  return {
    telemetry,
    livePaused,
    setLivePaused,
    setPhase,
    toggleControl,
    cycleFlaps,
  };
}
