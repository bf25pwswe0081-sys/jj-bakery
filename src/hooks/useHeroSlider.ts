import { useCallback, useEffect, useRef, useState } from 'react';
import { HeroSlide } from '@/data/cakes';

interface UseHeroSliderOptions {
  slides: HeroSlide[];
  intervalMs?: number;
  resumeDelayMs?: number;
}

/**
 * Reusable Home slider hook:
 * - Preloads all slide images so the stand never flashes empty.
 * - Auto-swipes every 4s, pauses on hover/drag, resumes 3s after interaction stops.
 * - Supports pointer drag (mouse & touch) with 15% threshold / flick detection,
 *   plus keyboard arrows.
 */
export function useHeroSlider({
  slides,
  intervalMs = 4000,
  resumeDelayMs = 3000,
}: UseHeroSliderOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartTime = useRef<number>(0);
  const containerWidth = useRef<number>(300);
  const resumeTimer = useRef<number | null>(null);

  // Preload all slide images
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.imageUrl;
    });
  }, [slides]);

  const scheduleResume = useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      setIsPaused(false);
    }, resumeDelayMs);
  }, [resumeDelayMs]);

  const pauseNow = useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    setIsPaused(true);
  }, []);

  const next = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < slides.length && index !== activeIndex) {
        setDirection(index > activeIndex ? 1 : -1);
        setActiveIndex(index);
      }
    },
    [activeIndex, slides.length]
  );

  // Autoplay loop
  useEffect(() => {
    if (isPaused || isDragging || slides.length <= 1) return;
    const timer = window.setInterval(next, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, intervalMs, next, slides.length]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  // Pointer drag handlers (mouse + touch)
  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      pauseNow();
      pointerStartX.current = e.clientX;
      pointerStartTime.current = performance.now();
      containerWidth.current = e.currentTarget.clientWidth || 300;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [pauseNow]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging || pointerStartX.current === null) return;
      setDragX(e.clientX - pointerStartX.current);
    },
    [isDragging]
  );

  const finishDrag = useCallback(() => {
    if (!isDragging) return;
    const elapsed = performance.now() - pointerStartTime.current;
    const velocity = Math.abs(dragX) / Math.max(1, elapsed);
    const threshold = containerWidth.current * 0.15;

    if (dragX < -threshold || (dragX < -24 && velocity > 0.45)) {
      next();
    } else if (dragX > threshold || (dragX > 24 && velocity > 0.45)) {
      prev();
    }

    setDragX(0);
    setIsDragging(false);
    pointerStartX.current = null;
    scheduleResume();
  }, [dragX, isDragging, next, prev, scheduleResume]);

  // Keyboard navigation
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        pauseNow();
        next();
        scheduleResume();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pauseNow();
        prev();
        scheduleResume();
      }
    },
    [next, pauseNow, prev, scheduleResume]
  );

  return {
    activeIndex,
    direction,
    activeSlide: slides[activeIndex] ?? slides[0],
    dragX,
    isDragging,
    pauseNow,
    scheduleResume,
    next,
    prev,
    goTo,
    onPointerDown,
    onPointerMove,
    onPointerUp: finishDrag,
    onPointerCancel: finishDrag,
    onKeyDown,
  };
}
