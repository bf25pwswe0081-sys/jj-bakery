import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSceneStore } from '@/store/scene';

/**
 * Editorial loader screen displaying the DOT. wordmark and an animated progress bar.
 */
export const Loader: React.FC = () => {
  const { isLoaded, loadProgress, setLoaded, setLoadProgress } = useSceneStore();

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 24 + 12;
      if (progress >= 100) {
        setLoadProgress(100);
        clearInterval(interval);
        setTimeout(() => setLoaded(true), 320);
      } else {
        setLoadProgress(Math.round(progress));
      }
    }, 95);

    return () => clearInterval(interval);
  }, [setLoaded, setLoadProgress]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="dot-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--ivory)] text-[var(--ink)]"
          role="status"
          aria-label="Loading JJ Patisserie"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="text-4xl md:text-5xl font-bold tracking-[-0.04em] font-sans">
              JJ
            </div>
            <div className="w-48 h-[1px] bg-[rgba(20,17,16,0.16)] overflow-hidden">
              <div
                className="h-full bg-[var(--color-ink)] transition-all duration-200 ease-out"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-espresso)]/75">
              Tempering &amp; Preparing · {loadProgress}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
