'use client';

import {
  Check,
  Copy,
  FileUser,
  LayoutGrid,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';
import { profile, stats, WHATSAPP_DIRECT_URL } from '@/data/portfolio';
import { buildSvgAvatar } from '@/lib/svgFallbacks';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface HeroProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ onOpenResume, onCopyEmail, emailCopied }: HeroProps) {
  const [avatarStep, setAvatarStep] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const avatarSrc =
    avatarStep === 'primary'
      ? profile.avatarUrl
      : avatarStep === 'fallback'
        ? profile.avatarFallbackUrl
        : buildSvgAvatar('JB');

  const handleAvatarError = () => {
    setAvatarStep((prev) => (prev === 'primary' ? 'fallback' : 'svg'));
  };

  return (
    <header
      id="home"
      className="no-print hero-backdrop hero-spacing relative z-[1] overflow-hidden"
    >
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-4 py-1.5 text-sm font-medium text-emerald-300">
              <span
                className="dot-pulse h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              {profile.availability}
            </div>

            <h1 className="mb-4 text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#f3f6fc]">
              Hi, I’m{' '}
              <span className="bg-gradient-to-br from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
              <br />
              {profile.role}
            </h1>

            <p className="mb-6 max-w-[640px] text-left text-[1.05rem] text-[#9aa7bd] sm:text-justify">
              {profile.heroSummary}
            </p>

            <div className="mb-6 flex flex-wrap gap-3">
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
                <div key={stat.label} className="glass-card rounded-2xl px-4 py-4 text-center">
                  <div className="text-[1.65rem] font-extrabold leading-tight text-sky-400">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-[#9aa7bd]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl px-6 py-8 text-center">
              <div className="profile-avatar-ring relative mx-auto mb-5 rounded-full bg-gradient-to-br from-sky-400 via-indigo-400 to-emerald-500 p-1 shadow-[0_0_36px_rgba(56,189,248,0.25)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarSrc}
                  onError={handleAvatarError}
                  alt={`${profile.name} — ${profile.role}`}
                  width={210}
                  height={210}
                  className="block h-full w-full rounded-full bg-[#121826] object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-sky-400 bg-[#0b0f17] text-sm font-bold text-sky-400 shadow-lg"
                >
                  &lt;/&gt;
                </span>
              </div>

              <h2 className="mb-1 text-2xl font-bold text-[#f3f6fc]">{profile.name}</h2>
              <p className="mb-5 text-sm font-semibold text-sky-400">
                {profile.role} • {profile.locationShort}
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
