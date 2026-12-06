import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { CUPCAKES, CakeItem, formatPKR } from '@/data/cakes';
import { useCartStore } from '@/store/cart';
import { useSceneStore } from '@/store/scene';
import { renderStudioCakePhoto } from '@/components/three/studioSnapshot';
import { Button } from '@/components/ui/Button';

const CupcakeCard: React.FC<{ item: CakeItem; index: number }> = ({
  item,
  index,
}) => {
  const [photoSrc, setPhotoSrc] = useState<string>(item.imageUrl ?? '');
  const addItem = useCartStore((s) => s.addItem);
  const setSelectedCake = useSceneStore((s) => s.setSelectedCake);
  const setCursorVariant = useSceneStore((s) => s.setCursorVariant);

  useEffect(() => {
    if (!item.imageUrl) {
      setPhotoSrc(renderStudioCakePhoto(item, true));
    }
  }, [item]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setCursorVariant('button')}
      onMouseLeave={() => setCursorVariant('default')}
      className="group rounded-[1.75rem] border border-[rgba(41,27,22,0.1)] bg-[var(--white)] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5"
    >
      {/* Studio Cupcake Photograph */}
      <div className="relative h-64 w-full bg-[var(--cream)] overflow-hidden">
        {photoSrc && (
          <img
            src={photoSrc}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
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

      {/* Product Details */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-55 mb-1">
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
 * Dedicated Cupcakes Collection ("SWEET LITTLE MASTERPIECES").
 */
export const CakesAndCupcakes: React.FC = () => {
  return (
    <section
      id="cupcakes"
      className="relative py-24 md:py-32 px-6 md:px-14 bg-[var(--ivory)] text-[var(--ink)] border-t border-[rgba(41,27,22,0.08)]"
    >
      <div className="max-w-[1440px] mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(41,27,22,0.12)]">
          <div>
            <p className="text-[12px] tracking-[0.06em] opacity-70 mb-3">
              Premium Editorial · Cupcakes
            </p>
            <h2 className="editorial-heading text-[clamp(2.5rem,5.5vw,5.25rem)]">
              SWEET LITTLE MASTERPIECES
            </h2>
          </div>
          <p className="text-sm opacity-75 max-w-md leading-relaxed">
            Small creations. Beautiful moments. Curated in boxes of six and
            twelve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CUPCAKES.map((cupcake, idx) => (
            <CupcakeCard key={cupcake.id} item={cupcake} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
