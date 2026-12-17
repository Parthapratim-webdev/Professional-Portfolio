import { motion } from 'framer-motion';

/**
 * Warm espresso-and-orange editorial section header.
 */
export default function SectionHeader({ eyebrow, title, highlight, description, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-3.5 py-1.5 text-xs font-mono-code uppercase tracking-[0.18em] text-[#FDBA74] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F] shadow-[0_0_8px_#FF5A1F]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#C6B4AA] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
