import React, { useEffect, useRef } from 'react';
import { useSceneStore } from '@/store/scene';
import { useReducedMotion } from '@/hooks/useScrollScene';

/**
 * Minimal small-dot cursor matching the quiet editorial art direction.
 */
export const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const variant = useSceneStore((s) => s.cursorVariant);
  const headerDark = useSceneStore((s) => s.headerDark);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = cursorRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const sizeClass =
    variant === 'button' || variant === 'cake' ? 'w-3 h-3 opacity-80' : 'w-2 h-2 opacity-60';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none hidden md:block rounded-full transition-[width,height,opacity,background-color] duration-200 ${sizeClass} ${
        headerDark ? 'bg-[var(--color-soft-white)]' : 'bg-[var(--ink)]'
      }`}
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    />
  );
};
