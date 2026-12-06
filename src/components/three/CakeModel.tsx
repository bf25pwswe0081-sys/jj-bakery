import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CakeItem } from '@/data/cakes';
import { Toppings, RealisticBlueberry, RealisticRaspberry } from './Toppings';
import { Pour } from './Pour';
import { Spoon } from './Spoon';
import { getSceneMetrics } from '@/hooks/useScrollScene';
import {
  getCrumbBumpTexture,
  getStonewareTexture,
  getTorchedMeringueTexture,
} from './textures';

interface CakeModelProps {
  cake?: CakeItem;
  heroProgress?: number;
  exploded?: boolean;
  hovered?: boolean;
  tilt?: { x: number; y: number };
  autoRotateSpeed?: number;
  scale?: number;
}

/**
 * Sculpted LatheGeometry for an authentic French entremet dome with tucked base.
 */
function createEntremetDomeGeometry(radius = 1.0, height = 0.88): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(radius * 0.88, 0),
    new THREE.Vector2(radius * 0.98, height * 0.08),
    new THREE.Vector2(radius * 1.02, height * 0.28),
    new THREE.Vector2(radius * 0.96, height * 0.56),
    new THREE.Vector2(radius * 0.78, height * 0.8),
    new THREE.Vector2(radius * 0.45, height * 0.96),
    new THREE.Vector2(0.001, height),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

/**
 * Sculpted LatheGeometry for a savarin / baked ring cake with organic rounded walls.
 */
function createBakedRingGeometry(
  innerR = 0.36,
  outerR = 1.02,
  height = 0.62,
  phiLength = Math.PI * 2
): THREE.LatheGeometry {
  const midR = (innerR + outerR) / 2;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(innerR + 0.04, -height * 0.45),
    new THREE.Vector2(innerR, -height * 0.2),
    new THREE.Vector2(innerR + 0.02, height * 0.22),
    new THREE.Vector2(midR - 0.08, height * 0.48),
    new THREE.Vector2(midR + 0.1, height * 0.46),
    new THREE.Vector2(outerR - 0.03, height * 0.2),
    new THREE.Vector2(outerR, -height * 0.18),
    new THREE.Vector2(outerR - 0.06, -height * 0.45),
    new THREE.Vector2(innerR + 0.04, -height * 0.45),
  ];
  return new THREE.LatheGeometry(pts, 52, 0, phiLength);
}

/**
 * Sculpted LatheGeometry for a piped meringue kiss.
 */
function createMeringueKissGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.24, 0.02),
    new THREE.Vector2(0.26, 0.12),
    new THREE.Vector2(0.19, 0.26),
    new THREE.Vector2(0.11, 0.42),
    new THREE.Vector2(0.04, 0.56),
    new THREE.Vector2(0.001, 0.64),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

/**
 * Procedural 3D Cake Model with food-photography PBR materials, crumb bump maps,
 * and sculpted LatheGeometry silhouettes.
 */
