'use client';

import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks, profile, WHATSAPP_HIRING_URL } from '@/data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      aria-label="Primary navigation"
      className="no-print fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#0b0f17]/85 backdrop-blur-xl"
    >
      <div className="site-container flex items-center justify-between py-3">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-extrabold tracking-tight text-[#f3f6fc] no-underline"
        >
          {profile.brand}
          <span className="text-sky-400">{profile.brandSuffix}</span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#f3f6fc] transition hover:bg-white/[0.09] lg:hidden"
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
                  isActive ? 'text-sky-400' : 'text-[#9aa7bd] hover:text-sky-400'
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

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.08] bg-[#0b0f17]/95 px-4 py-4 backdrop-blur-xl lg:hidden"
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
                    isActive ? 'text-sky-400' : 'text-[#9aa7bd] hover:text-sky-400'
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
