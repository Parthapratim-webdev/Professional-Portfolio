import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only sleek geometric arrow cursor with subtle trailing warm spark
 * and pixel-accurate pointer tip (zero distracting large circle rings).
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState('default'); // 'default' | 'pointer' | 'text'

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const trailX = useSpring(mouseX, { damping: 30, stiffness: 320, mass: 0.4 });
  const trailY = useSpring(mouseY, { damping: 30, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      return undefined;
    }

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      if (target.closest('input, textarea, select')) {
        setVariant('text');
      } else if (target.closest('a, button, [role="button"], [data-cursor="card"]')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isPointer = variant === 'pointer';
  const isText = variant === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.18s ease' }}
    >
      {/* Soft trailing ambient glow spark */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 0.7 : isPointer ? 1.35 : 1,
          opacity: isText ? 0 : isPointer ? 0.55 : 0.3,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 h-6 w-6 rounded-full bg-[#FF5A1F] blur-[10px]"
      />

      {/* Precision pointer tip or slender text I-beam */}
      {isText ? (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="fixed top-0 left-0 h-5 w-[2px] rounded-full bg-[#FF5A1F] shadow-[0_0_10px_#FF5A1F]"
        />
      ) : (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
          }}
          animate={{
            scale: pressed ? 0.85 : isPointer ? 1.12 : 1,
            rotate: isPointer ? -6 : 0,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
          className="fixed top-0 left-0 origin-top-left drop-shadow-[0_4px_12px_rgba(255,90,31,0.45)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 2.5L19.5 10.5L12.2 12.8L9.5 20L3.5 2.5Z"
              fill={isPointer ? '#FF5A1F' : '#FAF5F2'}
              stroke={isPointer ? '#FFF7ED' : '#FF5A1F'}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
