import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function ScrollPipeline({ activeSection, sections }) {
  const reducedMotion = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <aside
      aria-label="Section pipeline progress"
      className="pointer-events-none fixed left-4 top-28 bottom-16 z-20 hidden w-4 flex-col items-center xl:flex"
    >
      <div className="relative h-full w-px bg-border">
        <motion.div
          className="absolute left-0 top-0 w-px origin-top bg-gradient-to-b from-matrix to-cyber shadow-[0_0_8px_rgba(0,255,156,0.55)]"
          style={{
            height: '100%',
            scaleY: reducedMotion ? scrollYProgress : scaleY,
          }}
        />
      </div>

      <div className="pointer-events-auto absolute inset-y-0 flex flex-col justify-between py-2">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`/#${section.id}`}
              aria-label={`Jump to ${section.label}`}
              title={section.label}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block h-2 w-2 rounded-full border transition-all duration-200 ${
                  isActive
                    ? 'scale-125 border-matrix bg-matrix shadow-[0_0_10px_rgba(0,255,156,0.8)]'
                    : 'border-border bg-bg group-hover:border-matrix'
                }`}
              />
              <span className="pointer-events-none absolute left-5 whitespace-nowrap rounded border border-border bg-surface px-2.5 py-0.5 font-mono text-xs tracking-[0.04em] text-text opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                &gt; {section.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
