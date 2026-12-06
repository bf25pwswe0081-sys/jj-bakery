import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  children: React.ReactNode;
  enableOrbit?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

/**
 * Shared R3F Canvas with ACESFilmic tone mapping, editorial food-studio lighting,
 * ContactShadows, capped DPR at 2, and off-screen rendering pause for 60fps performance.
 */
export const Scene: React.FC<SceneProps> = ({
  children,
  enableOrbit = false,
  cameraPosition = [0, 1.35, 4.4],
  fov = 34,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: cameraPosition, fov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <ambientLight intensity={0.42} color="#FFF8EE" />
        {/* Warm Editorial Key Light */}
        <directionalLight
          position={[3.8, 6.2, 4.2]}
          intensity={1.55}
          color="#FFF5E6"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />
        {/* Soft Fill Light */}
        <directionalLight position={[-4.5, 2.5, 2]} intensity={0.45} color="#EAE8F2" />
        {/* Crisp Rim Light for Glaze & Crumb Edge Separation */}
        <spotLight position={[0, 5, -5]} intensity={1.1} angle={0.5} penumbra={0.8} color="#FFEBD6" />

        {/* Procedural Studio HDRI Environment */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="circle"
              intensity={2.4}
              position={[0, 5, -9]}
              scale={9}
              color="#FFFDF8"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[-5, 2.5, 2]}
              scale={[8, 4, 1]}
              color="#F6F0E6"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[5, 1.5, 3]}
              scale={[5, 3, 1]}
              color="#F2D7C4"
            />
          </group>
        </Environment>

        {children}

        <ContactShadows
          position={[0, -0.82, 0]}
          opacity={0.34}
          scale={6.5}
          blur={2.4}
          far={2.8}
          color="#2B1810"
        />

        {enableOrbit && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3.2}
            maxDistance={5.8}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.85}
            dampingFactor={0.07}
            enableDamping
          />
        )}
      </Canvas>
    </div>
  );
};
