import { motion } from 'framer-motion';
import { profileData } from '../data/portfolio';
import { EASE_OUT, NodeSection, fadeUpItem, staggerContainer } from './MotionPrimitives';

export default function AboutSection() {
  return (
    <NodeSection id="about" command="about">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-4 md:grid-cols-12"
      >
        <motion.article
          variants={fadeUpItem}
          whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
          className="min-w-0 rounded-card border border-border bg-surface p-6 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow md:col-span-8"
        >
          <p className="font-mono text-[13px] tracking-[0.04em] text-matrix">$ cat about.txt</p>
          <p className="mt-3 text-base leading-[1.65] text-text">
            {profileData.aboutSummary}
          </p>
        </motion.article>

        <motion.article
          variants={fadeUpItem}
          whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
          className="flex min-w-0 flex-col justify-between rounded-card border border-border bg-surface p-6 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow md:col-span-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.06em] text-caption">
            Academic Standing
          </span>
          <div className="my-3 flex items-baseline gap-1.5 font-mono">
            <span className="text-4xl font-extrabold text-matrix">
              {profileData.cgpa}
            </span>
            <span className="text-base text-muted">{profileData.cgpaScale}</span>
            <span className="ml-2 text-xs tracking-[0.04em] text-cyber">[CGPA]</span>
          </div>
          <div>
            <p className="font-mono text-[13px] font-semibold text-text">
              {profileData.degreeLine}
            </p>
            <p className="mt-0.5 font-mono text-xs tracking-[0.04em] text-muted">
              {profileData.institution}
            </p>
          </div>
        </motion.article>
      </motion.div>
    </NodeSection>
  );
}
