import React from 'react';
import * as THREE from 'three';

interface SpoonProps {
  progress: number; // 0 (offscreen top-right) to 1 (tapping dome)
}

/**
 * Polished silver tasting spoon entering from top-right to crack the chocolate shell in Scene 7.
 */
export const Spoon: React.FC<SpoonProps> = ({ progress }) => {
  if (progress <= 0.02) return null;

  const t = Math.min(1, Math.max(0, progress));
  // Ease-out approach and subtle strike recoil
  const approach = Math.min(1, t * 1.45);
  const eased = 1 - Math.pow(1 - approach, 3);

  const posX = THREE.MathUtils.lerp(3.2, 0.52, eased);
  const posY = THREE.MathUtils.lerp(2.8, 0.88, eased);
  const posZ = THREE.MathUtils.lerp(1.4, 0.35, eased);
  const rotZ = THREE.MathUtils.lerp(0.65, 0.92, eased);

  return (
    <group
      position={[posX, posY, posZ]}
      rotation={[0.22, -0.3, rotZ]}
      scale={0.95}
    >
      {/* Spoon Bowl */}
      <mesh position={[-0.45, 0, 0]} scale={[1.2, 0.32, 0.72]} castShadow>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial
          color="#EAECEF"
          metalness={0.96}
          roughness={0.12}
        />
      </mesh>
      {/* Spoon Neck */}
      <mesh position={[0.45, 0.04, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.04, 0.055, 1.55, 16]} />
        <meshStandardMaterial
          color="#E2E5E9"
          metalness={0.95}
          roughness={0.14}
        />
      </mesh>
      {/* Spoon Handle Tip */}
      <mesh position={[1.25, 0.06, 0]} scale={[0.9, 0.3, 0.55]} castShadow>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color="#E2E5E9"
          metalness={0.95}
          roughness={0.14}
        />
      </mesh>
    </group>
  );
};
