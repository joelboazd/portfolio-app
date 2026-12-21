'use client';

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile, WHATSAPP_HIRING_URL } from '@/data/portfolio';
import { supabase } from '@/lib/supabase';
import { Reveal } from './Reveal';

const SERVICE_OPTIONS = [
  'WordPress Website',
  'On-Page / Local SEO',
  'React / Next.js Web App',
  'Website Maintenance',
  'Full-Time / Remote Role',
  'Other',
];

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function ContactCta() {
  const primaryPhone = profile.phones[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore bots filling hidden honeypot field
    if (honeypot.trim().length > 0) {
      setStatus('success');
      setFeedback('Thanks! Your inquiry has been received.');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus('error');
      setFeedback('Please enter a short message (at least 10 characters).');
      return;
    }
    if (!supabase) {
      setStatus('error');
      setFeedback('Contact form is temporarily unavailable. Please message me on WhatsApp or email.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const { error } = await supabase.from('contact_inquiries').insert({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone || null,
      service: service || null,
      message: trimmedMessage,
      source: 'portfolio',
    });

    if (error) {
      setStatus('error');
      setFeedback('Could not send your inquiry right now. Please try WhatsApp or email instead.');
      return;
    }

    setStatus('success');
    setFeedback('Thank you! Your inquiry has been saved. I will get back to you soon.');
    setName('');
    setEmail('');
    setPhone('');
    setService(SERVICE_OPTIONS[0]);
    setMessage('');
  };

  return (
    <section id="contact" className="no-print section-spacing">
      <div className="site-container">
        <Reveal>
          <div className="cta-card-pad rounded-[20px] border border-border-brand bg-bg-secondary shadow-[0_0_48px_rgba(57,188,251,0.08)]">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Direct Hire CTA */}
              <div className="text-center lg:col-span-5 lg:text-left">
                <span className="eyebrow-text inline-block text-accent">
                  Hire Me
                </span>
                <h2 className="mt-2 mb-3 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary">
                  Looking to Hire a Web WordPress Developer?
                </h2>
                <p className="mx-auto mb-6 max-w-155 text-justify text-text-secondary lg:mx-0">
                  Available for full-time roles, remote positions, and freelance WordPress or frontend
                  web projects. Send an inquiry here or message me directly on WhatsApp or email.
                </p>

                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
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

              {/* Right: Supabase Inquiry Form */}
              <div className="rounded-2xl border border-border-brand bg-bg-primary p-5 sm:p-6 lg:col-span-7">
                <h3 className="mb-1 text-lg font-bold text-text-primary">Send a Quick Inquiry</h3>
                <p className="mb-5 text-justify text-sm text-text-secondary">
                  Share your project details or job opportunity and I will respond promptly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot field for basic spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company-website">Company Website</label>
                    <input
                      id="contact-company-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-text-primary uppercase"
                      >
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-[10px] border border-border-brand bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-text-primary uppercase"
                      >
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-[10px] border border-border-brand bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-text-primary uppercase"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        maxLength={40}
                        autoComplete="tel"
                        placeholder="+91-XXXXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-[10px] border border-border-brand bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-text-primary uppercase"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inquiry-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-[10px] border border-border-brand bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-bg-secondary text-text-primary">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-text-primary uppercase"
                    >
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      maxLength={3000}
                      placeholder="Tell me about your website, SEO goals, or role..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-y rounded-[10px] border border-border-brand bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                    />
                  </div>

                  {status === 'success' && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-[10px] border border-emerald-500/35 bg-emerald-500/12 px-3.5 py-2.5 text-sm text-emerald-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feedback}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-[10px] border border-red-500/35 bg-red-500/12 px-3.5 py-2.5 text-sm text-red-300"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feedback}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-accent inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
