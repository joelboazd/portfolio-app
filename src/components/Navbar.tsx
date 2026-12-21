'use client';

import { Menu, MessageCircle, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { navLinks, profile, WHATSAPP_HIRING_URL } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useGSAP(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      );
    });

    return () => mm.revert();
  });

  return (
    <nav
      aria-label="Primary navigation"
      className="no-print fixed inset-x-0 top-0 z-50 border-b border-border-brand bg-bg-secondary/95 backdrop-blur-xl"
    >
      <div className="site-container flex items-center justify-between py-3">
        <a
          href="#home"
          onClick={closeMenu}
          className="font-heading text-xl font-bold tracking-tight text-text-primary no-underline"
        >
          {profile.brand}
          <span className="text-accent">{profile.brandSuffix}</span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-brand bg-bg-primary/60 text-text-primary transition hover:border-accent hover:text-accent lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-[0.95rem] font-medium transition-colors ${
                  isActive ? 'text-accent' : 'text-text-secondary hover:text-accent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-glass cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold"
          >
            Resume
          </button>
          <a
            href={WHATSAPP_HIRING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Hire Me on WhatsApp
          </a>
        </div>
      </div>

      {/* GSAP Scroll Progress Bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent"
      />

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border-brand bg-bg-secondary px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-2 py-1.5 text-base font-medium transition-colors ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenResume();
              }}
              className="btn-glass mt-1 cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
            >
              Resume
            </button>
            <a
              href={WHATSAPP_HIRING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn-whatsapp inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Hire Me on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
