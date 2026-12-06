import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CAKES } from '@/data/cakes';
import { Scene } from '@/components/three/Scene';
import { CakeModel } from '@/components/three/CakeModel';

/**
 * Interactive Cross-Section section ("Inside").
 * Hovering or clicking layer callouts highlights ingredients and toggles exploded 3D separation.
 */
export const Inside: React.FC = () => {
  const signatureCake = CAKES[0];
  const [activeLayer, setActiveLayer] = useState(0);
  const [exploded, setExploded] = useState(true);

  return (
    <section
      id="inside"
      className="relative py-24 md:py-32 px-6 md:px-14 bg-[var(--color-soft-white)] text-[var(--color-ink)] border-t border-[rgba(20,17,16,0.08)]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy & Interactive Layer Hotspots */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.22em] opacity-65">
            Interactive 3D Experience · Cross-Section
          </p>
          <h2 className="editorial-heading text-[clamp(2.5rem,5vw,5rem)]">
            EVERY LAYER TELLS A STORY
          </h2>
          <p className="text-sm leading-relaxed opacity-80 max-w-md">
            Hover or select any layer to inspect the architecture of our
            signature Molten Chocolate Dome—engineered for contrast in every
            millimeter.
          </p>

          <div className="space-y-3 pt-2">
            {signatureCake.layers.map((layer, idx) => {
              const isSelected = activeLayer === idx;
              return (
                <button
                  key={layer.name}
                  onMouseEnter={() => {
                    setActiveLayer(idx);
                    setExploded(true);
                  }}
                  onClick={() => {
                    setActiveLayer(idx);
                    setExploded(true);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? 'bg-[var(--color-cream)] border-[var(--color-espresso)]/35 shadow-sm'
                      : 'border-[rgba(20,17,16,0.08)] hover:border-[rgba(20,17,16,0.22)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[rgba(20,17,16,0.2)]"
                        style={{ backgroundColor: layer.color }}
                      />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                        0{idx + 1} · {layer.name}
                      </span>
                    </div>
                    <span className="text-[11px] opacity-55">
                      {layer.material}
                    </span>
                  </div>
                  {isSelected && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs opacity-75 mt-2 pl-6"
                    >
                      {layer.note}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Exploded 3D Cross-Section */}
        <div className="lg:col-span-7 relative h-[420px] md:h-[540px] rounded-[2.5rem] bg-[var(--color-cream)]/60 border border-[rgba(20,17,16,0.08)] overflow-hidden">
          <Scene enableOrbit={true} cameraPosition={[0, 1.45, 4.35]} fov={33}>
            <CakeModel
              cake={signatureCake}
              exploded={exploded}
              autoRotateSpeed={0.2}
              scale={1.18}
            />
          </Scene>

          <div className="absolute top-6 right-6 z-10 flex items-center gap-2">
            <button
              onClick={() => setExploded(!exploded)}
              className="rounded-full bg-[var(--color-soft-white)] px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-medium border border-[rgba(20,17,16,0.14)] hover:bg-[var(--color-ink)] hover:text-[var(--color-soft-white)] transition-colors"
            >
              {exploded ? 'Assemble' : 'Explode View'}
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] opacity-65 pointer-events-none">
            <span>{signatureCake.layers[activeLayer]?.name}</span>
            <span>Drag to inspect 360°</span>
          </div>
        </div>
      </div>
    </section>
  );
};
