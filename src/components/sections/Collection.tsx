import React, { useRef, useState } from 'react';
import { LayoutGrid, GalleryHorizontalEnd, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAKES, CakeCategory, CakeItem, CakeSize, formatPKR } from '@/data/cakes';
import { useCartStore } from '@/store/cart';
import { useSceneStore } from '@/store/scene';
import { Scene } from '@/components/three/Scene';
import { CakeModel } from '@/components/three/CakeModel';
import { Button } from '@/components/ui/Button';

const CATEGORIES: CakeCategory[] = ['All', 'Chocolate', 'Fruit', 'Cream', 'Nut'];

interface CakeCardProps {
  cake: CakeItem;
  isActive?: boolean;
  isCarousel?: boolean;
}

const CakeCard: React.FC<CakeCardProps> = ({
  cake,
  isActive = true,
  isCarousel = false,
}) => {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [selectedSize, setSelectedSize] = useState<CakeSize>('Mini');

  const addItem = useCartStore((s) => s.addItem);
  const setSelectedCake = useSceneStore((s) => s.setSelectedCake);
  const setCursorVariant = useSceneStore((s) => s.setCursorVariant);

  const sizeObj =
    cake.sizes.find((s) => s.label === selectedSize) ?? cake.sizes[0];
  const price = Math.round(cake.price * sizeObj.multiplier);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: nx, y: ny });
  };

  return (
    <article
      onMouseEnter={() => {
        setHovered(true);
        setCursorVariant('cake');
      }}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
        setCursorVariant('default');
      }}
      onMouseMove={handleMouseMove}
      className={`group rounded-[2rem] border border-[rgba(22,17,15,0.1)] p-6 md:p-8 flex flex-col justify-between transition-all duration-700 ${
        isCarousel
          ? isActive
            ? 'scale-100 opacity-100 blur-0'
            : 'scale-[0.9] opacity-60 blur-[1.2px] hover:opacity-90 hover:blur-0'
          : 'scale-100 opacity-100'
      }`}
      style={{
        backgroundColor: hovered ? cake.bgColor : 'var(--color-soft-white)',
      }}
    >
      {/* Top Meta */}
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-65">
        <span>{cake.eyebrow}</span>
        <span>{cake.category}</span>
      </div>

      {/* 3D Interactive Cake Stage (~20s per revolution) */}
      <div className="h-[250px] md:h-[290px] w-full my-2 relative">
        <Scene enableOrbit={true} cameraPosition={[0, 1.3, 4.25]} fov={33}>
          <CakeModel
            cake={cake}
            hovered={hovered}
            tilt={tilt}
            autoRotateSpeed={0.314}
            scale={1.06}
          />
        </Scene>
      </div>

      {/* Copy & Controls */}
      <div className="space-y-4">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl md:text-3xl uppercase leading-none">
              {cake.name}
            </h3>
            <span className="font-serif text-xl md:text-2xl tabular-nums shrink-0">
              {formatPKR(price)}
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--chocolate)]/70 mt-2">
            {cake.flavorNotes.join(' · ')}
          </p>
          <p className="text-xs leading-relaxed opacity-80 mt-2.5 line-clamp-2">
            {cake.description}
          </p>
        </div>

        {/* Size Selector */}
        <div className="flex items-center gap-1.5 pt-1">
          {cake.sizes.map((s) => (
            <button
              key={s.label}
              onClick={() => setSelectedSize(s.label)}
              className={`px-3 py-1 rounded-full text-[11px] border transition-colors ${
                selectedSize === s.label
                  ? 'bg-[var(--ink)] text-[var(--color-soft-white)] border-[var(--ink)]'
                  : 'border-[rgba(22,17,15,0.16)] hover:border-[var(--ink)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-1">
          <Button
            onClick={() => addItem(cake, selectedSize)}
            className="flex-1 py-3 px-4"
          >
            Add to Cart
          </Button>
          <Button
            variant="outline"
            onClick={() => setSelectedCake(cake)}
            className="py-3 px-4"
          >
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
};

/**
 * 9-Cake Collection with flavor-tinted background transitions, 01–09 index,
 * line-style progress bar, and Carousel/Grid toggle.
 */
export const Collection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('All');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredCakes =
    activeCategory === 'All'
      ? CAKES
      : CAKES.filter((c) => c.category === activeCategory);

  const activeCake = filteredCakes[activeIndex] ?? filteredCakes[0];
  const progressPercent =
    filteredCakes.length > 1
      ? ((activeIndex + 1) / filteredCakes.length) * 100
      : 100;

  const scrollCarousel = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const nextIdx = Math.max(
      0,
      Math.min(filteredCakes.length - 1, activeIndex + dir)
    );
    setActiveIndex(nextIdx);
    const cardWidth = el.firstElementChild?.clientWidth ?? 400;
    el.scrollTo({
      left: nextIdx * (cardWidth + 24),
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 400;
    const idx = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.max(0, Math.min(filteredCakes.length - 1, idx)));
  };

  return (
    <section
      id="collection"
      className="relative py-24 md:py-32 px-6 md:px-14 text-[var(--ink)] transition-colors duration-[800ms]"
      style={{
        backgroundColor:
          viewMode === 'carousel' && activeCake
            ? activeCake.bgColor
            : 'var(--cream)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[rgba(22,17,15,0.12)]">
          <div>
            <p className="text-[12px] tracking-[0.06em] opacity-70 mb-3">
              Premium Editorial · Nine Editions
            </p>
            <h2 className="editorial-heading text-[clamp(2.5rem,5.5vw,5.5rem)] max-w-3xl">
              THE COLLECTION
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Filter Chips */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter cakes by flavor"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(0);
                    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
                  }}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] transition-colors border ${
                    activeCategory === cat
                      ? 'bg-[var(--ink)] text-[var(--color-soft-white)] border-[var(--ink)]'
                      : 'border-[rgba(22,17,15,0.18)] hover:border-[var(--ink)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Carousel / Grid View Toggle */}
            <div className="inline-flex items-center rounded-full border border-[rgba(22,17,15,0.18)] p-1">
              <button
                onClick={() => setViewMode('carousel')}
                aria-label="Carousel view"
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'carousel'
                    ? 'bg-[var(--ink)] text-[var(--color-soft-white)]'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <GalleryHorizontalEnd className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--ink)] text-[var(--color-soft-white)]'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Mode */}
        {viewMode === 'carousel' ? (
          <div className="relative mt-12">
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6 px-2 md:px-12"
            >
              {filteredCakes.map((cake, idx) => (
                <div
                  key={cake.id}
                  className="snap-center shrink-0 w-[86vw] sm:w-[400px] lg:w-[420px]"
                >
                  <CakeCard
                    cake={cake}
                    isCarousel={true}
                    isActive={idx === activeIndex}
                  />
                </div>
              ))}
            </div>

            {/* 01..09 Index + Line Progress Bar + Prev/Next */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 px-2">
              <div className="flex items-center gap-4 flex-1 max-w-md">
                <span className="text-xs font-medium tabular-nums tracking-[0.16em]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredCakes.length).padStart(2, '0')}
                </span>
                <div className="flex-1 h-[1px] bg-[rgba(22,17,15,0.16)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--ink)] transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={() => scrollCarousel(-1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous cake"
                  className="p-2.5 rounded-full border border-[rgba(22,17,15,0.2)] disabled:opacity-30 hover:bg-[var(--ink)] hover:text-[var(--color-soft-white)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollCarousel(1)}
                  disabled={activeIndex >= filteredCakes.length - 1}
                  aria-label="Next cake"
                  className="p-2.5 rounded-full border border-[rgba(22,17,15,0.2)] disabled:opacity-30 hover:bg-[var(--ink)] hover:text-[var(--color-soft-white)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Grid Mode */
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCakes.map((cake) => (
              <CakeCard key={cake.id} cake={cake} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
