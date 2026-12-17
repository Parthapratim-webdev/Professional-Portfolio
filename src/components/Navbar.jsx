import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

/**
 * Floating pill navigation inspired by the warm espresso reference layout:
 * left lowercase wordmark, centered glass pill nav with orange active state, right action pill.
 */
export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between gap-4 rounded-full px-3 py-2 transition-all duration-300 ${
              scrolled
                ? 'glass-panel border-orange-500/20 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.85)]'
                : 'border border-transparent bg-transparent'
            }`}
          >
            {/* Left Minimal Brand Mark (matching "noah." style) */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="group flex items-center gap-2.5 pl-2 focus:outline-none"
            >
              <span className="font-display text-xl font-bold italic uppercase tracking-tight text-white">
                PARTHA<span className="text-[#FF5A1F]">.</span>
              </span>
            </a>

            {/* Centered Rounded Pill Nav */}
            <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#180C06]/75 px-2.5 py-1.5 backdrop-blur-md lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                        isActive
                          ? 'text-[#FF5A1F]'
                          : 'text-[#C6B4AA] hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[#FF5A1F]/25 bg-[#FF5A1F]/10"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Mobile Trigger & Desktop Balance Spacer */}
            <div className="flex items-center gap-2.5">
              <div className="hidden w-16 lg:block" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#180C06]/85 text-[#FAF5F2] transition-colors hover:border-[#FF5A1F]/60 hover:text-[#FF5A1F] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-72 flex-col justify-between border-l border-orange-500/15 bg-[#0D0705]/95 p-6 backdrop-blur-xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-display text-lg font-bold italic uppercase text-white">
                    PARTHA<span className="text-[#FF5A1F]">.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-full border border-white/10 p-2 text-[#C6B4AA] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="space-y-2">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id);
                          }}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                            isActive
                              ? 'border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FDBA74]'
                              : 'text-[#B8A398] hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono-code text-[11px] text-[#FF5A1F]/80">
                            0{idx + 1}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-orange-500/20 bg-[#180C06]/85 p-4">
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#FF5A1F]">
                  Status
                </p>
                <p className="mt-1 text-xs text-[#E5D8D1]">
                  {PERSONAL_INFO.availabilityBadge}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
