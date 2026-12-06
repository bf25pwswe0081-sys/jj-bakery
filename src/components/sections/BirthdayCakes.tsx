import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { BIRTHDAY_CAKES, CakeItem, formatPKR } from '@/data/cakes';
import { useCartStore } from '@/store/cart';
import { useSceneStore } from '@/store/scene';
import { renderStudioCakePhoto } from '@/components/three/studioSnapshot';
import { Button } from '@/components/ui/Button';

const BirthdayCakeCard: React.FC<{ cake: CakeItem; index: number }> = ({
  cake,
  index,
}) => {
  const [photoSrc, setPhotoSrc] = useState<string>(cake.imageUrl ?? '');
  const addItem = useCartStore((s) => s.addItem);
  const setSelectedCake = useSceneStore((s) => s.setSelectedCake);
  const setCursorVariant = useSceneStore((s) => s.setCursorVariant);

  useEffect(() => {
    if (!cake.imageUrl) {
      setPhotoSrc(renderStudioCakePhoto(cake, false));
    }
  }, [cake]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      onMouseEnter={() => setCursorVariant('button')}
      onMouseLeave={() => setCursorVariant('default')}
      className="group rounded-[1.75rem] border border-[rgba(41,27,22,0.1)] bg-[var(--white)] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Studio Food Photograph */}
      <div className="relative h-72 w-full bg-[var(--cream)] overflow-hidden">
        {photoSrc && (
          <img
            src={photoSrc}
            alt={cake.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        )}

        <button
          onClick={() => setSelectedCake(cake)}
          aria-label={`Quick view ${cake.name}`}
          className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--ivory)]/92 text-[var(--ink)] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm hover:bg-[var(--ink)] hover:text-[var(--white)]"
        >
          <Eye className="w-3 h-3" />
          Quick View
        </button>
      </div>

      {/* Product Copy & Actions */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-55 mb-1">
            {cake.eyebrow}
          </p>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl uppercase leading-tight">
              {cake.name}
            </h3>
            <span className="font-serif text-lg tabular-nums shrink-0 pt-0.5">
              {formatPKR(cake.price)}
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-[0.13em] text-[var(--chocolate)]/75 mt-1.5">
            {cake.flavorNotes.join(' · ')}
          </p>
          <p className="text-xs leading-relaxed opacity-80 mt-2.5">
            {cake.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <Button
            onClick={() => addItem(cake, 'Regular')}
            className="flex-1 py-2.5 px-4"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </Button>
          <Button
            variant="outline"
            onClick={() => setSelectedCake(cake)}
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
 * Dedicated Birthday Cakes Collection ("MADE FOR YOUR SPECIAL MOMENTS").
 */
export const BirthdayCakes: React.FC = () => {
  return (
    <section
      id="birthday-cakes"
      className="relative py-24 md:py-32 px-6 md:px-14 bg-[var(--ivory)] text-[var(--ink)] border-t border-[rgba(41,27,22,0.08)]"
    >
      <div className="max-w-[1440px] mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(41,27,22,0.12)]">
          <div>
            <p className="text-[12px] tracking-[0.06em] opacity-70 mb-3">
              Premium Editorial · Birthday Editions
            </p>
            <h2 className="editorial-heading text-[clamp(2.5rem,5.5vw,5.25rem)] max-w-3xl">
              MADE FOR YOUR SPECIAL MOMENTS
            </h2>
          </div>
          <p className="text-sm opacity-75 max-w-md leading-relaxed">
            Eight sculptural birthday cakes baked to order with cultured butter,
            single-origin chocolate, and hand-piped meringue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BIRTHDAY_CAKES.map((cake, idx) => (
            <BirthdayCakeCard key={cake.id} cake={cake} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
