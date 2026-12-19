import { Award, BadgeCheck, Database, Globe, Search } from 'lucide-react';
import { certifications, education, experience, skillGroups } from '@/data/portfolio';
import { Reveal } from './Reveal';

const skillIcons = {
  wordpress: Globe,
  seo: Search,
  backend: Database,
};

export function ExperienceAndSkills() {
  return (
    <section id="experience" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Work Experience */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.1em] text-sky-400 uppercase">
                Career Path
              </span>
              <h2 className="mt-1 mb-6 text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] text-[#f3f6fc]">
                Work Experience
              </h2>

              <div className="glass-card rounded-2xl p-6 sm:p-10">
                {experience.map((item, idx) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    className={`relative border-l-2 border-sky-400/30 pl-7 ${
                      idx === experience.length - 1 ? 'pb-0' : 'pb-8'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1 -left-[7px] h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_0_4px_rgba(56,189,248,0.18)]"
                    />
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#f3f6fc]">{item.role}</h3>
                      <span className="rounded-md bg-sky-400/10 px-2.5 py-1 text-xs font-semibold text-sky-400">
                        {item.period}
                      </span>
                    </div>
                    <div className="mb-2 text-sm font-semibold text-sky-400">
                      {item.company} • {item.location}
                    </div>
                    <p className="mb-0 text-left text-sm text-[#9aa7bd] sm:text-justify">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills, Education & Certifications */}
            <div id="skills" className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.1em] text-sky-400 uppercase">
                Capabilities
              </span>
              <h2 className="mt-1 mb-6 text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] text-[#f3f6fc]">
                Technical Skills
              </h2>

              <div className="glass-card mb-6 rounded-2xl p-6">
                {skillGroups.map((group, idx) => {
                  const Icon = skillIcons[group.id];
                  return (
                    <div key={group.id} className={idx > 0 ? 'mt-6' : ''}>
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                        <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-sky-400/25 bg-sky-400/12 px-2.5 py-1 text-xs font-medium text-sky-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="glass-card mb-6 rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                  <Award className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.degree}>
                      <div className="font-semibold text-[#f3f6fc]">{edu.degree}</div>
                      <div className="text-sm text-[#9aa7bd]">
                        {edu.institution} ({edu.period})
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                  <BadgeCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Certifications &amp; Workshops
                </h3>
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert.title}>
                      <div className="font-semibold text-[#f3f6fc]">{cert.title}</div>
                      <div className="text-sm text-[#9aa7bd]">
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
