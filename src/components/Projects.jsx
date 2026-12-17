import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const CATEGORIES = ['All', 'AI & Hackathon', 'Full Stack', 'Interactive Frontend'];

export default function Projects({ onPlaceholderClick }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Full Stack') return project.category.includes('Full Stack');
    return project.category === filter;
  });

  const handleGitHubClick = (e, url, projectName) => {
    e.stopPropagation();
    if (!url) {
      e.preventDefault();
      onPlaceholderClick({
        title: `${projectName} — GitHub Repository`,
        message: `The GitHub repository link for ${projectName} is currently set to an editable placeholder so no external URL is fabricated.`,
        hint: 'Set githubUrl in src/data/portfolioData.js',
      });
    }
  };

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Featured Work"
            title="Selected"
            highlight="Projects & Builds."
            description="Six hands-on applications spanning hackathon AI prototypes, full-stack healthcare & talent platforms, and interactive web experiences."
          />

          {/* Filter Pills */}
          <div className="mb-12 flex flex-wrap gap-2 lg:mb-16">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] text-white shadow-[0_8px_22px_-6px_rgba(255,90,31,0.65)]'
                      : 'border border-white/10 bg-[#180C06]/75 text-[#B8A398] hover:border-orange-500/35 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex"
            >
              <TiltCard
                maxTilt={6}
                onClick={() => setSelectedProject(project)}
                className="glass-panel glass-panel-hover group flex w-full cursor-pointer flex-col justify-between rounded-3xl p-4 sm:p-5"
              >
                <div>
                  {/* Project Thumbnail */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#0D0705]">
                    <img
                      src={project.image}
                      alt={`${project.name} project visual preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0705]/95 via-[#180C06]/25 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-[#FF5A1F]/10 mix-blend-color" />

                    {/* Index & Badge Overlay */}
                    <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-[#0D0705]/85 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[#FF5A1F] backdrop-blur-md">
                        {project.index}
                      </span>
                      <span className="rounded-full border border-[#FF5A1F]/35 bg-[#0D0705]/85 px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-wider text-[#FDBA74] backdrop-blur-md">
                        {project.badge}
                      </span>
                    </div>

                    {/* Quick Expand Hint */}
                    <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full border border-white/15 bg-[#0D0705]/90 px-3 py-1 text-[11px] font-medium text-[#FAF5F2] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <span>Inspect Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    </div>
                  </div>

                  {/* Title & 4-5 Line Description */}
                  <div className="mt-5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FDBA74]">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 line-clamp-5 text-sm leading-relaxed text-[#C6B4AA]">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-[#0D0705]/85 px-2.5 py-1 font-mono-code text-[11px] text-[#D6C7BE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub Action Only */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <a
                    href={project.githubUrl || '#projects'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleGitHubClick(e, project.githubUrl, project.name)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:shadow-[0_6px_20px_-4px_rgba(255,90,31,0.65)]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#FF5A1F]/40 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 rounded-full border border-white/15 bg-[#0D0705]/90 p-2 text-[#D6C7BE] transition-colors hover:border-[#FF5A1F]/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0D0705]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-[#FF5A1F]/10 mix-blend-color" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3 py-1 font-mono-code text-xs text-[#FDBA74]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  {selectedProject.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#180C06] px-3 py-1 font-mono-code text-xs text-[#D6C7BE]">
                  <Layers className="h-3.5 w-3.5 text-[#F97316]" />
                  {selectedProject.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {selectedProject.name}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#E5D8D1]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono-code text-xs uppercase tracking-widest text-[#FF5A1F]">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-[#0D0705] px-3 py-1.5 font-mono-code text-xs text-[#E5D8D1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.githubUrl || '#projects'}
                  target={selectedProject.githubUrl ? '_blank' : undefined}
                  rel={selectedProject.githubUrl ? 'noopener noreferrer' : undefined}
                  onClick={(e) =>
                    handleGitHubClick(e, selectedProject.githubUrl, selectedProject.name)
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] px-4 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-[0_10px_28px_-8px_rgba(255,90,31,0.75)]"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
