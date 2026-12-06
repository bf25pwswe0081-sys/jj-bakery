import { useEffect, useState } from 'react';

interface ParallaxValues {
  x: number; // -1 to 1
  y: number; // -1 to 1
}

/**
 * Tracks normalized pointer position (-1 to 1) for subtle 3D parallax and cursor tilt.
 * Automatically disables on touch-only or reduced-motion environments.
 */
export function useMouseParallax(enabled = true): ParallaxValues {
  const [pos, setPos] = useState<ParallaxValues>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setPos({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [enabled]);

  return pos;
}
