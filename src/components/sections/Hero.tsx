import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, SITE_COPY } from '@/data/cakes';
import { useHeroSlider } from '@/hooks/useHeroSlider';
import { useReducedMotion } from '@/hooks/useScrollScene';

interface HeroProps {
  onScrollToCollection: () => void;
}

/**
 * Page 1 (HOME):
 * - Fixed #FFCDD5 skin-pink background, fixed #4A1F27 organic blob, fixed black pedestal stand.
 * - Product slides out left and in from right every 4s (0.7s ease-in-out), or via pointer drag/swipe/arrows/dots.
 * - Product name displayed in bold brush script under the stand.
 */
export const Hero: React.FC<HeroProps> = ({ onScrollToCollection }) => {
  const reducedMotion = useReducedMotion();
  const {
    activeIndex,
    direction,
    activeSlide,
    dragX,
    isDragging,
    pauseNow,
    scheduleResume,
    next,
    prev,
    goTo,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onKeyDown,
  } = useHeroSlider({
    slides: HERO_SLIDES,
    intervalMs: 4000,
    resumeDelayMs: 3000,
  });

  const slideVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0, x: 0 }
        : { opacity: 0.4, x: dir > 0 ? 110 : -110 },
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: reducedMotion ? 0.15 : 0.7, ease: 'easeInOut' },
    },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0, x: 0 }
        : {
            opacity: 0.4,
            x: dir > 0 ? -110 : 110,
            transition: { duration: 0.7, ease: 'easeInOut' },
          },
  };

  return (
    <section
      id="hero"
      className="relative w-full bg-[var(--bg-pink)] text-[var(--brown-dark)] py-10 md:py-16 lg:min-h-[calc(100vh-92px)] flex items-center overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left: Copy */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center space-y-6">
          <h1 className="font-script text-[clamp(3rem,5.8vw,5.75rem)] leading-[1.08] tracking-normal">
            <span className="block text-[var(--brown-dark)]">
              {SITE_COPY.hero.line1}
            </span>
            <span className="block text-[var(--rose)]">
              {SITE_COPY.hero.line2}
            </span>
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.65] text-[var(--brown-dark)] max-w-xl font-normal">
            {SITE_COPY.hero.description}
          </p>

          <div className="pt-2">
            <button
              onClick={onScrollToCollection}
              className="rounded-full bg-[var(--rose)] hover:bg-[var(--rose-hover)] text-[var(--brown-dark)] font-semibold text-sm md:text-[15px] px-8 py-4 transition-colors duration-200 shadow-sm"
            >
              {SITE_COPY.hero.cta}
            </button>
          </div>
        </div>

        {/* Right: Fixed Maroon Blob + Fixed Black Stand + Draggable/Auto-Swiping Product */}
        <div
          className="lg:col-span-6 flex flex-col items-center justify-center relative outline-none"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={pauseNow}
          onMouseLeave={scheduleResume}
          aria-roledescription="carousel"
          aria-label="Featured bakery creations"
        >
          <div className="relative w-full max-w-[460px] flex flex-col items-center justify-center pt-4">
            {/* Fixed Dark Maroon Organic Blob (#4A1F27) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 460 440"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[56%] w-[320px] sm:w-[400px] md:w-[440px] h-auto pointer-events-none select-none"
            >
              <path
                d="M238.5,24.2C306.8,22.4,376.4,54.8,412.2,113.1C448.1,171.4,450.2,255.6,411.8,317.8C373.4,380,294.5,420.2,217.2,418.4C139.9,416.6,64.2,372.8,31.4,308.6C-1.4,244.4,8.7,159.8,48.6,102.2C88.5,44.6,170.2,26,238.5,24.2Z"
                fill="#4A1F27"
              />
            </svg>

            {/* Draggable Product Stage Above Stand */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
              className="relative z-10 w-[260px] h-[325px] sm:w-[300px] sm:h-[375px] overflow-hidden flex items-end justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
            >
              <div
                className="w-full h-full"
                style={{
                  transform: `translateX(${dragX}px)`,
                  transition: isDragging ? 'none' : 'transform 0.25s ease-out',
                }}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeSlide.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full h-full rounded-2xl overflow-hidden shadow-xl bg-[var(--cream-card)]"
                  >
                    <img
                      src={activeSlide.imageUrl}
                      alt={activeSlide.alt}
                      draggable={false}
                      className="w-full h-full object-cover object-center select-none pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Completely Stationary Black Pedestal Cake Stand */}
            <div
              aria-hidden="true"
              className="relative z-10 -mt-2 flex flex-col items-center pointer-events-none"
            >
              <div className="w-[290px] sm:w-[330px] h-4 rounded-full bg-gradient-to-b from-[#2B2423] to-[#120E0D] shadow-lg" />
              <div className="w-10 h-9 bg-gradient-to-r from-[#120E0D] via-[#2B2423] to-[#120E0D]" />
              <div className="w-40 h-3.5 rounded-full bg-gradient-to-b from-[#26201E] to-[#0D0A09] shadow-md" />
              <div className="w-56 h-3.5 rounded-full bg-[rgba(42,22,24,0.24)] blur-[6px] mt-1" />
            </div>

            {/* Script Product Name + Arrows & 8 Dots */}
            <div className="relative z-20 mt-5 flex flex-col items-center gap-3">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  aria-live="polite"
                  className="font-script text-xl sm:text-2xl text-[var(--brown-dark)] text-center"
                >
                  {activeSlide.name}
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    pauseNow();
                    prev();
                    scheduleResume();
                  }}
                  aria-label="Previous product"
                  className="p-2 rounded-full bg-[var(--white)]/75 hover:bg-[var(--white)] text-[var(--brown-dark)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => {
                        pauseNow();
                        goTo(idx);
                        scheduleResume();
                      }}
                      aria-label={`Go to slide ${idx + 1}: ${slide.name}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === activeIndex
                          ? 'w-5 bg-[var(--brown-blob)]'
                          : 'w-2 bg-[var(--brown-blob)]/30 hover:bg-[var(--brown-blob)]/60'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => {
                    pauseNow();
                    next();
                    scheduleResume();
                  }}
                  aria-label="Next product"
                  className="p-2 rounded-full bg-[var(--white)]/75 hover:bg-[var(--white)] text-[var(--brown-dark)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
