import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Clock, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolio';
import { EASE_OUT } from '../components/MotionPrimitives';
import ProjectMockup from '../components/ProjectMockup';
import NotFound from './NotFound';

const STATUS_STYLES = {
  Completed: 'border-matrix/60 text-matrix',
  'In Progress': 'border-amber/60 text-amber',
  Planned: 'border-cyber/60 text-cyber',
  'Frontend-only': 'border-amber/60 text-amber',
};

function DetailBlock({ label, items, accentClass = 'text-matrix' }) {
  return (
    <section className="rounded-card border border-border bg-surface p-5 sm:p-6">
      <h2 className={`font-mono text-xs uppercase tracking-[0.06em] ${accentClass}`}>
        {label}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((line) => (
          <li key={line} className="text-base leading-[1.65] text-text">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!project) {
    return <NotFound />;
  }

  const { details } = project;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
    >
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 rounded-panel border border-border bg-surface-elevated px-4 py-2 font-mono text-[13px] tracking-[0.04em] text-matrix transition-all hover:border-border-bright hover:shadow-matrix-glow"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>cd ~/projects</span>
      </Link>

      <header className="mt-7 overflow-hidden rounded-card border border-border bg-surface">
        <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-elevated px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-alert" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-matrix" />
            <span className="ml-2 truncate font-mono text-[13px] tracking-[0.04em] text-muted">
              {project.pathSlug}
            </span>
          </div>
          <span
            className={`shrink-0 rounded border bg-surface px-2.5 py-0.5 font-mono text-xs tracking-[0.04em] ${
              STATUS_STYLES[project.status] || 'border-border text-text'
            }`}
          >
            [{project.status}]
          </span>
        </div>

        <div className="p-6">
          <h1 className="heading-glow font-mono text-2xl font-extrabold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-[1.65] text-muted sm:text-[17px]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs tracking-[0.04em] text-text"
              >
                [{tech}]
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-panel bg-[#00ff9c] px-4 py-2.5 font-mono text-sm font-bold text-[#05070a] transition-all hover:shadow-matrix-glow"
              >
                <ExternalLink className="h-4 w-4 text-[#05070a]" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-4 py-2.5 font-mono text-sm font-medium text-[#00ff9c] transition-all hover:shadow-matrix-glow"
              >
                <Github className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                <span>Source Repo</span>
              </a>
            )}
            {project.secondaryRepoUrl && (
              <a
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-panel border border-border bg-surface-elevated px-4 py-2.5 font-mono text-sm text-cyber transition-all hover:border-border-bright"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{project.secondaryRepoLabel || 'Secondary Repo'}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="mt-6">
        <ProjectMockup project={project} />
      </div>

      <div className="mt-6 grid gap-4">
        <DetailBlock label="> 01 // problem" items={details.problem} />
        <DetailBlock label="> 02 // architecture" items={details.architecture} />
        <DetailBlock label="> 03 // implementation" items={details.implementation} />

        <div className="grid gap-4 md:grid-cols-2">
          <DetailBlock label="> 04 // challenges" items={details.challenges} accentClass="text-amber" />
          <DetailBlock label="> 05 // lessons" items={details.lessons} accentClass="text-cyber" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-card border border-border bg-surface p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-matrix">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Implemented</span>
            </h2>
            <ul className="mt-3 space-y-2">
              {details.implemented.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-[1.65] text-text">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-matrix" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-card border border-border bg-surface p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-amber">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Planned</span>
            </h2>
            <ul className="mt-3 space-y-2">
              {details.planned.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-[1.65] text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </motion.article>
  );
}
