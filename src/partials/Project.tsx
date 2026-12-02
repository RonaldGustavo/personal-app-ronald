'use client';
import { useState, useEffect, useCallback } from 'react';
import { PROJECTS_DATA, type ProjectItem } from '@/data';

const GridIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const WorkbenchIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path strokeLinecap="round" d="M9 4v16" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
  </svg>
);

const ProjectCard = ({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) => (
  <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    data-aos="fade-up"
    data-aos-delay={index * 50}
    className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.045] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 group"
  >
    <div className="flex items-center justify-between gap-2 mb-3">
      <span className="font-mono text-[11px] text-sky-400">
        {project.category}
      </span>
      <span className="font-mono text-xs text-zinc-500 tabular-nums">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>

    <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors mb-1.5">
      {project.title}
    </h3>

    <p className="text-xs font-medium text-zinc-300 mb-2">
      {project.highlight}
    </p>

    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-5 flex-1">
      {project.description}
    </p>

    <div className="flex flex-wrap gap-1.5 mb-4">
      {project.tech.map((t) => (
        <span
          key={t}
          className="rounded-md border border-white/[0.08] bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
        >
          {t}
        </span>
      ))}
    </div>

    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 mt-auto group-hover:text-sky-400 transition-colors">
      <span>Visit Live Demo</span>
      <ExternalLinkIcon />
    </span>
  </a>
);

const Project = () => {
  const [current, setCurrent] = useState(0);
  const [isGridView, setIsGridView] = useState(false);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [timedOutUrl, setTimedOutUrl] = useState<string | null>(null);

  const project = PROJECTS_DATA[current];
  const isIframeLoading = loadedUrl !== project.url && timedOutUrl !== project.url;

  useEffect(() => {
    if (isGridView) return;
    const timer = window.setTimeout(() => {
      setTimedOutUrl(project.url);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [project.url, isGridView]);

  const selectProject = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  return (
    <div className="px-6 md:px-14 py-24 md:py-32">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <header className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4" data-aos="fade-up">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Web Projects
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-[52ch]">
              Interactive web applications built across React, Next.js, Nuxt 3, Angular, and
              Three.js. Select any project to inspect it live.
            </p>
          </div>

          <div
            className="hidden lg:inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 self-start sm:self-auto"
            role="group"
            aria-label="Project layout view"
          >
            <button
              type="button"
              onClick={() => setIsGridView(false)}
              aria-label="Interactive workbench view"
              aria-pressed={!isGridView}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                !isGridView
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <WorkbenchIcon />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={() => setIsGridView(true)}
              aria-label="Grid view"
              aria-pressed={isGridView}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isGridView
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <GridIcon />
              <span>Grid</span>
            </button>
          </div>
        </header>

        {/* Mobile & Tablet (<lg) OR explicit Grid View */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
            isGridView ? 'lg:grid' : 'lg:hidden'
          }`}
        >
          {PROJECTS_DATA.map((proj, i) => (
            <ProjectCard key={proj.title} project={proj} index={i} />
          ))}
        </div>

        {/* Desktop Interactive Master-Detail Workbench */}
        {!isGridView && (
          <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch" data-aos="fade-up">
            {/* Left selector rail */}
            <div className="col-span-4 flex flex-col gap-2">
              {PROJECTS_DATA.map((item, idx) => {
                const isSelected = idx === current;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => selectProject(idx)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`cursor-pointer w-full text-left rounded-xl border px-4 py-3.5 transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'border-sky-400/40 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : 'border-white/[0.06] bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isSelected ? 'text-white' : 'text-zinc-300'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-zinc-400 truncate">
                      {item.category}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Double-Bezel Live Preview Stage */}
            <div className="col-span-8 flex flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-2">
              <div className="flex flex-col flex-1 rounded-[calc(1.5rem-0.5rem)] overflow-hidden border border-white/[0.08] bg-zinc-950">
                {/* Browser chrome bar */}
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-zinc-900/80 px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>

                  <div className="flex-1 max-w-sm truncate rounded-full border border-white/[0.08] bg-zinc-950/90 px-3.5 py-1 text-center font-mono text-[11px] text-zinc-400">
                    {project.url.replace(/^https?:\/\//, '')}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold text-zinc-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <span>Open</span>
                    <ExternalLinkIcon />
                  </a>
                </div>

                {/* Selected project summary strip */}
                <div className="border-b border-white/[0.06] bg-zinc-950/90 px-5 py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-200 truncate">
                      {project.highlight}
                    </p>
                    <p className="text-xs text-zinc-400 truncate mt-0.5">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Iframe viewport with loading skeleton */}
                <div className="relative flex-1 min-h-[460px] bg-zinc-950">
                  {isIframeLoading && (
                    <div
                      className="absolute inset-0 z-10 flex flex-col justify-between p-6 bg-zinc-950"
                      aria-label="Loading live preview"
                    >
                      <div className="space-y-4 animate-pulse">
                        <div className="h-7 w-1/3 rounded-lg bg-zinc-800/80" />
                        <div className="h-4 w-2/3 rounded-lg bg-zinc-800/60" />
                        <div className="grid grid-cols-3 gap-4 pt-4">
                          <div className="h-32 rounded-xl bg-zinc-800/40" />
                          <div className="h-32 rounded-xl bg-zinc-800/40" />
                          <div className="h-32 rounded-xl bg-zinc-800/40" />
                        </div>
                      </div>
                      <p className="font-mono text-xs text-zinc-500">
                        Loading live demo...
                      </p>
                    </div>
                  )}

                  <iframe
                    key={project.url}
                    src={project.url}
                    title={project.title}
                    onLoad={() => setLoadedUrl(project.url)}
                    className="w-full h-full min-h-[500px] bg-white"
                    allowFullScreen
                    loading="lazy"
                  />
                  {timedOutUrl === project.url && loadedUrl !== project.url && (
                    <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-zinc-950/95 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur-md">
                      <span>Preview is taking longer or blocked by host.</span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-sky-400 hover:text-sky-300 shrink-0"
                      >
                        Open live site ↗
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Project;
