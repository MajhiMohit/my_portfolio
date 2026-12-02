import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { EASE_OUT, NodeSection } from './MotionPrimitives';

export default function ContactSection() {
  const emailCopy = useCopyToClipboard(2000);
  const phoneCopy = useCopyToClipboard(2000);

  const hasEmail = Boolean(portfolioConfig.email && portfolioConfig.email.trim());
  const hasPhone = Boolean(portfolioConfig.phone && portfolioConfig.phone.trim());
  const hasLinkedin = Boolean(portfolioConfig.linkedinUrl && portfolioConfig.linkedinUrl.trim());
  const hasGithub = Boolean(portfolioConfig.githubUrl && portfolioConfig.githubUrl.trim());

  const telHref = hasPhone
    ? `tel:${portfolioConfig.phone.replace(/\s+/g, '')}`
    : '';

  return (
    <NodeSection
      id="contact"
      command="contact"
      subtitle="Open to software engineering internships and graduate roles across full-stack, cloud, AI, and security-aware engineering."
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="space-y-5"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {hasEmail && (
            <div className="flex min-w-0 flex-col justify-between gap-4 rounded-card border border-[rgba(0,255,156,0.35)] bg-[#0b0f14] p-5 transition-all hover:border-[rgba(0,255,156,0.6)] hover:shadow-matrix-glow">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#9fb5a8]">
                  <Mail className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="mt-2.5 block break-all font-mono text-[15px] font-medium text-[#eaf5ee] transition-colors hover:text-[#00ff9c]"
                >
                  {portfolioConfig.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="inline-flex items-center gap-1.5 rounded-panel bg-[#00ff9c] px-3.5 py-2 font-mono text-[13px] font-bold text-[#05070a] transition-all hover:shadow-matrix-glow"
                >
                  <Mail className="h-3.5 w-3.5 text-[#05070a]" aria-hidden="true" />
                  <span>Send</span>
                </a>

                <button
                  type="button"
                  onClick={() => emailCopy.copy(portfolioConfig.email)}
                  className="inline-flex items-center gap-1.5 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-3.5 py-2 font-mono text-[13px] font-medium text-[#00ff9c] transition-all hover:shadow-matrix-glow"
                >
                  {emailCopy.copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {hasPhone && (
            <div className="flex min-w-0 flex-col justify-between gap-4 rounded-card border border-[rgba(0,255,156,0.35)] bg-[#0b0f14] p-5 transition-all hover:border-[rgba(0,255,156,0.6)] hover:shadow-matrix-glow">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#9fb5a8]">
                  <Phone className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                  <span>Phone</span>
                </div>
                <a
                  href={telHref}
                  className="mt-2.5 block font-mono text-[15px] font-medium text-[#eaf5ee] transition-colors hover:text-[#00ff9c]"
                >
                  {portfolioConfig.phone}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 rounded-panel bg-[#00ff9c] px-3.5 py-2 font-mono text-[13px] font-bold text-[#05070a] transition-all hover:shadow-matrix-glow"
                >
                  <Phone className="h-3.5 w-3.5 text-[#05070a]" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <button
                  type="button"
                  onClick={() => phoneCopy.copy(portfolioConfig.phone)}
                  className="inline-flex items-center gap-1.5 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-3.5 py-2 font-mono text-[13px] font-medium text-[#00ff9c] transition-all hover:shadow-matrix-glow"
                >
                  {phoneCopy.copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {hasLinkedin && (
            <div className="flex min-w-0 flex-col justify-between gap-4 rounded-card border border-[rgba(0,255,156,0.35)] bg-[#0b0f14] p-5 transition-all hover:border-[rgba(0,255,156,0.6)] hover:shadow-matrix-glow">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#9fb5a8]">
                  <Linkedin className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </div>
                <p className="mt-2.5 break-words font-mono text-[15px] font-medium text-[#eaf5ee]">
                  linkedin.com/in/mohit-majhi-92510a335
                </p>
              </div>

              <div>
                <a
                  href={portfolioConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-3.5 py-2 font-mono text-[13px] font-medium text-[#00ff9c] transition-all hover:shadow-matrix-glow"
                >
                  <span>Open LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>

        {hasGithub && (
          <div className="flex justify-start">
            <a
              href={portfolioConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-5 py-2.5 font-mono text-sm font-semibold text-[#00ff9c] transition-all hover:shadow-matrix-glow"
            >
              <Github className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
              <span>GitHub ({portfolioConfig.githubUsername})</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </motion.div>
    </NodeSection>
  );
}
