'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { projectFilters, projects, type ProjectItem } from '@/data/portfolio';
import { buildSvgPreview } from '@/lib/svgFallbacks';
import { Reveal } from './Reveal';

function ProjectCard({ project }: { project: ProjectItem }) {
  const [imgStep, setImgStep] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const thumbnailSrc =
    imgStep === 'primary'
      ? project.previewUrl
      : imgStep === 'fallback'
        ? project.fallbackPreviewUrl
        : buildSvgPreview(project.domain);

  const handleImgError = () => {
    setImgStep((prev) => {
      if (prev === 'primary' && project.fallbackPreviewUrl) return 'fallback';
      return 'svg';
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-br from-[#162033] to-[#0f172a] px-4 py-3.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <span className="rounded-md bg-white/[0.05] px-2.5 py-0.5 font-mono text-xs text-[#9aa7bd]">
          {project.domain}
        </span>
      </div>

      {project.isAppShowcase ? (
        <div className="flex h-[185px] items-center justify-center border-b border-white/[0.08] bg-gradient-to-br from-[#0f172a] to-[#1e293b] px-4 text-center">
          <div>
            <Smartphone className="mx-auto mb-2 h-10 w-10 text-sky-400" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#9aa7bd]">
              {project.appShowcaseLabel}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative h-[185px] overflow-hidden border-b border-white/[0.08] bg-[#0d1320]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbnailSrc}
            onError={handleImgError}
            alt={`${project.title} Website Preview`}
            loading="lazy"
            className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-bold text-[#f3f6fc]">{project.title}</h3>
        <p className="mb-4 flex-1 text-left text-sm text-[#9aa7bd] sm:text-justify">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-sky-400/25 bg-sky-400/12 px-2.5 py-1 text-xs font-medium text-sky-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
        >
          {project.ctaLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'wordpress' | 'app'>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.1em] text-sky-400 uppercase">
                Selected Work
              </span>
              <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] text-[#f3f6fc]">
                Live Websites &amp; Applications
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectFilters.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm transition-all ${
                      isActive
                        ? 'border-sky-400 bg-sky-400 font-semibold text-[#06101d]'
                        : 'border-white/[0.08] bg-white/[0.04] font-medium text-[#9aa7bd] hover:border-sky-400 hover:bg-sky-400 hover:font-semibold hover:text-[#06101d]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mb-4 text-sm text-[#9aa7bd]" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>

          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
