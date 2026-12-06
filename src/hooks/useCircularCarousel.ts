import { useCallback, useEffect, useRef, useState } from 'react';
import { HeroSlide } from '@/data/cakes';

/**
 * Reusable circular 3-product carousel hook for Page 2 (New):
 * - No autoplay.
 * - Disables arrow controls for 700ms during transitions to prevent double-clicks.
 * - Supports pointer drag/swipe and keyboard Left/Right arrows.
 */
export function useCircularCarousel(slides: HeroSlide[], transitionMs = 700) {
  const [centerIndex, setCenterIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const lockTimer = useRef<number | null>(null);

  const total = slides.length;
  const prevIndex = (centerIndex - 1 + total) % total;
  const nextIndex = (centerIndex + 1) % total;

  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image();
      img.src = s.imageUrl;
    });
    return () => {
      if (lockTimer.current) window.clearTimeout(lockTimer.current);
    };
  }, [slides]);

  const lockTransition = useCallback(() => {
    setIsTransitioning(true);
    if (lockTimer.current) window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, transitionMs);
  }, [transitionMs]);

  const goNext = useCallback(() => {
    if (isTransitioning) return;
    lockTransition();
    setCenterIndex((prev) => (prev + 1) % total);
  }, [isTransitioning, lockTransition, total]);

  const goPrev = useCallback(() => {
    if (isTransitioning) return;
    lockTransition();
    setCenterIndex((prev) => (prev - 1 + total) % total);
  }, [isTransitioning, lockTransition, total]);

  const goToIndex = useCallback(
    (idx: number) => {
      if (isTransitioning || idx === centerIndex) return;
      lockTransition();
      setCenterIndex(idx);
    },
    [centerIndex, isTransitioning, lockTransition]
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    },
    [goNext, goPrev]
  );

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
  }, []);

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (touchStartX.current === null) return;
      const diff = touchStartX.current - e.clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    },
    [goNext, goPrev]
  );

  return {
    centerIndex,
    prevIndex,
    nextIndex,
    isTransitioning,
    centerSlide: slides[centerIndex],
    prevSlide: slides[prevIndex],
    nextSlide: slides[nextIndex],
    goNext,
    goPrev,
    goToIndex,
    onKeyDown,
    onPointerDown,
    onPointerUp,
  };
}
