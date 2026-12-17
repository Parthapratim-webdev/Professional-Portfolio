import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, FileEdit, Info, X } from 'lucide-react';

export default function PlaceholderModal({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="placeholder-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 w-full max-w-md rounded-2xl border border-[#FF5A1F]/40 p-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 rounded-lg border border-white/10 p-1.5 text-[#B8A398] transition-colors hover:border-[#FF5A1F]/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF5A1F]">
              <Info className="h-5 w-5" />
            </div>

            <h3
              id="placeholder-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              {notice.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D6C7BE]">
              {notice.message}
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#0D0705]/90 p-3.5">
              <div className="flex items-center gap-2 text-xs font-mono-code text-[#FDBA74]">
                <FileEdit className="h-3.5 w-3.5" />
                <span>Editable Placeholder Configuration</span>
              </div>
              <p className="mt-1.5 flex items-center gap-2 font-mono-code text-xs text-[#A8958A]">
                <Code2 className="h-3.5 w-3.5 shrink-0 text-[#FF5A1F]" />
                <span>{notice.hint || 'Update URL in src/data/portfolioData.js'}</span>
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] px-6 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_24px_-4px_rgba(255,90,31,0.7)]"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
