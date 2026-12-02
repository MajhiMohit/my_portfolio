import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio';
import { EASE_OUT, NodeSection } from './MotionPrimitives';

export default function EducationSection() {
  const { primary } = education;

  return (
    <NodeSection id="education" command="education">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="flex flex-col justify-between gap-4 rounded-card border border-border bg-surface p-6 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-panel border border-border bg-surface-elevated text-matrix">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-mono text-lg font-bold text-heading">
              {primary.degree}
            </h3>
            <p className="mt-1 font-mono text-[13px] tracking-[0.04em] text-cyber">
              {primary.institution} · {primary.stage}
            </p>
            <p className="mt-2 text-base leading-[1.65] text-muted">
              Specialization: <span className="text-text">{primary.specialization}</span>
            </p>
          </div>
        </div>

        <div className="self-start rounded-panel border border-border bg-surface-elevated px-3.5 py-2 font-mono text-[13px] font-bold tracking-[0.04em] text-matrix sm:self-center">
          [CGPA {primary.cgpa}]
        </div>
      </motion.div>
    </NodeSection>
  );
}
