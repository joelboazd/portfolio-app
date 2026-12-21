import { GraduationCap, Languages, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="glass-card rounded-2xl p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="eyebrow-text inline-block text-accent">
                  About Me
                </span>
                <h2 className="mt-1 mb-4 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
                  Practical Web Builds Focused on Speed, Structure &amp; Conversions
                </h2>
                <p className="mb-4 text-left text-text-secondary sm:text-justify">
                  Based in Kannur, Kerala, I currently work as a Website &amp; WordPress Developer
                  at <strong className="font-semibold text-text-primary">Rayans Creative</strong>,
                  handling end-to-end website creation, responsive customization, basic on-page SEO
                  setup, and ongoing maintenance.
                </p>
                <p className="mb-0 text-left text-text-secondary sm:text-justify">
                  Previously, I worked as a Website Developer at{' '}
                  <strong className="font-semibold text-text-primary">
                    Flymond International Group
                  </strong>{' '}
                  in Dammam, Saudi Arabia, and earlier developed cross-platform Android &amp; iOS
                  apps using Flutter at{' '}
                  <strong className="font-semibold text-text-primary">Voyo Technologies</strong> in
                  Kochi.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border-brand bg-bg-primary p-6">
                  <ul className="grid gap-4 text-[0.95rem] text-text-primary">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{profile.locationFull}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <GraduationCap
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{profile.degreeShort}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="break-all text-text-primary transition-colors hover:text-accent"
                      >
                        {profile.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {profile.phones.map((phone, idx) => (
                          <span key={phone.href} className="inline-flex items-center gap-2">
                            <a
                              href={phone.href}
                              className="whitespace-nowrap text-text-primary transition-colors hover:text-accent"
                            >
                              {phone.display}
                            </a>
                            {idx < profile.phones.length - 1 ? (
                              <span aria-hidden="true" className="text-text-secondary">
                                |
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Languages
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{profile.languages}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
