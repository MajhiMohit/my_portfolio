import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Terminal } from 'lucide-react';
import { EASE_OUT } from '../components/MotionPrimitives';

export default function NotFound() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6"
    >
      <div className="w-full rounded-card border border-border bg-surface p-8 shadow-terminal-glow">
        <div className="flex items-center gap-2 font-mono text-[13px] tracking-[0.04em] text-alert">
          <Terminal className="h-4 w-4" aria-hidden="true" />
          <span>[ERR 404] // route_not_found</span>
        </div>

        <h1 className="heading-glow mt-4 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          &gt; 404_not_found
          <span className="cursor-block" aria-hidden="true" />
        </h1>
        <p className="mt-3 max-w-md text-base leading-[1.65] text-muted">
          The requested path does not exist in this application.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-panel bg-[#00ff9c] px-5 py-2.5 font-mono text-sm font-bold text-[#05070a] transition-all hover:shadow-matrix-glow"
          >
            <ArrowLeft className="h-4 w-4 text-[#05070a]" aria-hidden="true" />
            <span>cd ~</span>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
