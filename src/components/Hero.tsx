'use client';

import {
  Check,
  Copy,
  FileUser,
  LayoutGrid,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { profile, stats, WHATSAPP_DIRECT_URL } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import { buildSvgAvatar } from '@/lib/svgFallbacks';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface HeroProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ onOpenResume, onCopyEmail, emailCopied }: HeroProps) {
  const [avatarStep, setAvatarStep] = useState<'primary' | 'fallback' | 'svg'>('primary');
  const heroRef = useRef<HTMLElement>(null);

  const avatarSrc =
    avatarStep === 'primary'
      ? profile.avatarUrl
      : avatarStep === 'fallback'
        ? profile.avatarFallbackUrl
        : buildSvgAvatar('JB');

  const handleAvatarError = () => {
    setAvatarStep((prev) => (prev === 'primary' ? 'fallback' : 'svg'));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
        });

        tl.from('[data-hero="badge"]', { y: 16, opacity: 0, duration: 0.45 })
          .from('[data-hero="title"]', { y: 26, opacity: 0, duration: 0.6 }, '-=0.25')
          .from('[data-hero="desc"]', { y: 20, opacity: 0, duration: 0.5 }, '-=0.32')
          .from('[data-hero="cta"] > *', { y: 16, opacity: 0, duration: 0.42, stagger: 0.06 }, '-=0.28')
          .from('[data-hero="stat"]', { y: 18, opacity: 0, duration: 0.45, stagger: 0.07 }, '-=0.22')
          .from('[data-hero="profile"]', { y: 24, scale: 0.96, opacity: 0, duration: 0.65 }, '-=0.75');

        gsap.to('[data-hero="ring"]', {
          y: -8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <header
      ref={heroRef}
      id="home"
      className="no-print hero-backdrop hero-spacing relative z-1 overflow-hidden"
    >
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              data-hero="badge"
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-4 py-1.5 text-sm font-medium text-emerald-300"
            >
              <span
                className="dot-pulse h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              {profile.availability}
            </div>

            <h1 data-hero="title" className="hero-heading mb-4 text-text-primary">
              Hi, I’m{' '}
              <span className="text-accent">
                {profile.name}
              </span>
              <br />
              {profile.roleDisplay}
            </h1>

            <p
              data-hero="desc"
              className="hero-description mb-6 max-w-160 text-justify text-text-secondary"
            >
              {profile.heroSummary}
            </p>

            <div data-hero="cta" className="mb-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="btn-accent inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                View Live Projects
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-glass inline-flex cursor-pointer items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <FileUser className="h-4 w-4" aria-hidden="true" />
                View / Print Resume
              </button>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold sm:text-[0.95rem]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  data-hero="stat"
                  className="glass-card rounded-2xl px-4 py-4 text-center"
                >
                  <div className="font-heading text-[1.65rem] font-bold leading-tight text-accent">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div data-hero="profile" className="glass-card rounded-2xl px-6 py-8 text-center">
              <div
                data-hero="ring"
                className="profile-avatar-ring relative mx-auto mb-5 rounded-full bg-linear-to-br from-accent to-accent-hover p-1 shadow-[0_0_36px_rgba(57,188,251,0.28)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarSrc}
                  onError={handleAvatarError}
                  alt={`${profile.name} — ${profile.role}`}
                  width={210}
                  height={210}
                  className="block h-full w-full rounded-full bg-bg-primary object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-bg-primary text-sm font-bold text-accent shadow-lg"
                >
                  &lt;/&gt;
                </span>
              </div>

              <h2 className="mb-1 text-2xl font-bold text-text-primary">{profile.name}</h2>
              <p className="mb-5 text-sm font-semibold text-accent">
                {profile.roleDisplay} • {profile.locationShort}
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                <a
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-glass inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  className="btn-glass inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-sm font-semibold"
                >
                  {emailCopied ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
