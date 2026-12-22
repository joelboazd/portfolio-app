'use client';

import { Check, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  palettes,
  PALETTE_STORAGE_KEY,
  type PaletteId,
} from '@/data/palettes';

export function applyPalette(id: PaletteId) {
  const chosen = palettes.find((p) => p.id === id) ?? palettes[0];
  document.documentElement.setAttribute('data-theme', chosen.id);

  try {
    localStorage.setItem(PALETTE_STORAGE_KEY, chosen.id);
  } catch {
    // Ignore storage errors (private browsing / restricted storage)
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', chosen.base);
  }
}

interface ThemeSwitcherProps {
  active: PaletteId;
  onSelect: (id: PaletteId) => void;
}

export function ThemeSwitcher({ active, onSelect }: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (id: PaletteId) => {
    onSelect(id);
    setOpen(false);
  };

  const currentPalette = palettes.find((p) => p.id === active) ?? palettes[0];

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Change color palette (current: ${currentPalette.name})`}
        title={`Theme: ${currentPalette.name}`}
        className="btn-glass inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2.5 text-sm font-semibold sm:px-3"
      >
        <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full border border-border-brand"
          style={{ backgroundColor: currentPalette.accent }}
        />
        <span className="hidden xl:inline">Theme</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Color palettes"
          className="absolute right-0 mt-2 w-60 rounded-2xl border border-border-brand bg-bg-secondary p-2 shadow-2xl"
        >
          <div className="px-3 pt-1.5 pb-2 text-[0.7rem] font-bold tracking-widest text-text-secondary uppercase">
            Color Palette
          </div>
          <div className="space-y-1">
            {palettes.map((palette) => {
              const isSelected = palette.id === active;
              return (
                <button
                  key={palette.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(palette.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'bg-accent/15 text-text-primary'
                      : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center -space-x-1" aria-hidden="true">
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: palette.base }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: palette.surface }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </span>
                    <div>
                      <div className="text-sm font-semibold leading-tight text-text-primary">
                        {palette.name}
                      </div>
                      <div className="text-[0.7rem] text-text-secondary">{palette.subtitle}</div>
                    </div>
                  </div>
                  {isSelected && <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
