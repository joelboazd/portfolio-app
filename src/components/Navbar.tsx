'use client';

import { ArrowRight, FileUser, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DEFAULT_PALETTE, palettes, type PaletteId } from '@/data/palettes';
import { navLinks, profile, WHATSAPP_HIRING_URL } from '@/data/portfolio';
import { gsap, useGSAP } from '@/lib/gsap';
import { applyPalette, ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

const mobileMenuLinks = [
  { href: '#home', label: 'Home' },
  ...navLinks,
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePalette, setActivePalette] = useState<PaletteId>(DEFAULT_PALETTE);
  const progressRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileBackdropRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') as PaletteId | null;
    if (current && palettes.some((p) => p.id === current)) {
      setActivePalette(current);
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  const handleSelectPalette = (id: PaletteId) => {
    setActivePalette(id);
    applyPalette(id);
  };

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

  useGSAP(
    () => {
      if (!menuOpen || !mobilePanelRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (mobileBackdropRef.current) {
          gsap.fromTo(
            mobileBackdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
          );
        }

        gsap.fromTo(
          mobilePanelRef.current,
          { opacity: 0, y: -14, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '[data-mobile-item]',
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.32,
            stagger: 0.045,
            delay: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });

      return () => mm.revert();
    },
    { dependencies: [menuOpen] }
  );

  const currentMobileActive = activeSection || '#home';

  return (
    <>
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

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSwitcher active={activePalette} onSelect={handleSelectPalette} />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border-brand bg-bg-primary/60 text-text-primary transition hover:border-accent hover:text-accent"
            >
              <span
                aria-hidden="true"
                className="hamburger-line"
                style={{
                  top: menuOpen ? '18px' : '12px',
                  transform: menuOpen ? 'rotate(45deg)' : 'none',
                }}
              />
              <span
                aria-hidden="true"
                className="hamburger-line"
                style={{
                  top: '18px',
                  opacity: menuOpen ? 0 : 1,
                  transform: menuOpen ? 'scaleX(0.4)' : 'none',
                }}
              />
              <span
                aria-hidden="true"
                className="hamburger-line"
                style={{
                  top: menuOpen ? '18px' : '24px',
                  transform: menuOpen ? 'rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>

          <div className="hidden items-center gap-5 lg:flex">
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
            <ThemeSwitcher active={activePalette} onSelect={handleSelectPalette} />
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
      </nav>

      {/* Floating Glassmorphism Mobile Menu */}
      {menuOpen && (
        <div className="no-print fixed inset-0 z-40 lg:hidden">
          <div
            ref={mobileBackdropRef}
            onClick={closeMenu}
            aria-hidden="true"
            className="absolute inset-0 bg-black/35 backdrop-blur-xs"
          />

          <div className="site-container relative pt-20 pb-6">
            <div
              id="mobile-nav"
              ref={mobilePanelRef}
              role="dialog"
              aria-label="Mobile navigation menu"
              className="glass-menu-panel mx-auto max-h-[calc(100vh-6rem)] max-w-md overflow-y-auto rounded-[22px] p-3.5 sm:p-4"
            >
              <div className="flex flex-col gap-2.5">
                {mobileMenuLinks.map((link) => {
                  const isActive = currentMobileActive === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      data-mobile-item
                      onClick={closeMenu}
                      className={`glass-menu-item group flex items-center justify-between rounded-2xl px-4 py-3.5 text-[0.98rem] font-semibold no-underline ${
                        isActive ? 'glass-menu-item-active' : ''
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div data-mobile-item className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    onOpenResume();
                  }}
                  className="glass-menu-item inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-sm font-semibold"
                >
                  <FileUser className="h-4 w-4 text-accent" aria-hidden="true" />
                  Resume
                </button>
                <a
                  href={WHATSAPP_HIRING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="btn-whatsapp inline-flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              <div
                data-mobile-item
                className="mt-4 border-t border-border-brand/70 pt-3.5 pb-1 text-center text-[0.68rem] font-bold tracking-[0.14em] text-accent uppercase"
              >
                WordPress • On-Page SEO • React &amp; Next.js
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
