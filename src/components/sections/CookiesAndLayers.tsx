import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { COOKIES, LAYER_CAKES, CakeItem, formatPKR } from '@/data/cakes';
import { useCartStore } from '@/store/cart';
import { useSceneStore } from '@/store/scene';
import { renderStudioCakePhoto } from '@/components/three/studioSnapshot';
import { Button } from '@/components/ui/Button';

const ItemCard: React.FC<{ item: CakeItem; index: number }> = ({
  item,
  index,
}) => {
  const [photoSrc, setPhotoSrc] = useState<string>(item.imageUrl ?? '');
  const addItem = useCartStore((s) => s.addItem);
  const setSelectedCake = useSceneStore((s) => s.setSelectedCake);
  const setCursorVariant = useSceneStore((s) => s.setCursorVariant);

  useEffect(() => {
    if (!item.imageUrl) {
      setPhotoSrc(renderStudioCakePhoto(item, false));
    }
  }, [item]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      onMouseEnter={() => setCursorVariant('button')}
      onMouseLeave={() => setCursorVariant('default')}
      className="group rounded-[1.75rem] border border-[rgba(73,49,38,0.12)] bg-[var(--white)] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5"
    >
      <div className="relative h-64 w-full bg-[var(--pink)]/45 overflow-hidden">
        {photoSrc && (
          <img
            src={photoSrc}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        )}

        <button
          onClick={() => setSelectedCake(item)}
          aria-label={`Quick view ${item.name}`}
          className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--ivory)]/92 text-[var(--ink)] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm hover:bg-[var(--ink)] hover:text-[var(--white)]"
        >
          <Eye className="w-3 h-3" />
          Quick View
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--chocolate)]/65 mb-1">
            {item.eyebrow}
          </p>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl uppercase leading-tight">
              {item.name}
            </h3>
            <span className="font-serif text-lg tabular-nums shrink-0 pt-0.5">
              {formatPKR(item.price)}
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-[0.13em] text-[var(--chocolate)]/75 mt-1.5">
            {item.flavorNotes.join(' · ')}
          </p>
          <p className="text-xs leading-relaxed opacity-80 mt-2.5">
            {item.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <Button
            onClick={() => addItem(item, item.sizes[0]?.label ?? 'Regular')}
            className="flex-1 py-2.5 px-4"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </Button>
          <Button
            variant="outline"
            onClick={() => setSelectedCake(item)}
            className="py-2.5 px-4"
          >
            Details
          </Button>
        </div>
      </div>
    </motion.article>
  );
};

/**
 * Artisanal Cookies & Multi-Tier Layer Cakes section in Pink & Brown palette.
 */
export const CookiesAndLayers: React.FC = () => {
  return (
    <section
      id="cookies-layers"
      className="relative py-24 md:py-32 px-6 md:px-14 bg-[var(--cream)] text-[var(--ink)] border-t border-[rgba(73,49,38,0.1)]"
    >
      <div className="max-w-[1440px] mx-auto space-y-20">
        {/* Layer Cakes */}
        <div id="layer-cakes" className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[rgba(73,49,38,0.14)]">
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[var(--chocolate)]/75 mb-2">
                Multi-Tier Patisserie · Layer Cakes
              </p>
              <h2 className="editorial-heading text-[clamp(2.4rem,5vw,4.8rem)]">
                LAYERED TO PERFECTION
              </h2>
            </div>
            <p className="text-sm opacity-75 max-w-md leading-relaxed">
              Four- to eighteen-tier architectural cakes alternating tender
              sponge, fruit diplomat cream, and satin chocolate ganache.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LAYER_CAKES.map((cake, idx) => (
              <ItemCard key={cake.id} item={cake} index={idx} />
            ))}
          </div>
        </div>

        {/* Cookies */}
        <div id="cookies" className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[rgba(73,49,38,0.14)]">
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[var(--chocolate)]/75 mb-2">
                Small-Batch Baked · Cookies
              </p>
              <h2 className="editorial-heading text-[clamp(2.4rem,5vw,4.8rem)]">
                WARM FROM THE OVEN
              </h2>
            </div>
            <p className="text-sm opacity-75 max-w-md leading-relaxed">
              Thick, brown-butter bakery cookies stuffed with molten speculoos,
              cream cheese, and 70% Belgian dark chocolate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COOKIES.map((cookie, idx) => (
              <ItemCard key={cookie.id} item={cookie} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
