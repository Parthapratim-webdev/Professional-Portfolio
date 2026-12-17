import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Quote,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

function LeetCodeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

/**
 * Glossy 3D-inspired flame-orange lightning bolt accent matching the reference visual.
 */
function FlameBolt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="boltOuter" x1="15" y1="10" x2="105" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="40%" stopColor="#FF5A1F" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id="boltInner" x1="35" y1="25" x2="85" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7ED" />
          <stop offset="50%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <path
        d="M74 8L18 96H56L42 172L104 78H64L74 8Z"
        fill="url(#boltOuter)"
        stroke="#FED7AA"
        strokeOpacity="0.65"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M68 28L30 89H62L52 146L91 84H58L68 28Z"
        fill="url(#boltInner)"
        fillOpacity="0.55"
      />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
  email: Mail,
};

const ORBITING_TILES = [
  {
    code: 'React',
    sub: 'UI',
    bg: 'from-[#FF5A1F] to-[#EA580C]',
    text: 'text-white',
    pos: 'top-8 left-2 sm:left-0 -rotate-12',
    delay: 0,
  },
  {
    code: 'JS',
    sub: 'ES6+',
    bg: 'from-[#FBBF24] to-[#D97706]',
    text: 'text-[#1A0C06]',
    pos: 'bottom-16 -left-2 sm:-left-4 -rotate-6',
    delay: 0.7,
  },
  {
    code: 'C++',
    sub: 'DSA',
    bg: 'from-[#FB923C] to-[#C2410C]',
    text: 'text-white',
    pos: 'top-20 -right-2 sm:right-0 rotate-12',
    delay: 1.1,
  },
  {
    code: 'Node',
    sub: 'API',
    bg: 'from-[#2A140A] to-[#140905]',
    text: 'text-[#FDBA74] border border-[#FF5A1F]/50',
    pos: 'bottom-6 right-4 sm:right-6 rotate-6',
    delay: 1.6,
  },
];

