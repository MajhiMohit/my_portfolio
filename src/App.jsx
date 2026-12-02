import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import SpotlightBackground from './components/SpotlightBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

function AnimatedRoutes({ onActiveSectionChange }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<Home onActiveSectionChange={onActiveSectionChange} />}
        />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div id="top" className="relative flex min-h-screen flex-col overflow-x-hidden">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <SpotlightBackground />

          <Navbar activeSection={activeSection} />

          <main id="main-content" className="flex-1">
            <AnimatedRoutes onActiveSectionChange={setActiveSection} />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
