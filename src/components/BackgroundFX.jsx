import { motion } from 'framer-motion';

/**
 * Rich warm espresso-to-burnt-amber ambient background inspired by the reference design.
 */
export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0D0705]">
      {/* Subtle architectural grid */}
      <div className="cyber-grid-bg absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_60%_30%,black_25%,transparent_80%)]" />

      {/* Center-right warm burnt amber/espresso studio glow */}
      <motion.div
        animate={{
          x: [0, 30, -15, 0],
          y: [0, -20, 15, 0],
          scale: [1, 1.07, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 right-[-10%] h-[680px] w-[760px] rounded-full bg-[#7C2D12]/35 blur-[150px]"
      />

      {/* Mid-left warm bronze/copper glow */}
      <motion.div
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 25, -15, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-40 h-[560px] w-[580px] rounded-full bg-[#9A3412]/25 blur-[150px]"
      />

      {/* Bottom vibrant flame-orange ambient pool */}
      <motion.div
        animate={{
          x: [0, 30, -25, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-48 left-1/3 h-[500px] w-[560px] rounded-full bg-[#FF5A1F]/14 blur-[155px]"
      />

      {/* Deep vignette edge framing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,#080403_100%)] opacity-85" />
    </div>
  );
}
