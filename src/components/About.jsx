import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Binary, Compass, Layers, Rocket, Sparkles } from 'lucide-react';
import { ABOUT_STORY_NODES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const NODE_ICONS = {
  foundation: Compass,
  fullstack: Layers,
  solver: Binary,
  innovation: Rocket,
};

export default function About() {
  const [activeId, setActiveId] = useState(ABOUT_STORY_NODES[0].id);
  const activeNode =
    ABOUT_STORY_NODES.find((node) => node.id === activeId) || ABOUT_STORY_NODES[0];
  const ActiveIcon = NODE_ICONS[activeNode.id] || Sparkles;

  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering with Curiosity,"
          highlight="Precision & Purpose."
          description="Select each chapter below to explore how my Computer Science foundation, full-stack craftsmanship, and algorithmic problem solving come together."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Story Timeline Selector */}
          <div className="relative space-y-3.5 lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-6 hidden w-px bg-gradient-to-b from-[#FF5A1F]/60 via-[#F97316]/35 to-[#FBBF24]/50 sm:block"
            />

            {ABOUT_STORY_NODES.map((node) => {
              const Icon = NODE_ICONS[node.id] || Sparkles;
              const isSelected = node.id === activeId;

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  whileHover={{ x: 4 }}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'glass-panel border-[#FF5A1F]/55 shadow-[0_14px_40px_-16px_rgba(255,90,31,0.45)]'
                      : 'border-white/10 bg-[#180C06]/50 hover:border-orange-500/30 hover:bg-[#1E0F08]/80'
                  }`}
                >
                  <div
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-[#FF5A1F]/60 bg-gradient-to-br from-[#FF5A1F]/30 to-[#EA580C]/20 text-[#FDBA74]'
                        : 'border-white/10 bg-[#0D0705] text-[#A8958A] group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="font-mono-code text-[11px] tracking-widest text-[#FF5A1F]">
                      {node.tag}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                      {node.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#B8A398]">{node.subtitle}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Detail Panel */}
          <div className="lg:col-span-7">
            <TiltCard
              maxTilt={5}
              className="glass-panel rounded-3xl border border-orange-500/20 p-6 sm:p-9"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#FF5A1F]/25 to-[#EA580C]/20 text-[#FDBA74]">
                        <ActiveIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
                          {activeNode.tag}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                          {activeNode.title}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-[#F97316]/35 bg-[#FF5A1F]/15 px-3.5 py-1 font-mono-code text-xs text-[#FDBA74]">
                      {activeNode.subtitle}
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-[#E5D8D1] sm:text-lg">
                    {activeNode.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activeNode.highlights.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-[#0D0705]/75 px-4 py-3"
                      >
                        <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#A8958A]">
                          Focus
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#FAF5F2]">{item}</p>
                      </div>
                    ))}
                  </div>

                  {/* Core Ethos */}
                  <div className="mt-8 rounded-2xl border border-[#FF5A1F]/25 bg-gradient-to-r from-[#FF5A1F]/12 via-[#0D0705]/65 to-[#F59E0B]/10 p-5">
                    <p className="font-mono-code text-xs uppercase tracking-widest text-[#FDBA74]">
                      Core Engineering Ethos
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6C7BE]">
                      I care deeply about turning complex ideas into intuitive products—balancing
                      clean UI craft, reliable backend engineering, and algorithmic efficiency.
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
