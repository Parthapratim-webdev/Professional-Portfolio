import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  languages: Braces,
  frontend: Globe,
  backend: Server,
  database: Database,
  other: Wrench,
};

export default function Skills() {
  const [activeBranch, setActiveBranch] = useState(null);

  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What I Build With"
          title="Full-Stack Fluency &"
          highlight="Problem-Solving Stack."
          description="A branching technical flowchart connecting core programming languages, frontend craft, backend services, databases, and engineering fundamentals."
        />

        {/* DESKTOP HORIZONTAL FLOWCHART (lg+) */}
        <div className="hidden lg:block">
          {/* Top Node Icons Row */}
          <div className="grid grid-cols-5 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              const isActive = activeBranch === category.id;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: -12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onMouseEnter={() => setActiveBranch(category.id)}
                  onMouseLeave={() => setActiveBranch(null)}
                  className="flex flex-col items-start pl-3"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white shadow-[0_0_24px_rgba(255,90,31,0.7)]'
                        : 'border-[#FDBA74]/35 bg-[#1B0E08] text-[#FDBA74]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Continuous Horizontal Flowchart Trunk Line */}
          <div className="relative mt-3 h-[2px] w-full bg-gradient-to-r from-[#FF5A1F]/40 via-[#FAF5F2]/85 to-[#FF5A1F]/40">
            <div className="grid h-full grid-cols-5 gap-6">
              {SKILL_CATEGORIES.map((category) => {
                const isActive = activeBranch === category.id;
                return (
                  <div key={category.id} className="relative pl-7">
                    {/* Node Junction Dot on Trunk */}
                    <span
                      className={`absolute -top-[4px] left-[27px] h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'scale-125 bg-[#FF5A1F] shadow-[0_0_14px_#FF5A1F]'
                          : 'bg-[#FDBA74]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vertical Drop Connectors + Branch Columns */}
          <div className="grid grid-cols-5 gap-6">
            {SKILL_CATEGORIES.map((category, catIdx) => {
              const isActive = activeBranch === category.id;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                  onMouseEnter={() => setActiveBranch(category.id)}
                  onMouseLeave={() => setActiveBranch(null)}
                  className="flex flex-col"
                >
                  {/* Vertical Branch Drop Line */}
                  <div className="pl-[31px]">
                    <div
                      className={`h-14 w-[2px] transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-b from-[#FF5A1F] to-[#FF5A1F]/25 shadow-[0_0_12px_rgba(255,90,31,0.65)]'
                          : 'bg-gradient-to-b from-[#FAF5F2]/80 to-[#FDBA74]/20'
                      }`}
                    />
                  </div>

                  {/* Branch Header & Skill Nodes */}
                  <div className="mt-2 border-l border-white/10 pl-4">
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#FF5A1F]">
                      0{catIdx + 1} / Branch
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8A398]">
                      {category.subtitle}
                    </p>

                    {/* Branch Skill Items */}
                    <div className="mt-4 space-y-2.5">
                      {category.items.map((skill) => (
                        <div
                          key={skill.name}
                          className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-200 ${
                            isActive
                              ? 'border-[#FF5A1F]/45 bg-[#1E0F08]/90'
                              : 'border-white/10 bg-[#140A06]/70 hover:border-[#FF5A1F]/40'
                          }`}
                        >
                          <span className="flex h-7 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-[#0D0705] font-mono-code text-[10px] font-bold text-[#FDBA74]">
                            {skill.symbol}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-display text-xs font-semibold text-white">
                              {skill.name}
                            </p>
                            <p className="truncate font-mono-code text-[10px] text-[#A8958A]">
                              {skill.tag}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* MOBILE / TABLET VERTICAL FLOWCHART (< lg) */}
        <div className="relative space-y-8 border-l-2 border-[#FDBA74]/35 pl-6 lg:hidden">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: catIdx * 0.06 }}
                className="relative"
              >
                {/* Horizontal connector stub + node icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[26px] h-[2px] w-5 bg-[#FDBA74]/60"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[15px] -left-[31px] h-3 w-3 rounded-full border-2 border-[#0D0705] bg-[#FF5A1F]"
                />

                <div className="glass-panel rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF5A1F]/40 bg-[#1B0E08] text-[#FDBA74]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#FF5A1F]">
                        0{catIdx + 1} / Branch
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-[#B8A398]">{category.subtitle}</p>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0D0705]/80 px-3.5 py-2.5"
                      >
                        <span className="flex h-8 w-10 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-[#1B0E08] font-mono-code text-[11px] font-bold text-[#FDBA74]">
                          {skill.symbol}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-white">
                            {skill.name}
                          </p>
                          <p className="font-mono-code text-[10px] text-[#A8958A]">
                            {skill.tag}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* End-to-End Architecture Visualization Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-panel mt-12 rounded-2xl p-5 sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#FF5A1F]">
                System Architecture Flow
              </p>
              <p className="mt-1 text-sm text-[#D6C7BE]">
                How my stack connects from interactive pixels down to persistent data &amp; DSA.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs">
              {['React.js UI', 'REST APIs', 'Node + Express', 'MongoDB / SQL', 'C++ / DSA'].map(
                (step, idx, arr) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/12 px-3.5 py-1.5 text-[#FAF5F2]">
                      {step}
                    </span>
                    {idx < arr.length - 1 && (
                      <span className="text-[#FF5A1F]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