export default function Hero({ onPlaceholderClick }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSocialClick = (e, item) => {
    if (!item.url) {
      e.preventDefault();
      onPlaceholderClick({
        title: `${item.label} Profile Link`,
        message: `This ${item.label} icon is ready to connect directly to your profile once configured.`,
        hint: item.placeholderHint,
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Decorative 3D Flame Lightning Accents (matching reference edges) */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [-8, -4, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-24 -right-6 z-10 hidden w-28 opacity-85 drop-shadow-[0_0_32px_rgba(255,90,31,0.55)] md:block lg:w-36"
      >
        <FlameBolt />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [16, 20, 16] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-12 -left-10 z-10 hidden w-24 opacity-70 drop-shadow-[0_0_28px_rgba(255,90,31,0.45)] md:block lg:w-32"
      >
        <FlameBolt />
      </motion.div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          {/* Warm Greeting Line (matching "Hey, I am Noah" in reference) */}
          <p className="font-display text-lg font-medium text-[#E5D8D1] sm:text-xl">
            Hey, I am{' '}
            <span className="font-semibold italic uppercase tracking-wide text-[#FF5A1F]">
              {PERSONAL_INFO.name}
            </span>
          </p>
          <p className="mt-1.5 inline-flex items-center gap-2 font-mono-code text-xs font-medium tracking-wide text-[#FDBA74]/90 sm:text-sm">
            <GraduationCap className="h-4 w-4 text-[#FF5A1F]" />
            <span>{PERSONAL_INFO.college}</span>
          </p>

          {/* Large Hero Headline */}
          <h1 className="mt-2 font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl xl:text-[56px]">
            BUILDING IDEAS{' '}
            <span className="block text-gradient-brand">INTO REALITY.</span>
          </h1>

          {/* Professional Title & Live Focus */}
          <p className="mt-4 text-sm font-medium text-[#FDBA74]/90 sm:text-base">
            {PERSONAL_INFO.title}
          </p>

          {/* Short Intro */}
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C6B4AA] sm:text-base">
            {PERSONAL_INFO.intro}
          </p>

          {/* CTA Pill + Circular Icon Buttons (matching reference row) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(255,90,31,0.75)] transition-all"
            >
              <span className="animate-shimmer pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            {/* Circular Social Icon Pills */}
            <div className="flex items-center gap-2 pl-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICON_MAP[item.id] || Code2;
                return (
                  <a
                    key={item.id}
                    href={item.url || '#contact'}
                    target={item.url ? '_blank' : undefined}
                    rel={item.url ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleSocialClick(e, item)}
                    aria-label={item.label}
                    title={item.url ? item.label : `${item.label} (Editable Placeholder)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1A0D07]/85 text-[#E5D8D1] transition-all hover:-translate-y-0.5 hover:border-[#FF5A1F]/65 hover:text-[#FF5A1F] hover:shadow-[0_8px_20px_-6px_rgba(255,90,31,0.5)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Horizontal Divider + Frosted Warm-Glass Highlight Quote Card (matching reference) */}
          <div className="mt-8 border-t border-white/10 pt-7">
            <div className="glass-panel max-w-md rounded-2xl p-5">
              <Quote className="h-6 w-6 text-[#FF5A1F]/80" />
              <p className="mt-2 text-xs leading-relaxed text-[#E5D8D1] sm:text-sm">
                Secured <span className="font-semibold text-[#FDBA74]">1st position</span> in
                LeetCode Biweekly Contest 180, solved{' '}
                <span className="font-semibold text-[#FDBA74]">400+ problems</span>, and built
                full-stack &amp; SIH AI solutions.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={PERSONAL_INFO.heroPortrait}
                  alt={PERSONAL_INFO.name}
                  className="h-9 w-9 rounded-full border border-[#FF5A1F]/50 object-cover object-top"
                />
                <div>
                  <p className="font-display text-xs font-bold italic uppercase tracking-wide text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono-code text-[10px] text-[#C6B4AA]">
                    {PERSONAL_INFO.roles[roleIndex]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Concentric Orbital Rings + Portrait + Orbiting 3D Tech Tiles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-lg items-center justify-center lg:col-span-6"
        >
          {/* Concentric Orbital Rings (matching reference center-right circles) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[340px] w-[340px] rounded-full border border-[#FDBA74]/12 sm:h-[440px] sm:w-[440px]" />
            <div className="absolute h-[260px] w-[260px] rounded-full border border-[#FF5A1F]/18 sm:h-[340px] sm:w-[340px]" />
            <div className="absolute h-[220px] w-[220px] rounded-full bg-[#FF5A1F]/18 blur-[80px] sm:h-[290px] sm:w-[290px]" />
          </div>

          {/* Portrait Spotlight Frame */}
          <div className="relative z-10 w-full max-w-[360px] sm:max-w-[400px]">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[36px] border border-[#FF5A1F]/35 bg-[#160A05] p-2 shadow-[0_30px_80px_-20px_rgba(255,90,31,0.4)]">
              <div className="relative h-full w-full overflow-hidden rounded-[28px]">
                <img
                  src={PERSONAL_INFO.heroPortrait}
                  alt="Partha Pratim Mallick — Full Stack Developer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                {/* Warm espresso radial blend so portrait merges seamlessly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,transparent_45%,rgba(13,7,5,0.75)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0705] via-[#0D0705]/65 to-transparent"
                />

                {/* Bottom Subtle Nameplate */}
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-2xl border border-white/10 bg-[#140905]/85 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-xs font-bold italic uppercase tracking-wide text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono-code text-[10px] text-[#FDBA74]">
                      SDE • Full Stack Developer
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF5A1F]/20 px-2.5 py-1 font-mono-code text-[10px] font-semibold text-[#FF5A1F]">
                    #1 LC BW-180
                  </span>
                </div>
              </div>
            </div>

            {/* Tilted 3D-style Orbiting Tech Badges */}
            {ORBITING_TILES.map((tile) => (
              <motion.div
                key={tile.code}
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4.5,
                  delay: tile.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`pointer-events-none absolute z-20 flex h-13 w-13 flex-col items-center justify-center rounded-2xl bg-gradient-to-br shadow-[0_14px_30px_-8px_rgba(0,0,0,0.75)] sm:h-14 sm:w-14 ${tile.bg} ${tile.text} ${tile.pos}`}
              >
                <span className="font-display text-xs font-bold leading-none sm:text-sm">
                  {tile.code}
                </span>
                <span className="mt-0.5 font-mono-code text-[9px] uppercase opacity-80">
                  {tile.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
