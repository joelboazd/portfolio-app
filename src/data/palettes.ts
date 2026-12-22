export type PaletteId = 'blue' | 'emerald' | 'violet' | 'amber' | 'light';

export interface PaletteOption {
  id: PaletteId;
  name: string;
  subtitle: string;
  base: string;
  surface: string;
  accent: string;
}

export const DEFAULT_PALETTE: PaletteId = 'blue';
export const PALETTE_STORAGE_KEY = 'portfolio-palette';

export const palettes: PaletteOption[] = [
  {
    id: 'blue',
    name: 'Electric Blue',
    subtitle: 'Default Brand',
    base: '#0C0F17',
    surface: '#171E2B',
    accent: '#39BCFB',
  },
  {
    id: 'emerald',
    name: 'Emerald Mint',
    subtitle: 'Dark Teal',
    base: '#08110E',
    surface: '#11201B',
    accent: '#2DD4BF',
  },
  {
    id: 'violet',
    name: 'Violet Cyber',
    subtitle: 'Creative Dark',
    base: '#0D0B16',
    surface: '#191529',
    accent: '#A78BFA',
  },
  {
    id: 'amber',
    name: 'Amber Gold',
    subtitle: 'Executive Dark',
    base: '#110E0A',
    surface: '#1D1811',
    accent: '#F59E0B',
  },
  {
    id: 'light',
    name: 'Daylight Slate',
    subtitle: 'Clean Light',
    base: '#F8FAFC',
    surface: '#FFFFFF',
    accent: '#0284C7',
  },
];
