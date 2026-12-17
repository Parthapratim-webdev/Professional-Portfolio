import { motion } from 'framer-motion';
import { Code2, HeartHandshake } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

/**
 * Warm espresso-and-orange animated footer.
 */
export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/10 bg-[#090403] pt-14 pb-10">
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-40%', '140%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF5A1F]/40 bg-[#1A0D07]">
                <span className="font-display text-sm font-bold text-gradient-brand">
                  {PERSONAL_INFO.monogram}
                </span>
              </div>
              <div>
                <p className="font-display text-lg font-bold italic uppercase tracking-wide text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#B8A398]">
                  Building Ideas Into Reality
                </p>
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="text-xs font-medium text-[#B8A398] transition-colors hover:text-[#FF5A1F]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8F7A70] sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <Code2 className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>
              Designed &amp; engineered for{' '}
              <span className="italic uppercase">{PERSONAL_INFO.name}</span> • React, Tailwind CSS
              &amp; Framer Motion
            </span>
          </p>
          <p className="flex items-center gap-1.5 font-mono-code text-[11px] text-[#C6B4AA]">
            <HeartHandshake className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>{PERSONAL_INFO.availabilityBadge}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