export const CakeModel: React.FC<CakeModelProps> = ({
  cake,
  heroProgress,
  exploded = false,
  hovered = false,
  tilt = { x: 0, y: 0 },
  autoRotateSpeed = 0.24,
  scale = 1,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const topLayerRef = useRef<THREE.Group>(null);
  const midLayerRef = useRef<THREE.Group>(null);
  const baseLayerRef = useRef<THREE.Group>(null);

  const crumbBump = useMemo(() => getCrumbBumpTexture(3), []);
  const stonewareTex = useMemo(() => getStonewareTexture(), []);
  const meringueTex = useMemo(() => getTorchedMeringueTexture(), []);

  const domeGeo = useMemo(() => createEntremetDomeGeometry(1.02, 0.92), []);
  const fullRingGeo = useMemo(() => createBakedRingGeometry(0.36, 1.02, 0.62, Math.PI * 2), []);
  const halfRingGeo = useMemo(() => createBakedRingGeometry(0.36, 1.02, 0.62, Math.PI), []);
  const meringueGeo = useMemo(() => createMeringueKissGeometry(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // ~20 seconds per revolution (2*PI / 20 = 0.314 rad/s)
    groupRef.current.rotation.y += delta * (hovered ? autoRotateSpeed * 1.45 : autoRotateSpeed);

    // Hero Scene 1 descent on scroll; otherwise gentle 6-10px sine float
    if (typeof heroProgress === 'number') {
      const { sceneIndex, localProgress } = getSceneMetrics(heroProgress, 7);
      if (sceneIndex === 0) {
        const hoverY = Math.sin(t * 1.3) * 0.035 * (1 - localProgress);
        groupRef.current.position.y = THREE.MathUtils.lerp(0.24, -0.22, localProgress) + hoverY;
        groupRef.current.position.x = THREE.MathUtils.lerp(0.08, -0.12, localProgress);
      } else {
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -0.2, 0.1) + Math.sin(t * 1.2) * 0.02;
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, -0.1, 0.1);
      }
    } else {
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.04;
    }

    const targetRotX = hovered ? tilt.y * 0.14 : 0; // up to ~8 deg
    const targetRotZ = hovered ? -tilt.x * 0.14 : 0;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.08);

    // Signature motions for layered / mille cakes + exploded modal state
    const isLayeredMotion = cake?.geometryStyle === 'layered' || cake?.geometryStyle === 'mille';
    const subtleBreath = isLayeredMotion && !exploded ? (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.09 : 0;

    const topTarget = exploded ? 0.56 : subtleBreath;
    const midTarget = exploded ? 0.14 : subtleBreath * 0.4;
    const baseTarget = exploded ? -0.32 : -subtleBreath * 0.4;

    if (topLayerRef.current) {
      topLayerRef.current.position.y = THREE.MathUtils.lerp(topLayerRef.current.position.y, topTarget, 0.09);
    }
    if (midLayerRef.current) {
      midLayerRef.current.position.y = THREE.MathUtils.lerp(midLayerRef.current.position.y, midTarget, 0.09);
    }
    if (baseLayerRef.current) {
      baseLayerRef.current.position.y = THREE.MathUtils.lerp(baseLayerRef.current.position.y, baseTarget, 0.09);
    }
  });

  // HERO SCROLL STORY MODE (7 scenes)
  if (typeof heroProgress === 'number') {
    const { sceneIndex, localProgress } = getSceneMetrics(heroProgress, 7);

    const isCutHalf = sceneIndex === 2;
    const showBerryPour = sceneIndex === 1;
    const hasBerryCore = sceneIndex >= 1;
    const showVanillaPour = sceneIndex === 3;
    const hasVanillaLayer = sceneIndex >= 3;
    const showChocPour = sceneIndex === 4;
    const hasChocDome = sceneIndex >= 4 && sceneIndex < 6;
    const showPlate = sceneIndex >= 5;
    const isCracked = sceneIndex === 6;

    const crackAmount = isCracked ? Math.min(1, localProgress * 1.35) : 0;
    const toppingOpacity =
      sceneIndex === 0
        ? localProgress * 0.55
        : sceneIndex >= 1 && sceneIndex <= 4
          ? 0.92
          : sceneIndex === 5
            ? 0.3
            : 0.65;

    return (
      <group scale={scale}>
        <group ref={groupRef}>
          {/* Hand-Thrown Stoneware Plate (Scene 6 & 7) */}
          {showPlate && (
            <group position={[0, -0.44, 0]}>
              <mesh receiveShadow>
                <cylinderGeometry args={[1.68, 1.32, 0.08, 56]} />
                <meshPhysicalMaterial
                  map={stonewareTex}
                  color="#F5EFE4"
                  roughness={0.34}
                  clearcoat={0.25}
                />
              </mesh>
              {/* Raised rim */}
              <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.62, 0.035, 16, 64]} />
                <meshPhysicalMaterial map={stonewareTex} color="#EFE7D8" roughness={0.38} />
              </mesh>
              {/* Vanilla Anglaise Pool */}
              <mesh position={[0, 0.046, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.22, 48]} />
                <meshPhysicalMaterial
                  color="#F4E7CC"
                  roughness={0.09}
                  clearcoat={0.95}
                  clearcoatRoughness={0.05}
                />
              </mesh>
            </group>
          )}

          {/* Sculpted Golden Almond-Butter Ring Cake */}
          <mesh
            geometry={isCutHalf ? halfRingGeo : fullRingGeo}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#C58B4B"
              bumpMap={crumbBump}
              bumpScale={0.025}
              roughness={0.82}
              sheen={0.25}
              sheenColor="#E6B97E"
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Exposed Cross-Section in Scene 3 */}
          {isCutHalf && (
            <group>
              <mesh position={[-0.69, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[0.64, 0.56]} />
                <meshStandardMaterial
                  color="#DFB174"
                  bumpMap={crumbBump}
                  bumpScale={0.035}
                  roughness={0.9}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh position={[0.69, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[0.64, 0.56]} />
                <meshStandardMaterial
                  color="#DFB174"
                  bumpMap={crumbBump}
                  bumpScale={0.035}
                  roughness={0.9}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.4, 0.4, 0.42, 32, 1, false, 0, Math.PI]} />
                <meshPhysicalMaterial
                  color="#B84B63"
                  roughness={0.14}
                  clearcoat={0.9}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          )}

          {/* Berry Heart Filling (Scene 2+) */}
          {hasBerryCore && !isCutHalf && (
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.41, 0.41, 0.46, 36]} />
              <meshPhysicalMaterial
                color="#B84B63"
                roughness={0.12}
                clearcoat={0.92}
                clearcoatRoughness={0.06}
              />
            </mesh>
          )}

          {/* Madagascar Vanilla Bean Chantilly (Scene 4+) */}
          {hasVanillaLayer && (
            <mesh position={[0, -0.28, 0]} scale={[0.96, 0.94, 0.96]}>
              <primitive object={domeGeo} attach="geometry" />
              <meshPhysicalMaterial
                color="#FAF4E8"
                roughness={0.34}
                sheen={0.35}
                sheenColor="#FFFFFF"
                clearcoat={0.22}
              />
            </mesh>
          )}

          {/* Tempered 70% Dark Chocolate Shell (Scene 5 & 6) */}
          {hasChocDome && (
            <group>
              <mesh geometry={domeGeo} position={[0, -0.32, 0]} castShadow>
                <meshPhysicalMaterial
                  color="#21120C"
                  roughness={0.08}
                  metalness={0.04}
                  clearcoat={1}
                  clearcoatRoughness={0.04}
                  ior={1.48}
                  envMapIntensity={1.5}
                />
              </mesh>
              {/* Delicate dark chocolate base collar */}
              <mesh position={[0, -0.32, 0]}>
                <cylinderGeometry args={[0.94, 0.96, 0.03, 48]} />
                <meshPhysicalMaterial color="#180C08" roughness={0.15} clearcoat={0.9} />
              </mesh>
              {/* Realistic Blueberry Crown */}
              <RealisticBlueberry position={[0, 0.65, 0]} scale={1.15} color="#26314F" />
            </group>
          )}

          {/* Fractured Chocolate Shell Shards (Scene 7 Climax) */}
          {isCracked && (
            <group>
              {[
                { pos: [-0.36, 0.08, 0.34], rot: [0.32, 0.2, 0.48], sc: [1.1, 0.28, 0.9] },
                { pos: [0.42, 0.06, 0.28], rot: [-0.25, -0.3, -0.52], sc: [1.0, 0.26, 0.95] },
                { pos: [0.06, 0.16, -0.44], rot: [-0.45, 0.12, 0.15], sc: [1.15, 0.25, 0.85] },
                { pos: [-0.38, 0.02, -0.32], rot: [0.22, -0.4, 0.36], sc: [0.95, 0.24, 1.0] },
              ].map((shard, idx) => (
                <mesh
                  key={idx}
                  position={[
                    shard.pos[0] * (1 + crackAmount * 0.85),
                    shard.pos[1] + crackAmount * 0.18,
                    shard.pos[2] * (1 + crackAmount * 0.85),
                  ]}
                  rotation={[
                    shard.rot[0] * (1 + crackAmount),
                    shard.rot[1],
                    shard.rot[2] * (1 + crackAmount),
                  ]}
                  scale={shard.sc as [number, number, number]}
                  castShadow
                >
                  <dodecahedronGeometry args={[0.42, 1]} />
                  <meshPhysicalMaterial
                    color="#21120C"
                    roughness={0.09}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                  />
                </mesh>
              ))}
              {/* Exposed Molten Berry Heart */}
              <mesh position={[0, 0.32, 0]}>
                <sphereGeometry args={[0.42, 28, 28]} />
                <meshPhysicalMaterial
                  color="#B84B63"
                  roughness={0.1}
                  clearcoat={0.95}
                />
              </mesh>
            </group>
          )}

          {/* Pour Effects */}
          {showBerryPour && (
            <Pour color="#C95971" progress={localProgress} type="center-fill" thickness={0.11} />
          )}
          {showVanillaPour && (
            <Pour color="#FAF4E8" progress={localProgress} type="cascade" thickness={0.14} />
          )}
          {showChocPour && (
            <Pour color="#21120C" progress={localProgress} type="cascade" thickness={0.14} />
          )}

          {/* Subtle Realistic Floating Berries & Pearls */}
          <Toppings
            primaryColor="#26314F"
            secondaryColor="#9E1F32"
            pearlColor="#F7F1E5"
            count={9}
            radius={1.58}
            speed={sceneIndex === 6 ? 0.14 : 0.26}
            opacity={toppingOpacity}
          />
        </group>

        {isCracked && <Spoon progress={localProgress} />}
      </group>
    );
  }

  // COLLECTION / DETAIL CAKE MODE
  const palette = cake?.palette ?? {
    sponge: '#C58B4B',
    filling: '#B84B63',
    glaze: '#21120C',
    topping: '#26314F',
    pearl: '#F7F1E5',
  };
  const style = cake?.geometryStyle ?? 'dome';

  const toppingVariant =
    style === 'ring-glaze'
      ? 'petals'
      : style === 'mille'
        ? 'gold'
        : style === 'layered' || style === 'drip'
          ? 'crumbs'
          : 'berries';

  return (
    <group ref={groupRef} scale={scale}>
      {/* Base Layer */}
      <group ref={baseLayerRef}>
        {style === 'ring-glaze' ? (
          <mesh geometry={fullRingGeo} position={[0, -0.08, 0]} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={palette.sponge}
              bumpMap={crumbBump}
              bumpScale={0.024}
              roughness={0.8}
            />
          </mesh>
        ) : style === 'tart' ? (
          <group position={[0, -0.26, 0]}>
            {/* Crisp Sablé Breton Crust */}
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[1.04, 0.94, 0.3, 48]} />
              <meshPhysicalMaterial
                color={palette.sponge}
                bumpMap={crumbBump}
                bumpScale={0.03}
                roughness={0.86}
              />
            </mesh>
            {/* Fluted Rim */}
            {Array.from({ length: 24 }).map((_, i) => {
              const a = (i / 24) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 1.0, 0.02, Math.sin(a) * 1.0]}
                >
                  <cylinderGeometry args={[0.08, 0.07, 0.3, 10]} />
                  <meshPhysicalMaterial
                    color={palette.sponge}
                    bumpMap={crumbBump}
                    bumpScale={0.025}
                    roughness={0.86}
                  />
                </mesh>
              );
            })}
          </group>
        ) : (
          <mesh position={[0, -0.24, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.98, 1.0, 0.36, 48]} />
            <meshPhysicalMaterial
              color={palette.sponge}
              bumpMap={crumbBump}
              bumpScale={0.026}
              roughness={0.82}
            />
          </mesh>
        )}
      </group>

      {/* Mid Filling Layer */}
      <group ref={midLayerRef}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.95, 0.95, 0.26, 48]} />
          <meshPhysicalMaterial
            color={palette.filling}
            roughness={0.22}
            clearcoat={0.45}
            sheen={0.3}
          />
        </mesh>
        {style === 'mille' && (
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.98, 0.98, 0.07, 48]} />
            <meshPhysicalMaterial
              color={palette.sponge}
              bumpMap={crumbBump}
              bumpScale={0.02}
              roughness={0.62}
              clearcoat={0.3}
            />
          </mesh>
        )}
      </group>

      {/* Top Glaze / Sculpted Crown */}
      <group ref={topLayerRef}>
        {style === 'dome' ? (
          <group position={[0, -0.24, 0]}>
            <mesh geometry={domeGeo} castShadow>
              <meshPhysicalMaterial
                color={palette.glaze}
                roughness={0.07}
                metalness={0.03}
                clearcoat={1}
                clearcoatRoughness={0.04}
                ior={1.48}
                envMapIntensity={1.45}
              />
            </mesh>
            {/* Thin chocolate / gold base ring */}
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.94, 0.95, 0.03, 48]} />
              <meshPhysicalMaterial color="#1A0E09" roughness={0.18} clearcoat={0.85} />
            </mesh>
          </group>
        ) : style === 'tart' ? (
          <group position={[0, 0.2, 0]}>
            {/* Glossy Lemon Curd Pool */}
            <mesh position={[0, -0.02, 0]}>
              <cylinderGeometry args={[0.96, 0.96, 0.08, 48]} />
              <meshPhysicalMaterial
                color={palette.filling}
                roughness={0.09}
                clearcoat={0.95}
              />
            </mesh>
            {/* Torched Swiss Meringue Kisses */}
            {[0, 1.05, 2.1, 3.14, 4.2, 5.25].map((ang, i) => (
              <mesh
                key={i}
                geometry={meringueGeo}
                position={[Math.cos(ang) * 0.48, 0, Math.sin(ang) * 0.48]}
                scale={0.92}
                castShadow
              >
                <meshPhysicalMaterial
                  map={meringueTex}
                  roughness={0.32}
                  sheen={0.4}
                />
              </mesh>
            ))}
            <mesh geometry={meringueGeo} position={[0, 0, 0]} scale={1.15} castShadow>
              <meshPhysicalMaterial map={meringueTex} roughness={0.32} sheen={0.4} />
            </mesh>
          </group>
        ) : style === 'cloud' ? (
          <group position={[0, 0.2, 0]}>
            {/* Piped Mascarpone Quenelles */}
            {[0, 1.05, 2.1, 3.14, 4.2, 5.25].map((ang, i) => (
              <mesh
                key={i}
                position={[Math.cos(ang) * 0.52, 0.06, Math.sin(ang) * 0.52]}
                rotation={[0, -ang, 0.2]}
                scale={[0.32, 0.22, 0.24]}
                castShadow
              >
                <sphereGeometry args={[1, 24, 24]} />
                <meshPhysicalMaterial
                  color="#FAF4E8"
                  roughness={0.28}
                  sheen={0.35}
                />
              </mesh>
            ))}
            <RealisticRaspberry position={[0, 0.22, 0]} scale={1.45} color={palette.topping} />
          </group>
        ) : (
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.98, 0.98, 0.3, 48]} />
            <meshPhysicalMaterial
              color={palette.glaze}
              bumpMap={style === 'tower' ? crumbBump : undefined}
              bumpScale={style === 'tower' ? 0.025 : 0}
              roughness={style === 'tower' ? 0.85 : 0.11}
              clearcoat={style === 'tower' ? 0 : 0.9}
              clearcoatRoughness={0.06}
            />
          </mesh>
        )}

        {/* Realistic Top Garnish */}
        {style !== 'tart' && style !== 'cloud' && (
          style === 'mille' ? (
            /* Crinkled 24k Gold Leaf Accent */
            <mesh position={[0, 0.53, 0]} rotation={[0.2, 0.4, 0.1]} scale={[0.16, 0.015, 0.12]}>
              <dodecahedronGeometry args={[1, 1]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.18} />
            </mesh>
          ) : style === 'cheesecake' || style === 'dome' ? (
            <RealisticBlueberry
              position={[0, style === 'dome' ? 0.72 : 0.56, 0]}
              scale={1.1}
              color={palette.topping}
            />
          ) : (
            <RealisticRaspberry
              position={[0, 0.56, 0]}
              scale={1.15}
              color={palette.topping}
            />
          )
        )}
      </group>

      {/* Subtle Orbiting Micro-Garnishes */}
      <Toppings
        primaryColor={palette.topping}
        secondaryColor={palette.filling}
        pearlColor={palette.pearl}
        count={8}
        radius={1.48}
        speed={hovered ? 0.55 : 0.22}
        variant={toppingVariant}
      />
    </group>
  );
};
