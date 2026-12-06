import { useEffect, useState } from 'react';

/**
 * Detects whether the user prefers reduced motion.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Maps overall hero scroll progress (0..1) into scene index (0..6) and local scene progress (0..1).
 */
export function getSceneMetrics(progress: number, totalScenes = 7) {
  const clamped = Math.max(0, Math.min(0.9999, progress));
  const scaled = clamped * totalScenes;
  const sceneIndex = Math.floor(scaled);
  const localProgress = scaled - sceneIndex;
  return { sceneIndex, localProgress };
}
