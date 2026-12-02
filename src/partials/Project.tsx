'use client';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  DEMO_PROJECTS,
  ENTERPRISE_PROJECTS,
  type ProjectItem,
} from '@/data';

type ProjectTab = 'enterprise' | 'demo';

const ExternalLinkIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
  </svg>
);

const ExpandIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

const Project = () => {
  const [activeTab, setActiveTab] = useState<ProjectTab>('enterprise');
  const [demoIndex, setDemoIndex] = useState(0);
  const [isDemoGrid, setIsDemoGrid] = useState(false);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [timedOutUrl, setTimedOutUrl] = useState<string | null>(null);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  const featuredEnterprise = ENTERPRISE_PROJECTS[0];
  const secondaryEnterprise = ENTERPRISE_PROJECTS.slice(1);
  const activeDemo = DEMO_PROJECTS[demoIndex] ?? DEMO_PROJECTS[0];
  const isIframeLoading =
    activeTab === 'demo' &&
    !isDemoGrid &&
    Boolean(activeDemo.url) &&
    loadedUrl !== activeDemo.url &&
    timedOutUrl !== activeDemo.url;

  useEffect(() => {
    if (activeTab !== 'demo' || isDemoGrid || !activeDemo.url) return;
    const targetUrl = activeDemo.url;
    const timer = window.setTimeout(() => {
      setTimedOutUrl(targetUrl);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [activeTab, isDemoGrid, activeDemo.url]);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProject]);

  const handleTabChange = useCallback((tab: ProjectTab) => {
    setActiveTab(tab);
  }, []);

  return (
    <div className="px-6 md:px-14 py-20 md:py-28">
      <div className="max-w-5xl mx-auto">
        {/* Header + Segmented Switcher */}
        <header
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
          data-aos="fade-up"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Web Projects
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-[54ch]">
              Enterprise React systems and cross-framework design tokens built in production,
              alongside interactive web demos.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 self-start md:self-auto shrink-0"
            role="tablist"
            aria-label="Project categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'enterprise'}
              onClick={() => handleTabChange('enterprise')}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeTab === 'enterprise'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>Enterprise Systems</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  activeTab === 'enterprise' ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {ENTERPRISE_PROJECTS.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'demo'}
              onClick={() => handleTabChange('demo')}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeTab === 'demo'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>Interactive Demos</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  activeTab === 'demo' ? 'text-zinc-600' : 'text-zinc-500'
                }`}
              >
                {DEMO_PROJECTS.length}
              </span>
            </button>
          </div>
        </header>

        {/* TAB 1: ENTERPRISE SYSTEMS — 1 Featured Horizontal + 2 Balanced Cards */}
        {activeTab === 'enterprise' && (
          <div className="space-y-6" data-aos="fade-up">
            {/* Featured Card (Portal App) */}
            {featuredEnterprise && (
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]">
                <div className="lg:col-span-5 flex flex-col justify-between space-y-5 order-2 lg:order-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] text-sky-400">
                        {featuredEnterprise.category}
                      </span>
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                        Internal · Auth Gateway
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-50 mb-2">
                      {featuredEnterprise.title}
                    </h3>

                    <p className="text-sm font-medium text-zinc-200 leading-snug mb-3">
                      {featuredEnterprise.highlight}
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {featuredEnterprise.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredEnterprise.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/[0.08] bg-zinc-900/70 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxProject(featuredEnterprise)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-100 transition-all duration-200 hover:bg-zinc-100 hover:text-zinc-950 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <ExpandIcon />
                      <span>Inspect Full Preview</span>
                    </button>
                  </div>
                </div>

                {featuredEnterprise.imageSrc && (
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <button
                      type="button"
                      onClick={() => setLightboxProject(featuredEnterprise)}
                      aria-label={`Inspect ${featuredEnterprise.title} screenshot`}
                      className="cursor-pointer relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-zinc-950 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Image
                        src={featuredEnterprise.imageSrc}
                        alt={featuredEnterprise.imageAlt ?? featuredEnterprise.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 620px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        priority
                      />
                    </button>
                  </div>
                )}
              </article>
            )}

            {/* Secondary Row: 2 Equal Balanced Cards (DBO Manager App + Nova Design System) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {secondaryEnterprise.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div>
                    {item.imageSrc && (
                      <button
                        type="button"
                        onClick={() => setLightboxProject(item)}
                        aria-label={`Inspect ${item.title} screenshot`}
                        className="cursor-pointer relative block w-full aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-zinc-950 mb-5 shadow-[0_16px_40px_-15px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <Image
                          src={item.imageSrc}
                          alt={item.imageAlt ?? item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </button>
                    )}

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] text-sky-400">
                        {item.category}
                      </span>
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                        Enterprise
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-50 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-medium text-zinc-200 leading-snug mb-2">
                      {item.highlight}
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07] mt-auto flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/[0.08] bg-zinc-900/70 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxProject(item)}
                      className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                    >
                      <ExpandIcon />
                      <span>Inspect</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE DEMOS — Top Pill Bar + Full-Width Browser Stage (or Grid) */}
        {activeTab === 'demo' && (
          <div className="space-y-6" data-aos="fade-up">
            {/* Project selector pills + Grid toggle */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {!isDemoGrid ? (
                <div className="flex flex-wrap items-center gap-2">
                  {DEMO_PROJECTS.map((item, idx) => {
                    const isSelected = idx === demoIndex;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setDemoIndex(idx)}
                        className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          isSelected
                            ? 'bg-zinc-100 text-zinc-950 font-semibold'
                            : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-70 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-zinc-400">
                  Showing all {DEMO_PROJECTS.length} live interactive web demos.
                </p>
              )}

              <button
                type="button"
                onClick={() => setIsDemoGrid((prev) => !prev)}
                className="cursor-pointer hidden lg:inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors self-start shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>{isDemoGrid ? 'Interactive Preview' : 'View All Grid'}</span>
              </button>
            </div>

            {/* Mobile / Tablet OR Grid mode */}
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
                isDemoGrid ? 'lg:grid' : 'lg:hidden'
              }`}
            >
              {DEMO_PROJECTS.map((proj, i) => (
                <a
                  key={proj.title}
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[11px] text-sky-400">
                      {proj.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white mb-1.5">
                    {proj.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-300 mb-2">
                    {proj.highlight}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.08] bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 group-hover:text-sky-400 transition-colors mt-auto">
                    <span>Visit Live Demo</span>
                    <ExternalLinkIcon />
                  </span>
                </a>
              ))}
            </div>

            {/* Full-Width Live Demo Browser Stage (Desktop when not Grid) */}
            {!isDemoGrid && activeDemo.url && (
              <div className="hidden lg:flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-2">
                <div className="flex flex-col rounded-xl overflow-hidden border border-white/[0.08] bg-zinc-950">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-zinc-900/80 px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <div className="flex-1 max-w-md truncate rounded-full border border-white/[0.08] bg-zinc-950/90 px-3.5 py-1 text-center font-mono text-[11px] text-zinc-400">
                      {activeDemo.url.replace(/^https?:\/\//, '')}
                    </div>
                    <a
                      href={activeDemo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3.5 py-1 text-[11px] font-semibold text-zinc-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <span>Open Live</span>
                      <ExternalLinkIcon />
                    </a>
                  </div>

                  <div className="border-b border-white/[0.06] bg-zinc-950 px-5 py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-100">
                        {activeDemo.title} ·{' '}
                        <span className="font-normal text-zinc-300">
                          {activeDemo.highlight}
                        </span>
                      </p>
                      <p className="text-xs text-zinc-400 truncate mt-0.5">
                        {activeDemo.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {activeDemo.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative h-[520px] bg-zinc-950">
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
                      key={activeDemo.url}
                      src={activeDemo.url}
                      title={activeDemo.title}
                      onLoad={() => setLoadedUrl(activeDemo.url ?? null)}
                      className="w-full h-full bg-white"
                      allowFullScreen
                      loading="lazy"
                    />

                    {timedOutUrl === activeDemo.url && loadedUrl !== activeDemo.url && (
                      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-zinc-950/95 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur-md">
                        <span>Preview is taking longer or blocked by host.</span>
                        <a
                          href={activeDemo.url}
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
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal for Full-Resolution Screenshot Inspection */}
      {lightboxProject?.imageSrc && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} preview`}
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative w-full max-w-6xl rounded-2xl border border-white/15 bg-zinc-950 p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-2 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                  {lightboxProject.title}
                </h3>
                <p className="font-mono text-xs text-sky-400">
                  {lightboxProject.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close preview"
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Close (Esc)
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
              <Image
                src={lightboxProject.imageSrc}
                alt={lightboxProject.imageAlt ?? lightboxProject.title}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project;
