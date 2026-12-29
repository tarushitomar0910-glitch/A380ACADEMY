import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import type { CockpitTelemetry, CockpitZoneId } from '../../../types';
import { CameraRig } from './CameraRig';
import {
  drawEWD,
  drawFCU,
  drawISIS,
  drawMFD,
  drawND,
  drawOANS,
  drawPFD,
  drawSD,
} from './screenTextures';

interface A380CockpitSceneProps {
  telemetry: CockpitTelemetry;
  selectedItemId: string | null;
  activeZone: CockpitZoneId;
  transitionToken: number;
  onSelectItem: (itemId: string) => void;
}

/**
 * Interactive 3D Airbus A380-inspired flight deck.
 * Features live CanvasTexture glass displays, clickable instruments with hover
 * and selection highlight rims, dual seats & sidesticks, 4-engine throttle
 * quadrant, pedestal MFDs/radios, and a sloped overhead panel.
 */
export const A380CockpitScene: React.FC<A380CockpitSceneProps> = ({
  telemetry,
  selectedItemId,
  activeZone,
  transitionToken,
  onSelectItem,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Update cursor when hovering interactive cockpit controls
  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  // Persistent CanvasTextures for live glass displays
  const textures = useMemo(() => {
    const makeTex = (w: number, h: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      return { canvas, texture };
    };
    return {
      pfd: makeTex(460, 440),
      nd: makeTex(460, 440),
      ewd: makeTex(460, 440),
      sd: makeTex(460, 440),
      isis: makeTex(256, 256),
      fcu: makeTex(640, 96),
      mfd: makeTex(320, 300),
      oans: makeTex(320, 280),
    };
  }, []);

  // Dispose textures cleanly on unmount
  useEffect(() => {
    return () => {
      Object.values(textures).forEach(({ texture }) => texture.dispose());
    };
  }, [textures]);

  // Redraw display textures smoothly whenever telemetry updates
  useEffect(() => {
    drawPFD(textures.pfd.canvas, telemetry);
    textures.pfd.texture.needsUpdate = true;

    drawND(textures.nd.canvas, telemetry);
    textures.nd.texture.needsUpdate = true;

    drawEWD(textures.ewd.canvas, telemetry);
    textures.ewd.texture.needsUpdate = true;

    drawSD(textures.sd.canvas, telemetry);
    textures.sd.texture.needsUpdate = true;

    drawISIS(textures.isis.canvas, telemetry);
    textures.isis.texture.needsUpdate = true;

    drawFCU(textures.fcu.canvas, telemetry);
    textures.fcu.texture.needsUpdate = true;

    drawMFD(textures.mfd.canvas, telemetry);
    textures.mfd.texture.needsUpdate = true;

    drawOANS(textures.oans.canvas);
    textures.oans.texture.needsUpdate = true;
  }, [telemetry, textures]);

  const warnLightRef = useRef<THREE.MeshStandardMaterial | null>(null);
  useFrame(({ clock }) => {
    if (warnLightRef.current) {
      const active = telemetry.masterCaution || telemetry.masterWarning;
      warnLightRef.current.emissiveIntensity = active
        ? 1.4 + Math.sin(clock.elapsedTime * 7) * 0.9
        : 0.25;
    }
  });

  // Shared pointer handlers for interactive controls
  const bindItem = (id: string) => ({
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelectItem(id);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredId(id);
    },
    onPointerOut: () => setHoveredId((prev) => (prev === id ? null : prev)),
  });

  const rimColor = (id: string) =>
    selectedItemId === id ? '#f59e0b' : hoveredId === id ? '#38bdf8' : '#263954';
  const rimEmissive = (id: string) =>
    selectedItemId === id ? '#f59e0b' : hoveredId === id ? '#38bdf8' : '#000000';
  const rimIntensity = (id: string) =>
    selectedItemId === id ? 0.95 : hoveredId === id ? 0.65 : 0;

  // Derived animated lever angles
  const avgN1 = telemetry.n1Percent.reduce((a, b) => a + b, 0) / 4;
  const throttleAngle = -0.35 + (avgN1 / 100) * 0.9; // idle tilted back, high thrust forward
  const flapsMap = { UP: -0.35, '1': -0.15, '2': 0.05, '3': 0.25, FULL: 0.48 };
  const flapsAngle = flapsMap[telemetry.flapsSetting];
  const gearAngle = telemetry.gearDown ? 0.35 : -0.35;
  const speedbrakeAngle = telemetry.speedbrakeArmed ? -0.25 : 0.25;

  // Colors grounded in Airbus flight-deck blue-gray palette
  const shellBlueGray = '#1a2636';
  const panelDark = '#111a28';
  const panelAccent = '#24344c';
  const seatLeather = '#182230';
  const seatTrim = '#2d415c';

  return (
    <>
      <color attach="background" args={['#070d18']} />
      <fog attach="fog" args={['#070d18', 7, 26]} />

      {/* Camera Rig with smooth zone transitions */}
      <CameraRig activeZone={activeZone} transitionToken={transitionToken} />

      {/* Carefully balanced flight-deck lighting */}
      <ambientLight intensity={0.48} color="#8fb4dc" />
      <directionalLight position={[0, 3.2, 1.8]} intensity={0.9} color="#dbeafe" />
      <pointLight position={[0, 1.75, -0.5]} intensity={1.3} distance={5} color="#ffd89e" />
      <pointLight position={[-1.1, 1.5, -0.7]} intensity={0.65} distance={3.5} color="#7dd3fc" />
      <pointLight position={[1.1, 1.5, -0.7]} intensity={0.65} distance={3.5} color="#7dd3fc" />

      {/* Subtle exterior twilight horizon & runway lights outside the windscreen */}
      <group position={[0, 1.25, -8.5]}>
        <mesh position={[0, 1.8, -1.5]}>
          <planeGeometry args={[28, 12]} />
          <meshBasicMaterial color={telemetry.phase === 'cruise' ? '#08182e' : '#0f2544'} />
        </mesh>
        <mesh position={[0, -2.5, -1]}>
          <planeGeometry args={[28, 6]} />
          <meshBasicMaterial color={telemetry.phase === 'cruise' ? '#0c1828' : '#0a1420'} />
        </mesh>
        {/* Distant runway centerline glow when on ground/approach */}
        {telemetry.phase !== 'cruise' && (
          <group position={[0, -0.55, 2.2]}>
            {Array.from({ length: 10 }).map((_, i) => (
              <mesh key={i} position={[0, -i * 0.04, i * 0.45]}>
                <boxGeometry args={[0.18, 0.03, 0.25]} />
                <meshBasicMaterial color="#fde68a" />
              </mesh>
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <React.Fragment key={`edge-${i}`}>
                <mesh position={[-1.8, -i * 0.04, i * 0.55]}>
                  <sphereGeometry args={[0.04, 8, 8]} />
                  <meshBasicMaterial color="#e0f2fe" />
                </mesh>
                <mesh position={[1.8, -i * 0.04, i * 0.55]}>
                  <sphereGeometry args={[0.04, 8, 8]} />
                  <meshBasicMaterial color="#e0f2fe" />
                </mesh>
              </React.Fragment>
            ))}
          </group>
        )}
        {/* Faint high-altitude horizon glow */}
        <mesh position={[0, -0.25, -1.3]}>
          <planeGeometry args={[28, 0.65]} />
          <meshBasicMaterial color="#1e3a5f" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* ── Cockpit Structural Shell ── */}
      <group>
        {/* Floor */}
        <mesh position={[0, 0, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.4, 3.8]} />
          <meshStandardMaterial color="#0b121e" roughness={0.92} metalness={0.1} />
        </mesh>
        {/* Subtle floor aisle trim */}
        <mesh position={[0, 0.005, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.55, 2.5]} />
          <meshStandardMaterial color="#152031" roughness={0.85} />
        </mesh>

        {/* Left & Right Sidewalls */}
        <mesh position={[-1.62, 1.25, 0.25]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[3.6, 2.6]} />
          <meshStandardMaterial color={shellBlueGray} roughness={0.82} />
        </mesh>
        <mesh position={[1.62, 1.25, 0.25]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[3.6, 2.6]} />
          <meshStandardMaterial color={shellBlueGray} roughness={0.82} />
        </mesh>

        {/* Curved upper ceiling liner */}
        <mesh position={[0, 2.5, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.3, 3.6]} />
          <meshStandardMaterial color="#131e2d" roughness={0.88} />
        </mesh>

        {/* Rear bulkhead (behind seats) */}
        <mesh position={[0, 1.25, 2.05]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[3.3, 2.6]} />
          <meshStandardMaterial color="#101826" roughness={0.9} />
        </mesh>

        {/* Lower nose bulkhead */}
        <mesh position={[0, 0.52, -1.62]}>
          <boxGeometry args={[3.28, 1.04, 0.16]} />
          <meshStandardMaterial color={shellBlueGray} roughness={0.85} />
        </mesh>

        {/* Windscreen Frame Pillars (leaving panoramic front opening) */}
        <group>
          {/* Center post */}
          <mesh position={[0, 1.88, -1.46]} rotation={[0.42, 0, 0]}>
            <boxGeometry args={[0.09, 1.08, 0.1]} />
            <meshStandardMaterial color="#0f1724" roughness={0.6} metalness={0.35} />
          </mesh>
          {/* Left & Right inner mullions */}
          <mesh position={[-0.95, 1.88, -1.36]} rotation={[0.38, 0.28, -0.06]}>
            <boxGeometry args={[0.09, 1.1, 0.1]} />
            <meshStandardMaterial color="#0f1724" roughness={0.6} metalness={0.35} />
          </mesh>
          <mesh position={[0.95, 1.88, -1.36]} rotation={[0.38, -0.28, 0.06]}>
            <boxGeometry args={[0.09, 1.1, 0.1]} />
            <meshStandardMaterial color="#0f1724" roughness={0.6} metalness={0.35} />
          </mesh>
          {/* Top brow beam */}
          <mesh position={[0, 2.34, -1.24]}>
            <boxGeometry args={[3.2, 0.18, 0.26]} />
            <meshStandardMaterial color="#101928" roughness={0.75} />
          </mesh>
          {/* Tinted glass panes */}
          <mesh position={[-0.48, 1.85, -1.45]} rotation={[0.4, 0.08, 0]}>
            <planeGeometry args={[0.9, 0.96]} />
            <meshPhysicalMaterial color="#1e3a5f" transparent opacity={0.14} roughness={0.05} metalness={0.2} />
          </mesh>
          <mesh position={[0.48, 1.85, -1.45]} rotation={[0.4, -0.08, 0]}>
            <planeGeometry args={[0.9, 0.96]} />
            <meshPhysicalMaterial color="#1e3a5f" transparent opacity={0.14} roughness={0.05} metalness={0.2} />
          </mesh>
        </group>
      </group>

      {/* ── Main Instrument Panel (MIP) ── */}
      <group position={[0, 0.98, -1.38]}>
        {/* Main dark matte console backing */}
        <mesh position={[0, 0, -0.08]}>
          <boxGeometry args={[2.95, 0.56, 0.24]} />
          <meshStandardMaterial color={panelDark} roughness={0.75} metalness={0.25} />
        </mesh>
        {/* Subtle forward desk shelf */}
        <mesh position={[0, -0.29, 0.12]}>
          <boxGeometry args={[2.92, 0.05, 0.44]} />
          <meshStandardMaterial color={panelAccent} roughness={0.7} />
        </mesh>

        {/* Captain Outer EFB / OANS */}
        <group position={[-1.18, 0.02, 0.05]} rotation={[0, 0.18, 0]} {...bindItem('capt-oans-efb')}>
          <mesh>
            <boxGeometry args={[0.31, 0.29, 0.025]} />
            <meshStandardMaterial color={rimColor('capt-oans-efb')} emissive={rimEmissive('capt-oans-efb')} emissiveIntensity={rimIntensity('capt-oans-efb')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.27, 0.24]} />
            <meshBasicMaterial map={textures.oans.texture} />
          </mesh>
        </group>

        {/* Captain PFD */}
        <group position={[-0.84, 0.03, 0.048]} {...bindItem('capt-pfd')}>
          <mesh>
            <boxGeometry args={[0.34, 0.34, 0.025]} />
            <meshStandardMaterial color={rimColor('capt-pfd')} emissive={rimEmissive('capt-pfd')} emissiveIntensity={rimIntensity('capt-pfd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.305, 0.305]} />
            <meshBasicMaterial map={textures.pfd.texture} />
          </mesh>
        </group>

        {/* Captain ND */}
        <group position={[-0.47, 0.03, 0.048]} {...bindItem('capt-nd')}>
          <mesh>
            <boxGeometry args={[0.34, 0.34, 0.025]} />
            <meshStandardMaterial color={rimColor('capt-nd')} emissive={rimEmissive('capt-nd')} emissiveIntensity={rimIntensity('capt-nd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.305, 0.305]} />
            <meshBasicMaterial map={textures.nd.texture} />
          </mesh>
        </group>

        {/* Center Upper: EWD (4-Engine Monitor) */}
        <group position={[0, 0.1, 0.05]} {...bindItem('ewd')}>
          <mesh>
            <boxGeometry args={[0.36, 0.27, 0.025]} />
            <meshStandardMaterial color={rimColor('ewd')} emissive={rimEmissive('ewd')} emissiveIntensity={rimIntensity('ewd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.325, 0.24]} />
            <meshBasicMaterial map={textures.ewd.texture} />
          </mesh>
        </group>

        {/* Center Lower: System Display (SD) */}
        <group position={[0, -0.17, 0.05]} {...bindItem('sd')}>
          <mesh>
            <boxGeometry args={[0.36, 0.23, 0.025]} />
            <meshStandardMaterial color={rimColor('sd')} emissive={rimEmissive('sd')} emissiveIntensity={rimIntensity('sd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.325, 0.2]} />
            <meshBasicMaterial map={textures.sd.texture} />
          </mesh>
        </group>

        {/* Standby ISIS */}
        <group position={[-0.24, 0.14, 0.052]} {...bindItem('isis')}>
          <mesh>
            <boxGeometry args={[0.125, 0.125, 0.026]} />
            <meshStandardMaterial color={rimColor('isis')} emissive={rimEmissive('isis')} emissiveIntensity={rimIntensity('isis')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.105, 0.105]} />
            <meshBasicMaterial map={textures.isis.texture} />
          </mesh>
        </group>

        {/* Landing Gear Lever + 3 Green Indicators */}
        <group position={[0.25, -0.05, 0.06]} {...bindItem('gear-lever')}>
          <mesh>
            <boxGeometry args={[0.11, 0.18, 0.025]} />
            <meshStandardMaterial color={rimColor('gear-lever')} emissive={rimEmissive('gear-lever')} emissiveIntensity={rimIntensity('gear-lever')} />
          </mesh>
          {/* 3-green indicator strip */}
          {[-0.028, 0, 0.028].map((ox, i) => (
            <mesh key={i} position={[ox, 0.055, 0.016]}>
              <boxGeometry args={[0.02, 0.014, 0.008]} />
              <meshStandardMaterial
                color={telemetry.gearDown ? '#34d399' : '#334155'}
                emissive={telemetry.gearDown ? '#34d399' : '#000000'}
                emissiveIntensity={telemetry.gearDown ? 1.4 : 0}
              />
            </mesh>
          ))}
          {/* Moving lever shaft + knob */}
          <group position={[0, 0, 0.02]} rotation={[gearAngle, 0, 0]}>
            <mesh position={[0, -0.03, 0.045]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.09, 10]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[0, -0.03, 0.09]}>
              <cylinderGeometry args={[0.022, 0.022, 0.018, 16]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
            </mesh>
          </group>
          <Text position={[0, -0.075, 0.018]} fontSize={0.016} color="#94a3b8">
            LDG GEAR
          </Text>
        </group>

        {/* First Officer ND */}
        <group position={[0.47, 0.03, 0.048]} {...bindItem('fo-nd')}>
          <mesh>
            <boxGeometry args={[0.34, 0.34, 0.025]} />
            <meshStandardMaterial color={rimColor('fo-nd')} emissive={rimEmissive('fo-nd')} emissiveIntensity={rimIntensity('fo-nd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.305, 0.305]} />
            <meshBasicMaterial map={textures.nd.texture} />
          </mesh>
        </group>

        {/* First Officer PFD */}
        <group position={[0.84, 0.03, 0.048]} {...bindItem('fo-pfd')}>
          <mesh>
            <boxGeometry args={[0.34, 0.34, 0.025]} />
            <meshStandardMaterial color={rimColor('fo-pfd')} emissive={rimEmissive('fo-pfd')} emissiveIntensity={rimIntensity('fo-pfd')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.305, 0.305]} />
            <meshBasicMaterial map={textures.pfd.texture} />
          </mesh>
        </group>

        {/* First Officer Outer EFB */}
        <group position={[1.18, 0.02, 0.05]} rotation={[0, -0.18, 0]} {...bindItem('fo-efb')}>
          <mesh>
            <boxGeometry args={[0.31, 0.29, 0.025]} />
            <meshStandardMaterial color={rimColor('fo-efb')} emissive={rimEmissive('fo-efb')} emissiveIntensity={rimIntensity('fo-efb')} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.27, 0.24]} />
            <meshBasicMaterial map={textures.mfd.texture} />
          </mesh>
        </group>
      </group>

      {/* ── Glareshield & FCU ── */}
      <group position={[0, 1.32, -1.27]}>
        {/* Sculpted glareshield overhang */}
        <mesh position={[0, 0.04, 0.05]}>
          <boxGeometry args={[2.96, 0.075, 0.34]} />
          <meshStandardMaterial color="#0f1826" roughness={0.78} />
        </mesh>

        {/* Center FCU Panel */}
        <group position={[0, -0.05, 0.14]} {...bindItem('fcu-panel')}>
          <mesh>
            <boxGeometry args={[0.84, 0.125, 0.06]} />
            <meshStandardMaterial color={rimColor('fcu-panel')} emissive={rimEmissive('fcu-panel')} emissiveIntensity={rimIntensity('fcu-panel')} />
          </mesh>
          <mesh position={[0, 0.01, 0.032]}>
            <planeGeometry args={[0.68, 0.088]} />
            <meshBasicMaterial map={textures.fcu.texture} />
          </mesh>
          {/* Rotary push/pull knobs */}
          {[-0.26, -0.09, 0.09, 0.26].map((ox, i) => (
            <mesh key={i} position={[ox, -0.045, 0.045]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.016, 0.018, 0.028, 14]} />
              <meshStandardMaterial color="#475569" metalness={0.55} roughness={0.35} />
            </mesh>
          ))}
        </group>

        {/* Autopilot Engage Buttons (AP1 / AP2) */}
        <group position={[0, -0.14, 0.16]} {...bindItem('ap-engage')}>
          <mesh>
            <boxGeometry args={[0.16, 0.045, 0.03]} />
            <meshStandardMaterial
              color={telemetry.autopilotOn ? '#059669' : '#1e293b'}
              emissive={telemetry.autopilotOn ? '#34d399' : rimEmissive('ap-engage')}
              emissiveIntensity={telemetry.autopilotOn ? 0.9 : rimIntensity('ap-engage')}
            />
          </mesh>
          <Text position={[0, 0, 0.018]} fontSize={0.018} color="#ffffff">
            AP1 / AP2
          </Text>
        </group>

        {/* Autothrust Button */}
        <group position={[0.16, -0.14, 0.16]} {...bindItem('athr-button')}>
          <mesh>
            <boxGeometry args={[0.11, 0.045, 0.03]} />
            <meshStandardMaterial
              color={telemetry.autothrustOn ? '#0284c7' : '#1e293b'}
              emissive={telemetry.autothrustOn ? '#38bdf8' : rimEmissive('athr-button')}
              emissiveIntensity={telemetry.autothrustOn ? 0.85 : rimIntensity('athr-button')}
            />
          </mesh>
          <Text position={[0, 0, 0.018]} fontSize={0.018} color="#ffffff">
            A/THR
          </Text>
        </group>

        {/* Captain EFIS Control Panel */}
        <group position={[-0.64, -0.05, 0.13]} {...bindItem('efis-cp')}>
          <mesh>
            <boxGeometry args={[0.38, 0.11, 0.055]} />
            <meshStandardMaterial color={rimColor('efis-cp')} emissive={rimEmissive('efis-cp')} emissiveIntensity={rimIntensity('efis-cp')} />
          </mesh>
          <Text position={[0, 0.02, 0.031]} fontSize={0.022} color="#38bdf8">
            EFIS · FD / QNH
          </Text>
          <mesh position={[-0.08, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.024, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} />
          </mesh>
          <mesh position={[0.08, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.024, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} />
          </mesh>
        </group>

        {/* Master Warning / Caution */}
        <group position={[-0.95, -0.04, 0.14]} {...bindItem('master-warn')}>
          <mesh>
            <boxGeometry args={[0.14, 0.09, 0.045]} />
            <meshStandardMaterial
              ref={warnLightRef}
              color={telemetry.masterWarning ? '#ef4444' : '#f59e0b'}
              emissive={telemetry.masterWarning ? '#ef4444' : '#f59e0b'}
              emissiveIntensity={0.28}
            />
          </mesh>
          <Text position={[0, 0, 0.026]} fontSize={0.016} color="#0b1220" fontWeight="bold">
            MASTER
          </Text>
        </group>

        {/* Mirror Master Warn on FO side */}
        <group position={[0.95, -0.04, 0.14]} {...bindItem('master-warn')}>
          <mesh>
            <boxGeometry args={[0.14, 0.09, 0.045]} />
            <meshStandardMaterial
              color={telemetry.masterWarning ? '#ef4444' : '#f59e0b'}
              emissive={telemetry.masterWarning ? '#ef4444' : '#f59e0b'}
              emissiveIntensity={telemetry.masterCaution || telemetry.masterWarning ? 1.3 : 0.25}
            />
          </mesh>
          <Text position={[0, 0, 0.026]} fontSize={0.016} color="#0b1220" fontWeight="bold">
            MASTER
          </Text>
        </group>
      </group>

      {/* ── Center Pedestal & Throttle Quadrant ── */}
      <group position={[0, 0.42, -0.52]}>
        {/* Pedestal structural housing */}
        <mesh position={[0, 0.02, 0.08]}>
          <boxGeometry args={[0.66, 0.62, 1.38]} />
          <meshStandardMaterial color={panelAccent} roughness={0.78} metalness={0.2} />
        </mesh>

        {/* Sloped forward pedestal MFDs (FMS / KCCU) */}
        <group position={[0, 0.36, -0.45]} rotation={[-0.78, 0, 0]} {...bindItem('mfd-left')}>
          <mesh>
            <boxGeometry args={[0.58, 0.27, 0.04]} />
            <meshStandardMaterial color={rimColor('mfd-left')} emissive={rimEmissive('mfd-left')} emissiveIntensity={rimIntensity('mfd-left')} />
          </mesh>
          <mesh position={[-0.14, 0, 0.022]}>
            <planeGeometry args={[0.23, 0.22]} />
            <meshBasicMaterial map={textures.mfd.texture} />
          </mesh>
          <mesh position={[0.14, 0, 0.022]}>
            <planeGeometry args={[0.23, 0.22]} />
            <meshBasicMaterial map={textures.mfd.texture} />
          </mesh>
        </group>

        {/* 4-Engine Thrust Lever Quadrant */}
        <group position={[0, 0.36, -0.02]} {...bindItem('thrust-levers')}>
          <mesh>
            <boxGeometry args={[0.38, 0.07, 0.36]} />
            <meshStandardMaterial color={rimColor('thrust-levers')} emissive={rimEmissive('thrust-levers')} emissiveIntensity={rimIntensity('thrust-levers')} />
          </mesh>
          {/* 4 lever slots & moving thrust levers */}
          {[-0.12, -0.04, 0.04, 0.12].map((ox, i) => (
            <group key={i} position={[ox, 0.04, 0]} rotation={[throttleAngle, 0, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.022, 0.2, 0.032]} />
                <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.024, 0.024, 0.056, 12]} />
                <meshStandardMaterial color="#0f172a" roughness={0.45} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Speedbrake Lever (left of throttles) */}
        <group position={[-0.24, 0.36, 0.06]} {...bindItem('speedbrake')}>
          <mesh>
            <boxGeometry args={[0.09, 0.07, 0.24]} />
            <meshStandardMaterial color={rimColor('speedbrake')} emissive={rimEmissive('speedbrake')} emissiveIntensity={rimIntensity('speedbrake')} />
          </mesh>
          <group position={[0, 0.04, 0]} rotation={[speedbrakeAngle, 0, 0]}>
            <mesh position={[0, 0.07, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.14, 10]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.14, 0]}>
              <boxGeometry args={[0.048, 0.028, 0.04]} />
              <meshStandardMaterial color={telemetry.speedbrakeArmed ? '#34d399' : '#64748b'} />
            </mesh>
          </group>
        </group>

        {/* Flaps Lever (right of throttles) */}
        <group position={[0.24, 0.36, 0.06]} {...bindItem('flaps-lever')}>
          <mesh>
            <boxGeometry args={[0.09, 0.07, 0.24]} />
            <meshStandardMaterial color={rimColor('flaps-lever')} emissive={rimEmissive('flaps-lever')} emissiveIntensity={rimIntensity('flaps-lever')} />
          </mesh>
          <group position={[0, 0.04, 0]} rotation={[flapsAngle, 0, 0]}>
            <mesh position={[0, 0.07, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.14, 10]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.14, 0]}>
              <boxGeometry args={[0.052, 0.022, 0.055]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.3} />
            </mesh>
          </group>
        </group>

        {/* Parking Brake Handle */}
        <group position={[-0.16, 0.35, 0.35]} {...bindItem('parking-brake')}>
          <mesh>
            <boxGeometry args={[0.14, 0.045, 0.12]} />
            <meshStandardMaterial color={rimColor('parking-brake')} emissive={rimEmissive('parking-brake')} emissiveIntensity={rimIntensity('parking-brake')} />
          </mesh>
          <mesh position={[0, 0.04, 0]} rotation={[0, telemetry.parkingBrake ? 0.5 : -0.5, 0]}>
            <boxGeometry args={[0.09, 0.028, 0.028]} />
            <meshStandardMaterial color={telemetry.parkingBrake ? '#f59e0b' : '#475569'} />
          </mesh>
          <Text position={[0, 0.026, 0.05]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.014} color="#cbd5e1">
            PARK BRK
          </Text>
        </group>

        {/* Radio Management Panel (RMP) */}
        <group position={[0.12, 0.35, 0.34]} {...bindItem('rmp-panel')}>
          <mesh>
            <boxGeometry args={[0.26, 0.045, 0.16]} />
            <meshStandardMaterial color={rimColor('rmp-panel')} emissive={rimEmissive('rmp-panel')} emissiveIntensity={rimIntensity('rmp-panel')} />
          </mesh>
          <Text position={[0, 0.026, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.02} color="#34d399">
            118.450 / 124.800
          </Text>
        </group>

        {/* Transponder Panel */}
        <group position={[0, 0.35, 0.56]} {...bindItem('transponder')}>
          <mesh>
            <boxGeometry args={[0.38, 0.045, 0.14]} />
            <meshStandardMaterial color={rimColor('transponder')} emissive={rimEmissive('transponder')} emissiveIntensity={rimIntensity('transponder')} />
          </mesh>
          <Text position={[0, 0.026, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.022} color="#fbbf24">
            SQUAWK 4215 · ALT
          </Text>
        </group>
      </group>

      {/* ── Overhead Panel (Sloped above pilots) ── */}
      <group position={[0, 2.26, -0.58]} rotation={[0.42, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.45, 0.08, 1.18]} />
          <meshStandardMaterial color="#131e2e" roughness={0.76} />
        </mesh>

        {/* 7 interactive Overhead sub-panels with glowing Airbus-style pushbuttons */}
        {[
          { id: 'ovh-elec', label: 'ELEC', x: -0.44, z: -0.34, ok: telemetry.batteriesOn && telemetry.genAuto },
          { id: 'ovh-hyd', label: 'HYD', x: 0, z: -0.34, ok: telemetry.hydAuto },
          { id: 'ovh-fuel', label: 'FUEL', x: 0.44, z: -0.34, ok: telemetry.fuelPumpsOn },
          { id: 'ovh-air', label: 'AIR/PACKS', x: -0.32, z: 0.02, ok: telemetry.packsOn },
          { id: 'ovh-apu', label: 'APU', x: 0.32, z: 0.02, ok: telemetry.apuMaster },
          { id: 'ovh-antiice', label: 'ANTI-ICE', x: -0.32, z: 0.34, ok: !telemetry.antiIceOn },
          { id: 'ovh-lights', label: 'LIGHTS', x: 0.32, z: 0.34, ok: telemetry.landingLights || telemetry.navLights },
        ].map((sub) => (
          <group key={sub.id} position={[sub.x, -0.048, sub.z]} {...bindItem(sub.id)}>
            <mesh>
              <boxGeometry args={[0.38, 0.026, 0.27]} />
              <meshStandardMaterial
                color={rimColor(sub.id)}
                emissive={rimEmissive(sub.id)}
                emissiveIntensity={rimIntensity(sub.id)}
              />
            </mesh>
            {/* Status annunciator buttons */}
            {[-0.1, 0, 0.1].map((bx, i) => (
              <mesh key={i} position={[bx, -0.017, 0.02]}>
                <boxGeometry args={[0.048, 0.016, 0.048]} />
                <meshStandardMaterial
                  color={sub.ok ? '#1e3a5f' : '#78350f'}
                  emissive={sub.ok ? '#38bdf8' : '#f59e0b'}
                  emissiveIntensity={sub.ok ? 0.55 : 1.05}
                />
              </mesh>
            ))}
            <Text
              position={[0, -0.017, -0.075]}
              rotation={[Math.PI / 2, 0, 0]}
              fontSize={0.028}
              color="#e2e8f0"
            >
              {sub.label}
            </Text>
          </group>
        ))}
      </group>

      {/* ── Side Consoles & Sidesticks ── */}
      {/* Captain Side Console + Left-Hand Sidestick */}
      <group position={[-1.36, 0.72, -0.38]}>
        <mesh>
          <boxGeometry args={[0.34, 0.36, 1.35]} />
          <meshStandardMaterial color={panelAccent} roughness={0.8} />
        </mesh>
        <group position={[0.04, 0.24, -0.08]} {...bindItem('capt-sidestick')}>
          <mesh>
            <boxGeometry args={[0.16, 0.04, 0.16]} />
            <meshStandardMaterial color={rimColor('capt-sidestick')} emissive={rimEmissive('capt-sidestick')} emissiveIntensity={rimIntensity('capt-sidestick')} />
          </mesh>
          <mesh position={[0, 0.11, 0]} rotation={[0.08, 0, -0.06]}>
            <cylinderGeometry args={[0.022, 0.032, 0.22, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.21, 0.018]}>
            <boxGeometry args={[0.04, 0.03, 0.04]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>
      </group>

      {/* First Officer Side Console + Right-Hand Sidestick */}
      <group position={[1.36, 0.72, -0.38]}>
        <mesh>
          <boxGeometry args={[0.34, 0.36, 1.35]} />
          <meshStandardMaterial color={panelAccent} roughness={0.8} />
        </mesh>
        <group position={[-0.04, 0.24, -0.08]} {...bindItem('fo-sidestick')}>
          <mesh>
            <boxGeometry args={[0.16, 0.04, 0.16]} />
            <meshStandardMaterial color={rimColor('fo-sidestick')} emissive={rimEmissive('fo-sidestick')} emissiveIntensity={rimIntensity('fo-sidestick')} />
          </mesh>
          <mesh position={[0, 0.11, 0]} rotation={[0.08, 0, 0.06]}>
            <cylinderGeometry args={[0.022, 0.032, 0.22, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.21, 0.018]}>
            <boxGeometry args={[0.04, 0.03, 0.04]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>
      </group>

      {/* ── Twin Crew Seats (Captain & First Officer) ── */}
      {[-0.82, 0.82].map((sx, idx) => (
        <group key={idx} position={[sx, 0, 0.54]}>
          {/* Base pedestal */}
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[0.38, 0.52, 0.44]} />
            <meshStandardMaterial color="#0f1726" roughness={0.7} metalness={0.3} />
          </mesh>
          {/* Cushion */}
          <mesh position={[0, 0.56, -0.02]}>
            <boxGeometry args={[0.52, 0.12, 0.52]} />
            <meshStandardMaterial color={seatLeather} roughness={0.9} />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.94, 0.2]} rotation={[-0.12, 0, 0]}>
            <boxGeometry args={[0.5, 0.68, 0.12]} />
            <meshStandardMaterial color={seatLeather} roughness={0.9} />
          </mesh>
          {/* Side trim & headrest */}
          <mesh position={[0, 1.36, 0.25]} rotation={[-0.08, 0, 0]}>
            <boxGeometry args={[0.28, 0.19, 0.1]} />
            <meshStandardMaterial color={seatTrim} roughness={0.85} />
          </mesh>
          {/* Armrests */}
          <mesh position={[-0.27, 0.72, 0.02]}>
            <boxGeometry args={[0.07, 0.06, 0.42]} />
            <meshStandardMaterial color={seatTrim} roughness={0.8} />
          </mesh>
          <mesh position={[0.27, 0.72, 0.02]}>
            <boxGeometry args={[0.07, 0.06, 0.42]} />
            <meshStandardMaterial color={seatTrim} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </>
  );
};
