import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { EASE_OUT, NodeSection, fadeUpItem, staggerContainer } from './MotionPrimitives';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Terminal,
  BrainCircuit,
  Shield,
};

export default function SkillsSection() {
  return (
    <NodeSection id="skills" command="skills">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {skillCategories.map((category) => {
          const IconComponent = ICON_MAP[category.icon] || Code2;
          return (
            <motion.div
              key={category.id}
              variants={fadeUpItem}
              whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
              className="min-w-0 rounded-card border border-border bg-surface p-5 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow"
            >
              <div className="mb-3.5 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-panel border border-border bg-surface-elevated text-matrix">
                  <IconComponent className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-mono text-base font-semibold text-heading">
                  {category.title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs tracking-[0.04em] text-text"
                  >
                    [{item}]
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </NodeSection>
  );
}
