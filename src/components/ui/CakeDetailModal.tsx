import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers } from 'lucide-react';
import { CakeSize, formatPKR } from '@/data/cakes';
import { useSceneStore } from '@/store/scene';
import { useCartStore } from '@/store/cart';
import { Scene } from '@/components/three/Scene';
import { CakeModel } from '@/components/three/CakeModel';
import { Button } from './Button';

/**
 * Interactive 3D Cake Detail Modal with Exploded Layer View, size selector, and ingredient callouts.
 */
export const CakeDetailModal: React.FC = () => {
  const { selectedCake, setSelectedCake } = useSceneStore();
  const addItem = useCartStore((s) => s.addItem);

  const [exploded, setExploded] = useState(true);
  const [selectedSize, setSelectedSize] = useState<CakeSize>('Mini');

  if (!selectedCake) return null;

  const sizeObj =
    selectedCake.sizes.find((s) => s.label === selectedSize) ??
    selectedCake.sizes[0];
  const computedPrice = Math.round(selectedCake.price * sizeObj.multiplier);

  return (
    <AnimatePresence>
      <motion.div
        key="cake-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedCake(null)}
        className="fixed inset-0 z-[85] bg-[rgba(20,17,16,0.52)] backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      >
        <motion.div
          key="cake-detail-panel"
          initial={{ y: 24, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl rounded-[2rem] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 border border-[rgba(20,17,16,0.12)]"
          style={{ backgroundColor: selectedCake.bgColor }}
        >
          <button
            onClick={() => setSelectedCake(null)}
            aria-label="Close cake details"
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-[var(--color-soft-white)]/85 text-[var(--color-ink)] hover:bg-[var(--color-soft-white)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Interactive 3D Exploded / Assembled Stage */}
          <div className="lg:col-span-6 h-[340px] lg:h-[580px] relative">
            <Scene enableOrbit={true} cameraPosition={[0, 1.4, 4.3]} fov={34}>
              <CakeModel
                cake={selectedCake}
                exploded={exploded}
                autoRotateSpeed={0.22}
                scale={1.15}
              />
            </Scene>

            <button
              onClick={() => setExploded(!exploded)}
              className="absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-[var(--color-soft-white)]/90 text-[var(--color-ink)] px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-medium shadow-sm hover:bg-[var(--color-soft-white)] transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              {exploded ? 'Assemble Layers' : 'Explode Layers'}
            </button>
          </div>

          {/* Right: Editorial Specs & Layer Breakdown */}
          <div className="lg:col-span-6 bg-[var(--color-soft-white)] text-[var(--color-ink)] p-7 md:p-10 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] opacity-60 mb-2">
                {selectedCake.eyebrow} · {selectedCake.category}
              </p>
              <h2 className="font-serif text-3xl md:text-5xl uppercase leading-[0.92] mb-3">
                {selectedCake.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-espresso)]/70 mb-4">
                {selectedCake.flavorNotes.join(' · ')}
              </p>
              <p className="text-sm leading-relaxed opacity-85 mb-6">
                {selectedCake.description}
              </p>

              {/* Layer Callouts */}
              <div className="space-y-3 mb-7">
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-55">
                  Architecture &amp; Layers
                </p>
                {selectedCake.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="flex items-start gap-3 pb-2.5 border-b border-[rgba(20,17,16,0.08)]"
                  >
                    <span
                      className="w-3 h-3 rounded-full mt-1 shrink-0 border border-[rgba(20,17,16,0.15)]"
                      style={{ backgroundColor: layer.color }}
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em]">
                        {layer.name}{' '}
                        <span className="font-normal opacity-60">
                          — {layer.material}
                        </span>
                      </p>
                      <p className="text-xs opacity-70 mt-0.5">{layer.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Size & Add to Cart */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap gap-2">
                {selectedCake.sizes.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => setSelectedSize(s.label)}
                    className={`px-4 py-2 rounded-full text-xs border transition-colors ${
                      selectedSize === s.label
                        ? 'bg-[var(--color-ink)] text-[var(--color-soft-white)] border-[var(--color-ink)]'
                        : 'border-[rgba(20,17,16,0.2)] hover:border-[var(--color-ink)]'
                    }`}
                  >
                    <span className="font-medium">{s.label}</span>{' '}
                    <span className="opacity-65">({s.diameter})</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] opacity-55 block">
                    Price
                  </span>
                  <span className="font-serif text-2xl md:text-3xl tabular-nums">
                    {formatPKR(computedPrice)}
                  </span>
                </div>
                <Button
                  onClick={() => {
                    addItem(selectedCake, selectedSize);
                    setSelectedCake(null);
                  }}
                >
                  Add to Bag · {formatPKR(computedPrice)}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
