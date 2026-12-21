'use client';

import { Award, BadgeCheck, Database, Globe, Search } from 'lucide-react';
import { useRef } from 'react';
import { certifications, education, experience, skillGroups } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import { Reveal } from './Reveal';

const skillIcons = {
  wordpress: Globe,
  seo: Search,
  backend: Database,
};

export function ExperienceAndSkills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-timeline-item]', {
          x: -20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-timeline-wrap]',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('[data-side-card]', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 84%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="experience" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Work Experience */}
            <div className="lg:col-span-7">
              <span className="eyebrow-text inline-block text-accent">
                Career Path
              </span>
              <h2 className="mt-1 mb-6 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
                Work Experience
              </h2>

              <div data-timeline-wrap className="glass-card rounded-2xl p-6 sm:p-10">
                {experience.map((item, idx) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    data-timeline-item
                    className={`relative border-l-2 border-border-brand pl-7 ${
                      idx === experience.length - 1 ? 'pb-0' : 'pb-8'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1 -left-1.75 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_4px_rgba(57,188,251,0.2)]"
                    />
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-text-primary">{item.role}</h3>
                      <span className="rounded-md border border-accent/25 bg-accent/12 px-2.5 py-1 text-xs font-semibold text-accent">
                        {item.period}
                      </span>
                    </div>
                    <div className="mb-2 text-sm font-semibold text-accent">
                      {item.company} • {item.location}
                    </div>
                    <p className="mb-0 text-justify text-sm text-text-secondary">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills, Education & Certifications */}
            <div id="skills" className="lg:col-span-5">
              <span className="eyebrow-text inline-block text-accent">
                Capabilities
              </span>
              <h2 className="mt-1 mb-6 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
                Technical Skills
              </h2>

              <div data-side-card className="glass-card mb-6 rounded-2xl p-6">
                {skillGroups.map((group, idx) => {
                  const Icon = skillIcons[group.id];
                  return (
                    <div key={group.id} className={idx > 0 ? 'mt-6' : ''}>
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-text-primary">
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-accent/30 bg-accent/12 px-2.5 py-1 text-xs font-medium text-accent"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div data-side-card className="glass-card mb-6 rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-text-primary">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.degree}>
                      <div className="font-semibold text-text-primary">{edu.degree}</div>
                      <div className="text-justify text-sm text-text-secondary">
                        {edu.institution} ({edu.period})
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div data-side-card className="glass-card rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-text-primary">
                  <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  Certifications &amp; Workshops
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert.title}>
                      <div className="font-semibold text-text-primary">{cert.title}</div>
                      <div className="text-justify text-sm text-text-secondary">
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
