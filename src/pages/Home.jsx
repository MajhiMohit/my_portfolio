import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { navSections } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { EASE_OUT } from '../components/MotionPrimitives';
import ScrollPipeline from '../components/ScrollPipeline';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';
import CertificationsSection from '../components/CertificationsSection';
import EducationSection from '../components/EducationSection';
import ContactSection from '../components/ContactSection';

const SECTION_IDS = navSections.map((s) => s.id);

export default function Home({ onActiveSectionChange }) {
  const activeSection = useActiveSection(SECTION_IDS);
  const location = useLocation();

  useEffect(() => {
    if (onActiveSectionChange) {
      onActiveSectionChange(activeSection);
    }
  }, [activeSection, onActiveSectionChange]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
    >
      <ScrollPipeline activeSection={activeSection} sections={navSections} />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificationsSection />
      <EducationSection />
      <ContactSection />
    </motion.div>
  );
}
