import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CAMERA_PRESETS } from '../../../content/cockpitItems';
import type { CockpitZoneId } from '../../../types';

interface CameraRigProps {
  activeZone: CockpitZoneId;
  transitionToken: number;
}

/**
 * Smoothly animates camera position & OrbitControls target when a student
 * selects a cockpit zone button, then hands control back seamlessly to manual
 * mouse/touch orbiting and zooming.
 */
export const CameraRig: React.FC<CameraRigProps> = ({ activeZone, transitionToken }) => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const desiredPos = useRef(new THREE.Vector3(0, 1.92, 2.38));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.05, -1.05));
  const isAnimating = useRef(true);

  useEffect(() => {
    const preset = CAMERA_PRESETS.find((p) => p.id === activeZone) ?? CAMERA_PRESETS[0];
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    isAnimating.current = true;
  }, [activeZone, transitionToken]);

  useFrame((_, rawDelta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const alpha = 1 - Math.exp(-dt * 6.5);

    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.01 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.01
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={0.35}
      maxDistance={4.2}
      maxPolarAngle={Math.PI * 0.92}
      minPolarAngle={0.08}
      onStart={() => {
        // Yield immediately when the user grabs the camera
        isAnimating.current = false;
      }}
    />
  );
};
