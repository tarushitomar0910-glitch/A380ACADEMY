import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type {
  SimCameraMode,
  SimFlightState,
  SimWeather,
  VirtualAirport,
} from '../../../types';

interface FlightSimSceneProps {
  flightStateRef: React.MutableRefObject<SimFlightState>;
  weather: SimWeather;
  airport: VirtualAirport;
  cameraMode: SimCameraMode;
  onTick: (dt: number) => void;
}

/**
 * Simplified 3D A380 exterior model + virtual airport environment + weather.
 * Reads live mutable flight state each frame so React stays silky smooth at 60fps.
 */
export const FlightSimScene: React.FC<FlightSimSceneProps> = ({
  flightStateRef,
  weather,
  airport,
  cameraMode,
  onTick,
}) => {
  const planeRef = useRef<THREE.Group | null>(null);
  const gearRef = useRef<THREE.Group | null>(null);
  const engFansRef = useRef<(THREE.Mesh | null)[]>([]);
  const { camera } = useThree();
  const smoothLook = useRef(new THREE.Vector3());

  // Deterministic cloud cluster positions
  const clouds = useMemo(() => {
    const arr: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 42; i++) {
      const seed = i * 97.3;
      arr.push({
        x: Math.sin(seed * 1.1) * 950,
        y: 190 + (i % 7) * 55,
        z: -3600 + ((i * 210) % 6800),
        s: 28 + (i % 5) * 16,
      });
    }
    return arr;
  }, []);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    onTick(dt);

    const s = flightStateRef.current;
    // Scale 1 sim meter -> 0.2 scene units for crisp perspective
    const scale = 0.2;
    const px = s.x * scale;
    const py = Math.max(1.2, s.y * scale + 1.2);
    const pz = s.z * scale;

    if (planeRef.current) {
      planeRef.current.position.set(px, py, pz);
      const yawRad = -((s.headingDeg - airport.runwayHeadingDeg) * Math.PI) / 180;
      planeRef.current.rotation.order = 'YXZ';
      planeRef.current.rotation.y = yawRad;
      planeRef.current.rotation.x = (-s.pitchDeg * Math.PI) / 180;
      planeRef.current.rotation.z = (-s.bankDeg * Math.PI) / 180;
    }

    if (gearRef.current) {
      gearRef.current.visible = s.gearDown;
    }

    engFansRef.current.forEach((fan, idx) => {
      if (fan && s.enginesActive[idx]) {
        fan.rotation.z += dt * (4 + s.throttle * 18);
      }
    });

    // Camera positioning by selected mode
    if (cameraMode === 'chase') {
      const desired = new THREE.Vector3(px, py + 7.5, pz - 27);
      camera.position.lerp(desired, 0.14);
      smoothLook.current.lerp(new THREE.Vector3(px, py + 1.5, pz + 24), 0.16);
      camera.lookAt(smoothLook.current);
    } else if (cameraMode === 'wing') {
      const desired = new THREE.Vector3(px - 17, py + 3.2, pz - 5);
      camera.position.lerp(desired, 0.18);
      smoothLook.current.lerp(new THREE.Vector3(px + 2, py, pz + 8), 0.2);
      camera.lookAt(smoothLook.current);
    } else if (cameraMode === 'tower') {
      camera.position.lerp(new THREE.Vector3(38, 16, 120), 0.12);
      camera.lookAt(px, py, pz);
    }
  });

  const fogFar = Math.max(180, weather.visibilityKm * 45);
  const visibleClouds = Math.round(weather.cloudDensity * clouds.length);

  return (
    <>
      <color attach="background" args={[airport.skyTint]} />
      <fog attach="fog" args={[airport.skyTint, 80, fogFar]} />

      {cameraMode === 'orbit' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          target={[flightStateRef.current.x * 0.2, Math.max(2, flightStateRef.current.y * 0.2), flightStateRef.current.z * 0.2]}
        />
      )}

      {/* Lighting */}
      <hemisphereLight args={['#a5c9f0', '#182436', 0.85]} />
      <directionalLight position={[120, 220, -140]} intensity={1.35} color="#fff7ed" />
      <directionalLight position={[-100, 80, 120]} intensity={0.4} color="#7dd3fc" />

      {/* Ground Plane */}
      <mesh position={[0, 0, 200]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5200, 5200]} />
        <meshStandardMaterial color={airport.surfaceTint} roughness={0.95} />
      </mesh>

      {/* Subtle Ground Reference Grid */}
      <gridHelper args={[2600, 52, '#243a58', '#152236']} position={[0, 0.04, 150]} />

      {/* Runway Strip (0..720 scene units = 3600m) */}
      <group position={[0, 0.08, 0]}>
        <mesh position={[0, 0, 360]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 720]} />
          <meshStandardMaterial color="#151c27" roughness={0.9} />
        </mesh>
        {/* Edge Lines */}
        <mesh position={[-8.3, 0.02, 360]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.45, 718]} />
          <meshBasicMaterial color="#cbd5e1" />
        </mesh>
        <mesh position={[8.3, 0.02, 360]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.45, 718]} />
          <meshBasicMaterial color="#cbd5e1" />
        </mesh>
        {/* Threshold Piano Keys */}
        {[-6, -4, -2, 2, 4, 6].map((ox) => (
          <mesh key={ox} position={[ox, 0.03, 14]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.1, 16]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        ))}
        {/* Centerline Dashes */}
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} position={[0, 0.03, 40 + i * 28]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.55, 11]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        ))}
        {/* Approach Rabbit Lights */}
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={`app-${i}`} position={[0, 0.25, -18 - i * 16]}>
            <boxGeometry args={[3.2, 0.28, 0.5]} />
            <meshBasicMaterial color={i < 3 ? '#f59e0b' : '#fde68a'} />
          </mesh>
        ))}
        {/* Runway Edge Lights */}
        {Array.from({ length: 18 }).map((_, i) => (
          <React.Fragment key={`rl-${i}`}>
            <mesh position={[-9.5, 0.22, 10 + i * 40]}>
              <sphereGeometry args={[0.35, 6, 6]} />
              <meshBasicMaterial color={i > 14 ? '#f59e0b' : '#e0f2fe'} />
            </mesh>
            <mesh position={[9.5, 0.22, 10 + i * 40]}>
              <sphereGeometry args={[0.35, 6, 6]} />
              <meshBasicMaterial color={i > 14 ? '#f59e0b' : '#e0f2fe'} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* Simplified Airport Terminal & Control Tower */}
      <group position={[42, 0, 120]}>
        {/* Tower shaft */}
        <mesh position={[0, 10, 0]}>
          <cylinderGeometry args={[1.6, 2.3, 20, 8]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
        {/* Tower cab */}
        <mesh position={[0, 21, 0]}>
          <cylinderGeometry args={[3.2, 2.2, 3.2, 8]} />
          <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.25} />
        </mesh>
        {/* Terminal blocks */}
        <mesh position={[28, 4.5, 65]}>
          <boxGeometry args={[28, 9, 90]} />
          <meshStandardMaterial color="#1f2d40" roughness={0.8} />
        </mesh>
        <mesh position={[28, 4.5, 65]}>
          <boxGeometry args={[28.4, 2.2, 88]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.18} />
        </mesh>
      </group>

      {/* Weather Clouds */}
      {clouds.slice(0, visibleClouds).map((c, i) => (
        <group key={i} position={[c.x * 0.25, c.y * 0.24, c.z * 0.22]}>
          <mesh>
            <sphereGeometry args={[c.s * 0.42, 10, 8]} />
            <meshStandardMaterial color="#cbd5e1" transparent opacity={0.34} roughness={1} />
          </mesh>
          <mesh position={[c.s * 0.35, -1.5, 2]}>
            <sphereGeometry args={[c.s * 0.32, 8, 6]} />
            <meshStandardMaterial color="#cbd5e1" transparent opacity={0.28} roughness={1} />
          </mesh>
        </group>
      ))}

      {/* ── Simplified 3D Airbus A380 Exterior Model ── */}
      <group ref={planeRef}>
        {/* Main Lower+Upper Double-Deck Fuselage */}
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.18]}>
          <capsuleGeometry args={[1.05, 8.2, 10, 20]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.38} metalness={0.15} />
        </mesh>
        {/* Subtle A380 Upper-Deck Crown Bulge */}
        <mesh position={[0, 0.42, -0.1]} rotation={[Math.PI / 2, 0, 0]} scale={[0.92, 1, 1]}>
          <capsuleGeometry args={[0.78, 7.6, 8, 16]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.35} metalness={0.12} />
        </mesh>
        {/* Signature Dark Navy Livery Belly Stripe */}
        <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.96, 0.96, 8.0, 16]} />
          <meshStandardMaterial color="#162947" roughness={0.5} />
        </mesh>
        {/* Cockpit Windscreen Visor */}
        <mesh position={[0, 0.52, 4.9]} rotation={[0.45, 0, 0]}>
          <boxGeometry args={[1.1, 0.32, 0.48]} />
          <meshStandardMaterial color="#0b1526" roughness={0.15} metalness={0.8} />
        </mesh>

        {/* Left & Right Swept Main Wings */}
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh
              position={[side * 4.4, -0.25, -0.25]}
              rotation={[0, -side * 0.46, side * 0.08]}
            >
              <boxGeometry args={[8.2, 0.2, 2.35]} />
              <meshStandardMaterial color="#dbe4f0" roughness={0.42} metalness={0.2} />
            </mesh>
            {/* Wingtip Fence / Winglet */}
            <mesh position={[side * 8.15, 0.35, -1.95]} rotation={[0, -side * 0.4, 0]}>
              <boxGeometry args={[0.14, 0.95, 0.85]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.4} />
            </mesh>
            {/* Wingtip Navigation Light (Red left, Green right) */}
            <mesh position={[side * 8.2, 0.2, -1.9]}>
              <sphereGeometry args={[0.16, 8, 8]} />
              <meshBasicMaterial color={side === -1 ? '#ef4444' : '#34d399'} />
            </mesh>
          </group>
        ))}

        {/* 4 High-Bypass Wing-Mounted Turbofan Engines */}
        {[
          { x: -5.4, z: -0.35, idx: 0 },
          { x: -2.85, z: 0.72, idx: 1 },
          { x: 2.85, z: 0.72, idx: 2 },
          { x: 5.4, z: -0.35, idx: 3 },
        ].map((eng) => {
          const active = flightStateRef.current.enginesActive[eng.idx];
          return (
            <group key={eng.idx} position={[eng.x, -0.82, eng.z]}>
              {/* Nacelle */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.48, 0.42, 1.85, 16]} />
                <meshStandardMaterial
                  color={active ? '#1e3250' : '#4b2a2a'}
                  roughness={0.35}
                  metalness={0.35}
                />
              </mesh>
              {/* Spinning Fan Disc */}
              <mesh
                ref={(el) => {
                  engFansRef.current[eng.idx] = el;
                }}
                position={[0, 0, 0.94]}
              >
                <cylinderGeometry args={[0.4, 0.4, 0.08, 12]} />
                <meshStandardMaterial color={active ? '#94a3b8' : '#7f1d1d'} metalness={0.8} roughness={0.25} />
              </mesh>
              {/* Amber Ring on Inop Engine */}
              {!active && (
                <mesh position={[0, 0, 0.96]}>
                  <torusGeometry args={[0.46, 0.05, 8, 16]} />
                  <meshBasicMaterial color="#f59e0b" />
                </mesh>
              )}
            </group>
          );
        })}

        {/* Horizontal Stabilizers */}
        {[-1, 1].map((side) => (
          <mesh
            key={`hs-${side}`}
            position={[side * 2.1, 0.45, -5.05]}
            rotation={[0, -side * 0.4, 0]}
          >
            <boxGeometry args={[3.9, 0.14, 1.3]} />
            <meshStandardMaterial color="#dbe4f0" roughness={0.4} />
          </mesh>
        ))}

        {/* Tall Iconic A380 Vertical Fin */}
        <mesh position={[0, 2.05, -4.85]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.24, 3.3, 2.05]} />
          <meshStandardMaterial color="#0f2342" roughness={0.45} />
        </mesh>
        {/* Amber tail accent stripe */}
        <mesh position={[0, 2.55, -5.0]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.26, 0.45, 1.65]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.4} />
        </mesh>

        {/* Animated Retractable Landing Gear */}
        <group ref={gearRef}>
          {[
            [0, -1.35, 3.5],
            [-1.3, -1.35, -0.35],
            [1.3, -1.35, -0.35],
          ].map(([gx, gy, gz], i) => (
            <group key={i} position={[gx, gy, gz]}>
              <mesh position={[0, 0.35, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.75, 8]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.7} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.26, 0.26, 0.42, 12]} />
                <meshStandardMaterial color="#111827" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
};
