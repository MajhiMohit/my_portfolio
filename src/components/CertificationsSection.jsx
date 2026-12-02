import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldAlert, Terminal } from 'lucide-react';
import { certifications, experience, learningInterests } from '../data/portfolio';
import { EASE_OUT, NodeSection, fadeUpItem, staggerContainer } from './MotionPrimitives';

export default function CertificationsSection() {
  return (
    <NodeSection id="certifications" command="certs_training">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-4 md:grid-cols-3"
      >
        {/* Two certification cards */}
        {certifications.map((cert) => (
          <motion.article
            key={cert.id}
            variants={fadeUpItem}
            whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
            className="flex min-w-0 flex-col justify-between rounded-card border border-border bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs tracking-[0.04em]">
                <span className="inline-flex items-center gap-1.5 text-matrix">
                  {cert.id === 'linux-essentials' ? (
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  [{cert.category}]
                </span>
                {cert.code && <span className="text-cyber">[{cert.code}]</span>}
              </div>

              <h3 className="mt-3.5 font-mono text-lg font-bold text-heading">
                {cert.name}
              </h3>
            </div>

            {(cert.issuer || cert.issueDate || cert.credentialId || cert.credentialUrl) && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-xs tracking-[0.04em] text-muted">
                <span>
                  {[cert.issuer, cert.issueDate, cert.credentialId].filter(Boolean).join(' · ')}
                </span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyber hover:underline"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}

        {/* Merged Virtual Internship training card */}
        {experience.map((item) => (
          <motion.article
            key={item.id}
            variants={fadeUpItem}
            whileHover={{ y: -2, transition: { duration: 0.2, ease: EASE_OUT } }}
            className="flex min-w-0 flex-col justify-between rounded-card border border-border bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-border-bright hover:shadow-matrix-glow"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs tracking-[0.04em]">
                <span className="inline-flex items-center gap-1.5 text-matrix">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  [{item.type}]
                </span>
                <span className="text-cyber">[{item.duration}]</span>
              </div>

              <h3 className="mt-3.5 font-mono text-lg font-bold text-heading">
                {item.role}
              </h3>
              <p className="mt-2.5 line-clamp-2 text-base leading-[1.65] text-muted">
                {item.summary}
              </p>
            </div>

            {(item.dates || item.certificateUrl) && (
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-xs tracking-[0.04em] text-muted">
                {item.dates && <span>{item.dates}</span>}
                {item.certificateUrl && (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyber hover:underline"
                  >
                    <span>Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </motion.div>

      {/* Compact inline learning-interest chips */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[13px] tracking-[0.04em] text-caption">
          $ focus --active:
        </span>
        {learningInterests.map((interest) => (
          <span
            key={interest}
            className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs tracking-[0.04em] text-text"
          >
            [{interest}]
          </span>
        ))}
      </div>
    </NodeSection>
  );
}
