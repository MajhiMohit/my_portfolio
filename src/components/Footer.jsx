import { Github, Linkedin, Terminal } from 'lucide-react';
import { portfolioConfig, profileData } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(0,255,156,0.35)] bg-[#0b0f14] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div className="flex items-center gap-2 font-mono text-[13px] tracking-[0.04em] text-[#b4c7bb]">
          <Terminal className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
          <span>
            {profileData.displayName} &copy; {year}
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-[13px] tracking-[0.04em] text-[#eaf5ee]">
          {portfolioConfig.githubUrl && (
            <a
              href={portfolioConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00ff9c]"
            >
              <Github className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {portfolioConfig.linkedinUrl && (
            <a
              href={portfolioConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00ff9c]"
            >
              <Linkedin className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          )}

          <a href="#top" className="text-[#b4c7bb] transition-colors hover:text-[#00ff9c]">
            ^top
          </a>
        </div>
      </div>
    </footer>
  );
}
