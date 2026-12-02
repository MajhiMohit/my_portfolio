import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { projectFilters, projects } from '../data/portfolio';
import { EASE_OUT, NodeSection } from './MotionPrimitives';
import ProjectMockup from './ProjectMockup';

const STATUS_STYLES = {
  Completed: 'border-[rgba(0,255,156,0.55)] text-[#00ff9c]',
  'In Progress': 'border-[rgba(255,184,0,0.55)] text-[#ffb800]',
  Planned: 'border-[rgba(0,229,255,0.55)] text-[#00e5ff]',
  'Frontend-only': 'border-[rgba(255,184,0,0.55)] text-[#ffb800]',
};

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return projects;
    return projects.filter((p) => p.filterTags.includes(selectedFilter));
  }, [selectedFilter]);

  return (
    <NodeSection
      id="projects"
      command="projects"
      subtitle="Full-stack web apps, microservices, frontend concepts, and Terraform infrastructure."
    >
      {/* Filter chips */}
      <div
        role="group"
        aria-label="Filter projects by domain"
        className="mb-7 flex flex-wrap gap-2.5"
      >
        {projectFilters.map((filter) => {
          const isActive = selectedFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-panel border px-[14px] py-[8px] font-mono text-[13px] tracking-[0.04em] transition-all duration-200 ${
                isActive
                  ? 'border-[#00ff9c] bg-[#00ff9c] font-bold text-[#05070a] shadow-matrix-glow'
                  : 'border-[rgba(0,255,156,0.35)] bg-transparent text-[#d6e4dc] hover:border-[rgba(0,255,156,0.7)] hover:text-[#00ff9c]'
              }`}
            >
              [{filter}]
            </button>
          );
        })}
      </div>

      {/* Project cards */}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.04, ease: EASE_OUT }}
            whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE_OUT } }}
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-card border border-[rgba(0,255,156,0.35)] bg-[#0b0f14] transition-all duration-200 hover:border-[rgba(0,255,156,0.6)] hover:shadow-matrix-glow"
          >
            <div>
              {/* Terminal window top bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[rgba(0,255,156,0.35)] bg-[#101720] px-4 py-3">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff3b5c]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffb800]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00ff9c]" />
                  <span className="ml-2 truncate font-mono text-[13px] tracking-[0.04em] text-[#b4c7bb]">
                    {project.pathSlug}
                  </span>
                </div>
                <span
                  className={`shrink-0 rounded border bg-[#0b0f14] px-2 py-0.5 font-mono text-xs tracking-[0.04em] ${
                    STATUS_STYLES[project.status] || 'border-[rgba(0,255,156,0.35)] text-[#eaf5ee]'
                  }`}
                >
                  [{project.status}]
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <ProjectMockup project={project} />

                <h3 className="mt-5 font-mono text-xl font-bold text-[#f2fff7]">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-base leading-[1.65] text-[#b4c7bb]">
                  {project.summary}
                </p>

                {/* Max 5 bracketed tech badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[rgba(0,255,156,0.35)] bg-[#101720] px-2.5 py-1 font-mono text-xs tracking-[0.04em] text-[#eaf5ee]"
                    >
                      [{tech}]
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer links */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(0,255,156,0.35)] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-panel border-[1.5px] border-[#00ff9c] bg-transparent px-3 py-1.5 font-mono text-[13px] font-medium text-[#00ff9c] transition-all hover:shadow-matrix-glow"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-panel border border-[rgba(0,255,156,0.35)] bg-[#101720] px-3 py-1.5 font-mono text-[13px] text-[#00e5ff] transition-all hover:border-[rgba(0,255,156,0.6)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repo</span>
                  </a>
                )}
                {project.secondaryRepoUrl && (
                  <a
                    href={project.secondaryRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-panel border border-[rgba(0,255,156,0.35)] bg-[#101720] px-3 py-1.5 font-mono text-[13px] text-[#eaf5ee] transition-colors hover:border-[rgba(0,255,156,0.6)] hover:text-[#00e5ff]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.secondaryRepoLabel || 'Repo 2'}</span>
                  </a>
                )}
              </div>

              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 font-mono text-[13px] font-semibold tracking-[0.04em] text-[#00ff9c] transition-transform hover:translate-x-0.5"
              >
                <span>Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </NodeSection>
  );
}
