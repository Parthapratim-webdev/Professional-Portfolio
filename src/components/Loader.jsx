import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Kinetic warm-espresso monogram preloader with skip option.
 */
export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      key="portfolio-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0705] px-6"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-6 rounded-full border border-dashed border-[#FF5A1F]/40"
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#FF5A1F]/40 bg-[#180C06]/95 shadow-[0_0_50px_-10px_rgba(255,90,31,0.55)]"
        >
          <span className="font-display text-xl font-bold italic uppercase tracking-wider text-gradient-brand">
            PARTHA.
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="mt-10 flex w-64 flex-col items-center gap-3"
      >
        <div className="flex w-full items-center justify-between text-xs font-mono-code tracking-widest text-[#B8A398]">
          <span>LOADING PORTFOLIO</span>
          <span className="text-[#FF5A1F]">{progress}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[#2A150B]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#FBBF24] via-[#FF5A1F] to-[#EA580C]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="mt-2 text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#8F7A70] transition-colors hover:text-[#FF5A1F]"
        >
          Skip Intro
        </button>
      </motion.div>
    </motion.div>
  );
}
