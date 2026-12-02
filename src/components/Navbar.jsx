import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Terminal, X } from 'lucide-react';
import { navSections, portfolioConfig } from '../data/portfolio';
import { EASE_OUT } from './MotionPrimitives';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border terminal-glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded py-1 pr-2 font-mono text-sm font-semibold tracking-tight text-text"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-panel border border-border bg-surface-elevated text-matrix transition-colors group-hover:border-border-bright">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>mohit@sys</span>
          <span className="hidden text-[13px] font-normal text-caption sm:inline">:~$</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navSections.map((item) => {
            const active = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={active ? 'location' : undefined}
                className={`relative rounded px-3 py-1.5 font-mono text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                  active ? 'text-matrix' : 'text-[#d6e4dc] hover:text-matrix'
                }`}
              >
                <span className="text-matrix/80">{active ? '> ' : ''}</span>
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="absolute inset-x-2 -bottom-[1px] h-0.5 bg-matrix"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {portfolioConfig.resumeEnabled && portfolioConfig.resumeUrl && (
            <a
              href={portfolioConfig.resumeUrl}
              download
              className="hidden rounded-panel border border-matrix/70 bg-transparent px-3.5 py-1.5 font-mono text-[13px] font-medium tracking-[0.04em] text-matrix transition-all hover:shadow-matrix-glow lg:inline-flex"
            >
              [resume.pdf]
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-panel border border-border bg-surface-elevated text-matrix md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {navSections.map((item) => {
                const active = isHome && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={active ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-panel px-3 py-2.5 font-mono text-[13px] font-medium tracking-[0.04em] transition-colors ${
                      active
                        ? 'bg-matrix/10 text-matrix'
                        : 'text-[#d6e4dc] hover:bg-surface-elevated hover:text-matrix'
                    }`}
                  >
                    <span>&gt; {item.label}</span>
                    <span className="text-xs text-caption">#{item.id}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
