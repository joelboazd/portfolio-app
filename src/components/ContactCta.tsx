import { Mail, MessageCircle, Phone } from 'lucide-react';
import { profile, WHATSAPP_HIRING_URL } from '@/data/portfolio';
import { Reveal } from './Reveal';

export function ContactCta() {
  const primaryPhone = profile.phones[0];

  return (
    <section id="contact" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="cta-card-pad rounded-[20px] border border-border-brand bg-bg-secondary text-center shadow-[0_0_48px_rgba(57,188,251,0.08)]">
            <span className="eyebrow-text inline-block text-accent">
              Hire Me
            </span>
            <h2 className="mt-2 mb-3 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
              Looking to Hire a Web WordPress Developer?
            </h2>
            <p className="mx-auto mb-6 max-w-155 text-justify text-text-secondary sm:text-center">
              Available for full-time roles, remote positions, and freelance WordPress or frontend
              web projects. Message me directly on WhatsApp or email to get started.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_HIRING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Hire Me on WhatsApp
              </a>
              <a
                href={profile.emailHiringHref}
                className="btn-accent inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={primaryPhone.href}
                className="btn-glass inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {primaryPhone.display}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
