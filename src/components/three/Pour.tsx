import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PourProps {
  color: string;
  progress: number; // 0 to 1
  type?: 'center-fill' | 'cascade';
  thickness?: number;
}

/**
 * Glossy sculpted fluid ribbon and drip simulation using TubeGeometry + PhysicalMaterial.
 */
export const Pour: React.FC<PourProps> = ({
  color,
  progress,
  type = 'center-fill',
  thickness = 0.14,
}) => {
  const ribbonRef = useRef<THREE.Mesh>(null);

  const curve = useMemo(() => {
    if (type === 'center-fill') {
      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.08, 3.1, 0.04),
        new THREE.Vector3(-0.06, 2.2, -0.04),
        new THREE.Vector3(0.05, 1.35, 0.03),
        new THREE.Vector3(0, 0.5, 0),
        new THREE.Vector3(0, 0.05, 0),
      ]);
    }
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 3.2, 0.05),
      new THREE.Vector3(0.04, 2.1, -0.02),
      new THREE.Vector3(0, 1.1, 0),
      new THREE.Vector3(0, 0.55, 0),
    ]);
  }, [type]);

  useFrame((state) => {
    if (!ribbonRef.current) return;
    const t = state.clock.elapsedTime;
    ribbonRef.current.rotation.y = Math.sin(t * 2.2) * 0.06;
  });

  if (progress <= 0.01) return null;

  const clamped = Math.min(1, Math.max(0, progress));
  const streamScaleY = Math.min(1, clamped * 1.4);
  const poolScale = Math.max(0.001, Math.min(1, (clamped - 0.15) * 1.25));

  return (
    <group>
      {/* Pouring Ribbon */}
      <mesh
        ref={ribbonRef}
        position={[0, (1 - streamScaleY) * 1.6, 0]}
        scale={[1, streamScaleY, 1]}
      >
        <tubeGeometry args={[curve, 36, thickness, 16, false]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.08}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.06}
          ior={1.45}
        />
      </mesh>

      {/* Center Pool or Cascade Cap */}
      {type === 'center-fill' ? (
        <mesh position={[0, 0.12, 0]} scale={[poolScale, poolScale, poolScale]}>
          <cylinderGeometry args={[0.42, 0.44, 0.36, 32]} />
          <meshPhysicalMaterial
            color={color}
            roughness={0.07}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
      ) : (
        <group scale={[poolScale, poolScale, poolScale]}>
          {/* Glossy dome cap */}
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[1.04, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshPhysicalMaterial
              color={color}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </mesh>
          {/* Thick drips around circumference */}
          {[0, 1.1, 2.2, 3.4, 4.5, 5.5].map((ang, i) => (
            <mesh
              key={i}
              position={[Math.cos(ang) * 1.01, -0.05 - (i % 2) * 0.12, Math.sin(ang) * 1.01]}
              scale={[0.14, 0.34 + (i % 3) * 0.1, 0.14]}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshPhysicalMaterial
                color={color}
                roughness={0.09}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
