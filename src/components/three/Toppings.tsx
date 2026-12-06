import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ToppingsProps {
  primaryColor?: string;
  secondaryColor?: string;
  pearlColor?: string;
  count?: number;
  radius?: number;
  speed?: number;
  opacity?: number;
  variant?: 'berries' | 'petals' | 'crumbs' | 'gold';
}

interface ParticleSeed {
  angle: number;
  height: number;
  dist: number;
  scale: number;
  speedOffset: number;
  kind: 0 | 1 | 2;
  rot: [number, number, number];
}

/**
 * Realistic Blueberry mesh with oblate silhouette, dusty bloom sheen, and tiny calyx crown.
 */
export const RealisticBlueberry: React.FC<{
  position?: [number, number, number];
  scale?: number;
  color?: string;
  opacity?: number;
}> = ({ position = [0, 0, 0], scale = 1, color = '#2C3759', opacity = 1 }) => (
  <group position={position} scale={scale}>
    <mesh scale={[1, 0.82, 1]} castShadow>
      <sphereGeometry args={[0.11, 20, 18]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.44}
        metalness={0.02}
        sheen={0.75}
        sheenRoughness={0.5}
        sheenColor="#9FB0D6"
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
    {/* Tiny calyx crown */}
    <mesh position={[0, 0.085, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.032, 0.025, 5]} />
      <meshStandardMaterial
        color="#1B2136"
        roughness={0.75}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  </group>
);

/**
 * Realistic Raspberry cluster built from micro-drupelets.
 */
export const RealisticRaspberry: React.FC<{
  position?: [number, number, number];
  scale?: number;
  color?: string;
  opacity?: number;
}> = ({ position = [0, 0, 0], scale = 1, color = '#9E1F32', opacity = 1 }) => {
  const drupelets = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let ring = 0; ring < 3; ring++) {
      const y = (ring - 1) * 0.042;
      const r = ring === 2 ? 0.032 : 0.052;
      const n = ring === 2 ? 4 : 6;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + ring * 0.4;
        pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
    }
    return pts;
  }, []);

  return (
    <group position={position} scale={scale}>
      {drupelets.map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshPhysicalMaterial
            color={color}
            roughness={0.38}
            sheen={0.65}
            sheenColor="#E68A98"
            clearcoat={0.25}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Subtle, editorial floating micro-garnishes (berries, petals, gold leaf, toasted crumbs).
 */
export const Toppings: React.FC<ToppingsProps> = ({
  primaryColor = '#2C3759',
  secondaryColor = '#9E1F32',
  pearlColor = '#F7F1E5',
  count = 10,
  radius = 1.52,
  speed = 0.28,
  opacity = 1,
  variant = 'berries',
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const seeds = useMemo<ParticleSeed[]>(() => {
    const arr: ParticleSeed[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      arr.push({
        angle: t * Math.PI * 2 + (i % 3) * 0.52,
        height: ((i % 5) - 2) * 0.24 + Math.sin(i * 1.9) * 0.14,
        dist: radius + (i % 3) * 0.2,
        scale: 0.55 + (i % 4) * 0.14,
        speedOffset: 0.65 + (i % 5) * 0.12,
        kind: (i % 3) as 0 | 1 | 2,
        rot: [i * 0.7, i * 1.1, i * 0.4],
      });
    }
    return arr;
  }, [count, radius]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * speed * 0.45;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const s = seeds[idx];
      if (!s) return;
      child.position.y =
        s.height + Math.sin(t * 1.05 * s.speedOffset + s.angle) * 0.08;
      child.rotation.x += delta * 0.25 * s.speedOffset;
      child.rotation.z += delta * 0.18 * s.speedOffset;
    });
  });

  if (opacity <= 0.02) return null;

  return (
    <group ref={groupRef}>
      {seeds.map((s, idx) => {
        const x = Math.cos(s.angle) * s.dist;
        const z = Math.sin(s.angle) * s.dist;

        if (variant === 'berries') {
          if (s.kind === 0) {
            return (
              <RealisticBlueberry
                key={idx}
                position={[x, s.height, z]}
                scale={s.scale * 0.75}
                color={primaryColor}
                opacity={opacity}
              />
            );
          }
          if (s.kind === 1) {
            return (
              <RealisticRaspberry
                key={idx}
                position={[x, s.height, z]}
                scale={s.scale * 0.8}
                color={secondaryColor}
                opacity={opacity}
              />
            );
          }
          // Subtle sugar/vanilla pearl
          return (
            <mesh key={idx} position={[x, s.height, z]} scale={s.scale * 0.045}>
              <sphereGeometry args={[1, 14, 14]} />
              <meshPhysicalMaterial
                color={pearlColor}
                roughness={0.22}
                clearcoat={0.75}
                transparent={opacity < 1}
                opacity={opacity}
              />
            </mesh>
          );
        }

        // Petals, gold leaf, or toasted crumbs
        const isGold = variant === 'gold' && s.kind === 0;
        const isPetal = variant === 'petals' && s.kind !== 2;

        return (
          <mesh
            key={idx}
            position={[x, s.height, z]}
            rotation={s.rot}
            scale={
              isPetal
                ? [s.scale * 0.09, s.scale * 0.008, s.scale * 0.065]
                : isGold
                  ? [s.scale * 0.065, s.scale * 0.004, s.scale * 0.05]
                  : [s.scale * 0.042, s.scale * 0.028, s.scale * 0.036]
            }
          >
            {isPetal || isGold ? (
              <cylinderGeometry args={[1, 0.85, 1, 7]} />
            ) : (
              <dodecahedronGeometry args={[1, 0]} />
            )}
            <meshPhysicalMaterial
              color={
                s.kind === 0
                  ? primaryColor
                  : s.kind === 1
                    ? secondaryColor
                    : pearlColor
              }
              roughness={isGold ? 0.18 : 0.72}
              metalness={isGold ? 0.92 : 0.02}
              sheen={isPetal ? 0.6 : 0}
              transparent={opacity < 1}
              opacity={opacity}
            />
          </mesh>
        );
      })}
    </group>
  );
};
