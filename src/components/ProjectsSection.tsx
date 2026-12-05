import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useSectionInView } from '../hooks/useSectionInView';
import {
  computeCardTilt,
  filterProjects,
  type ProjectFilter,
} from '../utils/portfolioFilters';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const PROJECT_FILTERS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects (9)', value: 'All' },
  { label: 'Completed (8)', value: 'Completed' },
  { label: 'Ongoing (1)', value: 'Currently Developing' },
];

interface TiltCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, onInspect }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const next = computeCardTilt(
      e.clientX - rect.left,
      e.clientY - rect.top,
      rect.width,
      rect.height,
      3.5
    );
    setTilt(next);
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isDeveloping = project.status === 'Currently Developing';

  return (
    <Reveal delayMs={(index % 2) * 60}>
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className={`group flex h-full flex-col justify-between rounded-2xl border bg-[#0B0B10] p-6 transition-[transform,border-color] duration-200 ease-out will-change-transform ${
          isDeveloping
            ? 'border-fuchsia-500/35 hover:border-fuchsia-400/60'
            : 'border-white/[0.08] hover:border-purple-500/45'
        }`}
      >
        <div>
          {/* Clickable Large Project Preview */}
          <button
            type="button"
            onClick={() => onInspect(project)}
            aria-label={`Inspect ${project.title} preview`}
            className="relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <ProjectPreviewVisual kind={project.previewKind} title={project.title} />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-medium text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Preview Details</span>
            </span>
          </button>

          {/* Unboxed Editorial Metadata Header */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-purple-400 tabular-nums">
                {project.number}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="text-zinc-400">{project.subtitle}</span>
            </div>

            <span
              className={
                isDeveloping
                  ? 'font-semibold text-fuchsia-300'
                  : 'text-zinc-400'
              }
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          {/* Clean unboxed technology tags */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.08] pt-4 text-xs text-zinc-400">
            {project.tags.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-2.5">
                {i > 0 && (
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                )}
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-[#12121A] px-3.5 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-purple-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} Live Demo`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              aria-label={`Inspect ${project.title}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-purple-300 whitespace-nowrap shrink-0 transition-colors hover:text-fuchsia-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-sm"
            >
              <span>Case Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection() {
  const { sectionRef, inView } = useSectionInView(0.08);
  const [statusFilter, setStatusFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, statusFilter);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-inview={inView ? 'true' : 'false'}
      className="relative z-10 snap-start scroll-mt-[72px] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div
            className={
              inView
                ? 'animate-[fadeUp_550ms_cubic-bezier(0.16,1,0.3,1)_both]'
                : 'opacity-0 translate-y-4'
            }
          >
            <p className="font-mono text-xs font-medium tracking-widest text-purple-400 uppercase">
              05 · Featured Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected AI &amp; Full-Stack Builds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Eight completed builds — including a live freelance e-commerce client platform — and one ongoing build spanning wellness, mobility, fraud detection, career analytics, and visual safety monitoring.
            </p>
          </div>

          {/* Status Segmented Filter triggered via IntersectionObserver */}
          <div
            role="tablist"
            aria-label="Filter projects by development status"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-1.5"
          >
            {PROJECT_FILTERS.map((filter, idx) => {
              const isActive = statusFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(filter.value)}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className={`${
                    inView
                      ? 'animate-[optionReveal_440ms_cubic-bezier(0.16,1,0.3,1)_both]'
                      : 'opacity-0'
                  } min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-[0_0_16px_rgba(168,85,247,0.35)]'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={statusFilter}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
