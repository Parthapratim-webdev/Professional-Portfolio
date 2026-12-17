import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, PencilLine } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const TYPE_ICON = {
  Education: GraduationCap,
  Certifications: Award,
  Experience: Briefcase,
};

export default function Education() {
  const [activeNode, setActiveNode] = useState(EDUCATION_TIMELINE[0].id);

  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic & Career Path"
          title="Education,"
          highlight="Certifications & Experience."
          description="An interactive timeline grounded in verified academic identity, with clearly labeled editable placeholders ready for institution, certification, and internship details."
        />

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-6 w-0.5 bg-gradient-to-b from-[#FBBF24] via-[#FF5A1F] to-[#EA580C] opacity-45 sm:left-8"
          />

          <div className="space-y-6">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const Icon = TYPE_ICON[item.type] || GraduationCap;
              const isSelected = activeNode === item.id;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-16 sm:pl-20"
                >
                  <button
                    type="button"
                    onClick={() => setActiveNode(item.id)}
                    aria-label={`Select ${item.title}`}
                    className={`absolute top-5 left-1.5 flex h-9 w-9 items-center justify-center rounded-full border transition-all sm:left-3.5 sm:h-10 sm:w-10 ${
                      isSelected
                        ? 'border-[#FF5A1F] bg-gradient-to-br from-[#FF5A1F] to-[#EA580C] text-white shadow-[0_0_24px_rgba(255,90,31,0.6)]'
                        : 'border-white/15 bg-[#180C06] text-[#B8A398] hover:border-[#FF5A1F] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>

                  <div
                    onClick={() => setActiveNode(item.id)}
                    className={`glass-panel cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                      isSelected
                        ? 'border-[#FF5A1F]/50 shadow-[0_18px_50px_-20px_rgba(255,90,31,0.35)]'
                        : 'border-white/10 hover:border-orange-500/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/12 px-3 py-1 font-mono-code text-[11px] text-[#FDBA74]">
                        <Calendar className="h-3 w-3 text-[#FF5A1F]" />
                        {item.period}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D0705] px-3 py-1 font-mono-code text-[11px] text-[#D6C7BE]">
                        <PencilLine className="h-3 w-3 text-[#FF5A1F]" />
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <div className="mt-2 space-y-1">
                      <p className="text-sm font-semibold text-[#FDBA74]">{item.degree}</p>
                      <p className="font-mono-code text-xs text-[#B8A398]">{item.institution}</p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#D6C7BE] sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-[#0D0705]/85 px-3 py-1 font-mono-code text-[11px] text-[#E5D8D1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
