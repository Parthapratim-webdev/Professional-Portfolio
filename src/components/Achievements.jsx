import { motion } from 'framer-motion';
import { Award, Flame, Medal, Target, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const STREAK_DOTS = Array.from({ length: 28 }, (_, idx) => idx);

export default function Achievements() {
  const featured = ACHIEVEMENTS.find((a) => a.featured);
  const secondary = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section id="achievements" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competitive Excellence"
          title="Milestones Forged in"
          highlight="Algorithmic Discipline."
          description="Recognitions that reflect analytical speed, consistency, and competitive engineering under time pressure."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Spotlight Card: 1st Position in LeetCode Biweekly Contest 180 */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <TiltCard
                maxTilt={6}
                glowColor="rgba(255, 90, 31, 0.24)"
                className="glass-panel flex h-full flex-col justify-between rounded-3xl border border-[#FF5A1F]/45 bg-gradient-to-br from-[#231008]/95 via-[#180B06]/90 to-[#2B1207]/90 p-7 shadow-[0_24px_70px_-20px_rgba(255,90,31,0.32)] sm:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/45 bg-[#FF5A1F]/15 px-3.5 py-1.5 font-mono-code text-xs font-semibold uppercase tracking-widest text-[#FDBA74]">
                      <Trophy className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      {featured.rankLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono-code text-xs text-amber-300">
                      <Medal className="h-3.5 w-3.5" />
                      {featured.badge}
                    </span>
                  </div>

                  <div className="mt-8 flex items-baseline gap-4">
                    <span className="font-display text-6xl font-bold tracking-tighter text-gradient-brand sm:text-7xl">
                      {featured.metric}
                    </span>
                    <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#B8A398]">
                      Global Rank Spotlight
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#D6C7BE]">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D0705]/80 px-5 py-3.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono-code text-[#E5D8D1]">
                    <Award className="h-4 w-4 text-[#FF5A1F]" />
                    <span>{featured.subtitle}</span>
                  </div>
                  <span className="font-mono-code text-xs font-semibold text-[#FDBA74]">
                    BW-180
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          )}

          {/* Flanking Achievement Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((item, idx) => {
              const isProblems = item.id === 'problems-solved';
              const Icon = isProblems ? Target : Flame;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
                  className="flex-1"
                >
                  <TiltCard
                    maxTilt={6}
                    glowColor="rgba(251, 146, 60, 0.22)"
                    className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3 py-1 font-mono-code text-[11px] uppercase tracking-widest text-[#FDBA74]">
                          <Icon className="h-3.5 w-3.5 text-[#FF5A1F]" />
                          {item.rankLabel}
                        </div>

                        <span className="font-display text-3xl font-bold text-white">
                          {item.metric}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C6B4AA]">
                        {item.description}
                      </p>
                    </div>

                    {item.id === '100-days' ? (
                      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0D0705]/75 px-4 py-2.5">
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {STREAK_DOTS.map((dot) => (
                            <span
                              key={dot}
                              className={`h-2 w-1 rounded-full ${
                                dot % 3 === 0
                                  ? 'bg-[#FBBF24]'
                                  : dot % 2 === 0
                                    ? 'bg-[#FF5A1F]'
                                    : 'bg-[#EA580C]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-mono-code text-[11px] text-[#FDBA74]">
                          100-Day Streak
                        </span>
                      </div>
                    ) : (
                      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0D0705]/75 px-4 py-2.5">
                        <span className="font-mono-code text-xs text-[#B8A398]">
                          {item.subtitle}
                        </span>
                        <span className="font-mono-code text-[11px] text-[#FF5A1F]">
                          DSA &amp; Algorithms
                        </span>
                      </div>
                    )}
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
