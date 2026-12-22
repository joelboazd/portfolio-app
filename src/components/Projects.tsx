'use client';

import { ArrowUpRight, Smartphone } from 'lucide-react';
import { useRef, useState } from 'react';
import { projectFilters, projects, type ProjectItem } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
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
    <article
      data-project-card
      className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex items-center justify-between border-b border-border-brand bg-bg-primary px-4 py-3.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <span className="rounded-md border border-border-brand bg-bg-secondary px-2.5 py-0.5 font-mono text-xs text-text-secondary">
          {project.domain}
        </span>
      </div>

      {project.isAppShowcase ? (
        <div className="flex h-[185px] items-center justify-center border-b border-border-brand bg-bg-primary px-4 text-center">
          <div>
            <Smartphone className="mx-auto mb-2 h-10 w-10 text-accent" aria-hidden="true" />
            <span className="text-sm font-semibold text-text-secondary">
              {project.appShowcaseLabel}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative h-[185px] overflow-hidden border-b border-border-brand bg-bg-primary">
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
        <h3 className="mb-2 text-lg font-bold text-text-primary">{project.title}</h3>
        <p className="mb-4 flex-1 text-justify text-sm text-text-secondary">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-accent/30 bg-accent/12 px-2.5 py-1 text-xs font-medium text-accent"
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
    </article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'wordpress' | 'app'>('all');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-project-card]',
          { opacity: 0, y: 18, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });

      return () => mm.revert();
    },
    { dependencies: [activeFilter], scope: gridRef }
  );

  return (
    <section id="projects" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-text inline-block text-accent">
                Selected Work
              </span>
              <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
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
                        ? 'border-accent bg-accent font-semibold text-accent-contrast'
                        : 'border-border-brand bg-bg-secondary font-medium text-text-secondary hover:border-accent hover:bg-accent hover:font-semibold hover:text-accent-contrast'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mb-4 text-sm text-text-secondary" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>

          <div
            ref={gridRef}
            data-projects-grid
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
