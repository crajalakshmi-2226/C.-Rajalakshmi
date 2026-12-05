import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C0C12] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-purple-400">{project.number}</span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span
                className={
                  project.status === 'Currently Developing'
                    ? 'font-semibold text-fuchsia-300'
                    : 'text-zinc-400'
                }
              >
                {project.status}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title} — {project.subtitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-purple-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectPreviewVisual kind={project.previewKind} title={project.title} />
        </div>

        <p className="mt-6 text-base leading-relaxed text-zinc-200">
          {project.description}
        </p>

        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            Key Focus Areas
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.08] pt-5 text-xs font-mono text-zinc-400">
          {project.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden="true" className="text-zinc-600">
                  /
                </span>
              )}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#12121A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-purple-400/60"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Source on GitHub</span>
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
            >
              <span>Open Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
