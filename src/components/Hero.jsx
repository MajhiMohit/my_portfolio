import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioConfig, profileData } from '../data/portfolio';
import { EASE_OUT } from './MotionPrimitives';
import HeroMatrixRain from './HeroMatrixRain';
import HeroSystemVisual from './HeroSystemVisual';

export default function Hero() {
  const heroRef = useRef(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[rgba(0,255,156,0.35)] pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pt-20"
    >
      <HeroMatrixRain containerRef={heroRef} />

      {/* Dark scrim behind left text column so rain never crosses text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,10,0.95) 0%, rgba(5,7,10,0.82) 52%, transparent 100%)',
        }}
      />

      {/* Optional subtle horizontal scanline sweep (< 5% opacity) */}
      <div aria-hidden="true" className="hero-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-10" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left column: strictly left-aligned */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="flex min-w-0 flex-col items-start text-left lg:col-span-7"
        >
          {portfolioConfig.availability.enabled && portfolioConfig.availability.label && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-panel border border-[rgba(0,255,156,0.35)] bg-[#101720] px-3.5 py-1.5 font-mono text-xs tracking-[0.04em] text-[#eaf5ee]">
              <span className="h-2 w-2 rounded-full bg-[#00ff9c]" />
              <span>[{portfolioConfig.availability.label}]</span>
            </div>
          )}

          <h1 className="hero-name-glitch heading-glow font-mono text-4xl font-extrabold tracking-tight text-[#f2fff7] sm:text-6xl lg:text-[4.75rem] lg:leading-[0.98]">
            {profileData.name}
          </h1>

          <p className="mt-6 font-mono text-lg font-semibold text-[#00ff9c] sm:text-xl">
            {profileData.headline}
          </p>

          <p className="mt-6 font-mono text-sm tracking-[0.02em] text-[#00e5ff]">
            {profileData.subtitle}
          </p>

          <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-[#b4c7bb] sm:text-lg">
            {profileData.heroSummary}
          </p>

          {/* CTAs: single left-aligned row */}
          <div className="mt-8 flex flex-wrap items-center justify-start gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-panel bg-[#00ff9c] px-5 py-3 font-mono text-sm font-bold text-[#05070a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-matrix-glow"
            >
              <span>Explore My Projects</span>
              <ArrowDownRight className="h-4 w-4 text-[#05070a]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-5 py-3 font-mono text-sm font-semibold text-[#00ff9c] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-matrix-glow"
            >
              <Mail className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
              <span>Contact Me</span>
            </button>

            {portfolioConfig.resumeEnabled && portfolioConfig.resumeUrl && (
              <a
                href={portfolioConfig.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-5 py-3 font-mono text-sm font-semibold text-[#00ff9c] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-matrix-glow"
              >
                <Download className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            )}
          </div>

          {/* Social chips */}
          <div className="mt-6 flex flex-wrap items-center justify-start gap-3">
            {portfolioConfig.githubUrl && (
              <a
                href={portfolioConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohit Majhi on GitHub"
                className="inline-flex items-center gap-2 rounded-panel border border-[rgba(0,255,156,0.45)] bg-[#101720] px-3.5 py-2 font-mono text-sm tracking-[0.02em] text-[#eaf5ee] transition-all hover:border-[rgba(0,255,156,0.7)] hover:shadow-matrix-glow"
              >
                <Github className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                <span>github/{portfolioConfig.githubUsername}</span>
              </a>
            )}

            {portfolioConfig.linkedinUrl && (
              <a
                href={portfolioConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohit Majhi on LinkedIn"
                className="inline-flex items-center gap-2 rounded-panel border border-[rgba(0,255,156,0.45)] bg-[#101720] px-3.5 py-2 font-mono text-sm tracking-[0.02em] text-[#eaf5ee] transition-all hover:border-[rgba(0,255,156,0.7)] hover:shadow-matrix-glow"
              >
                <Linkedin className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
          className="min-w-0 lg:col-span-5"
        >
          <HeroSystemVisual />
        </motion.div>
      </div>
    </section>
  );
}
