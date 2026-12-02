import { motion } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1];

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: EASE_OUT,
    },
  },
};

export function NodeSection({ id, command, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`relative py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mb-8 border-b border-border pb-4"
        >
          <h2 className="heading-glow break-words font-mono text-[28px] font-bold leading-tight tracking-tight text-[#f2fff7] sm:text-3xl">
            <span className="text-[#00ff9c]">&gt; </span>
            {command}
            <span className="cursor-block" aria-hidden="true" />
          </h2>
          {subtitle && (
            <p className="mt-2.5 max-w-2xl text-base leading-[1.65] text-[#b4c7bb]">
              {subtitle}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}
