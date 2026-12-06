import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEW_CREATIONS_SLIDES, SITE_COPY } from '@/data/cakes';
import { useCircularCarousel } from '@/hooks/useCircularCarousel';
import { useCartStore } from '@/store/cart';

/**
 * Page 2 (NEW):
 * - Left: Script headline "Try Our" / "New Creations", Montserrat description, rose pill CTA "Order Your Cake Now".
 * - Right: 3-product circular carousel (center large/front, side previews 0.7 scale & 0.85 opacity)
 *   over 3 rows of "DELICIOUS" background text, script product name, and white/rose square rounded arrow buttons.
 * - Thin dark maroon strip at the bottom.
 */
export const NewPage: React.FC = () => {
  const {
    centerIndex,
    prevIndex,
    nextIndex,
    isTransitioning,
    centerSlide,
    goNext,
    goPrev,
    goToIndex,
    onKeyDown,
    onPointerDown,
    onPointerUp,
  } = useCircularCarousel(NEW_CREATIONS_SLIDES, 700);

  const addItem = useCartStore((s) => s.addItem);

  return (
    <section
      id="new-page"
      className="relative w-full bg-[var(--bg-pink)] text-[var(--brown-dark)] pt-10 pb-16 lg:min-h-[calc(100vh-92px)] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-14 my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left: Script Headline, Description & CTA */}
        <div className="lg:col-span-5 flex flex-col items-start justify-center space-y-6 z-20">
          <h1 className="font-script text-[clamp(3rem,5.6vw,5.4rem)] leading-[1.08] text-[var(--brown-dark)]">
            <span className="block">{SITE_COPY.newPage.line1}</span>
            <span className="block">{SITE_COPY.newPage.line2}</span>
          </h1>

          <p className="text-[14px] md:text-[16px] leading-[1.65] text-[var(--brown-dark)]/85 max-w-md font-normal">
            {SITE_COPY.newPage.description}
          </p>

          <button
            onClick={() => addItem(centerSlide.fallbackItem, 'Regular')}
            className="rounded-full bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] font-semibold text-sm px-8 py-4 transition-colors duration-200 shadow-sm"
          >
            {SITE_COPY.newPage.cta}
          </button>
        </div>

        {/* Right: 3-Product Circular Carousel */}
        <div
          className="lg:col-span-7 relative flex flex-col items-center justify-center outline-none"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          aria-roledescription="carousel"
          aria-label="New creations circular carousel"
        >
          {/* 3 Rows of Large Pale-Pink "DELICIOUS" Behind Cakes */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden"
          >
            {[0, 1, 2].map((row) => (
              <span
                key={row}
                className="text-[clamp(3.2rem,7.5vw,6.8rem)] font-bold uppercase tracking-[0.22em] leading-[1.05] text-[var(--brown-blob)] opacity-[0.12]"
              >
                {SITE_COPY.newPage.bgWord}
              </span>
            ))}
          </div>

          {/* Three-Product Circular Stage */}
          <div className="relative w-full max-w-[600px] h-[340px] sm:h-[400px] flex items-center justify-center touch-pan-y select-none">
            {NEW_CREATIONS_SLIDES.map((slide, idx) => {
              const isCenter = idx === centerIndex;
              const isPrev = idx === prevIndex;
              const isNext = idx === nextIndex;

              if (!isCenter && !isPrev && !isNext) return null;

              const xPos = isCenter ? '0%' : isPrev ? '-52%' : '52%';
              const yPos = isCenter ? '0px' : '28px';
              const scaleVal = isCenter ? 1 : 0.7;
              const opacityVal = isCenter ? 1 : 0.85;
              const zIdx = isCenter ? 30 : 10;

              return (
                <button
                  key={slide.id}
                  onClick={() => {
                    if (!isCenter) goToIndex(idx);
                  }}
                  aria-label={isCenter ? slide.name : `Bring ${slide.name} to front`}
                  className="absolute w-[230px] h-[290px] sm:w-[270px] sm:h-[340px] rounded-2xl overflow-hidden shadow-xl bg-[var(--cream-card)] cursor-pointer focus-visible:outline-none"
                  style={{
                    zIndex: zIdx,
                    transform: `translate3d(${xPos}, ${yPos}, 0) scale(${scaleVal})`,
                    opacity: opacityVal,
                    transition:
                      'transform 0.7s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.7s cubic-bezier(0.65, 0, 0.35, 1)',
                  }}
                >
                  <img
                    src={slide.imageUrl}
                    alt={slide.alt}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    draggable={false}
                    className="w-full h-full object-cover object-center select-none pointer-events-none"
                  />
                </button>
              );
            })}
          </div>

          {/* Stable Script Product Name (0.3s cross-fade) */}
          <div className="h-10 mt-4 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={centerSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
                className="font-script text-2xl sm:text-3xl text-[var(--brown-dark)] text-center"
              >
                {centerSlide.name}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Two Square Rounded Arrow Buttons (Left White, Right Rose) */}
          <div className="mt-4 flex items-center gap-4 z-20">
            <button
              onClick={goPrev}
              disabled={isTransitioning}
              aria-label="Previous new creation"
              className="w-11 h-11 rounded-xl bg-[var(--white)] hover:bg-[var(--cream-card)] text-[var(--brown-dark)] shadow-sm flex items-center justify-center transition-colors duration-200 disabled:opacity-60"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              disabled={isTransitioning}
              aria-label="Next new creation"
              className="w-11 h-11 rounded-xl bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] shadow-sm flex items-center justify-center transition-colors duration-200 disabled:opacity-60"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Thin Dark Maroon Strip at Bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-3 bg-[var(--brown-blob)]"
      />
    </section>
  );
};
