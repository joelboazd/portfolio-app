'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from '@/data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const liveWordpressProjects = projects.filter((p) => p.category === 'wordpress');
  const allSkills = skillGroups.flatMap((g) => g.skills).join(', ');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-1050 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:static print:block print:bg-white print:p-0"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-resume flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border-brand bg-bg-secondary text-text-primary shadow-2xl"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-border-brand px-6 py-4">
              <h2 id="resume-modal-title" className="text-lg font-bold text-text-primary">
                Resume — {profile.name}
              </h2>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-brand bg-bg-primary text-text-primary transition hover:border-accent hover:text-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="mb-4">
                <h3 className="print-heading text-2xl font-bold text-accent">{profile.name}</h3>
                <p className="print-muted mt-1 text-sm text-text-secondary">
                  {profile.role} • {profile.locationShort}, India
                  <br />
                  {profile.email} | {profile.phones[0].display} | {profile.linkedinDisplay} |{' '}
                  {profile.githubDisplay}
                </p>
              </div>

              <hr className="my-4 border-border-brand" />

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Summary
                </h4>
                <p className="print-muted text-left text-sm text-text-secondary sm:text-justify">
                  {profile.resumeSummary}
                </p>
              </section>

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Experience
                </h4>
                <ul className="print-muted list-disc space-y-1 pl-5 text-sm text-text-secondary">
                  {experience.map((item) => (
                    <li key={`${item.company}-${item.period}`}>
                      <strong className="font-semibold text-text-primary print:text-slate-900">
                        {item.role}
                      </strong>{' '}
                      — {item.resumeLine}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Education
                </h4>
                <ul className="print-muted list-disc space-y-1 pl-5 text-sm text-text-secondary">
                  {education.map((edu) => (
                    <li key={edu.degree}>
                      <strong className="font-semibold text-text-primary print:text-slate-900">
                        {edu.degree}
                      </strong>{' '}
                      — {edu.institution} ({edu.period})
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Certifications &amp; Workshops
                </h4>
                <ul className="print-muted list-disc space-y-1 pl-5 text-sm text-text-secondary">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <strong className="font-semibold text-text-primary print:text-slate-900">
                        {cert.title}
                      </strong>{' '}
                      — {cert.resumeLine}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Live Projects
                </h4>
                <ul className="print-muted list-disc space-y-1 pl-5 text-sm text-text-secondary">
                  {liveWordpressProjects.map((project) => (
                    <li key={project.id}>
                      {project.title} — {project.domain}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-4">
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Skills
                </h4>
                <p className="print-muted text-sm text-text-secondary">{allSkills}.</p>
              </section>

              <section>
                <h4 className="print-heading mb-1.5 text-sm font-bold tracking-wide text-accent uppercase">
                  Languages
                </h4>
                <p className="print-muted mb-0 text-sm text-text-secondary">{profile.languages}</p>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
