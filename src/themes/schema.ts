export type ColorMode = 'light' | 'dark' | 'system';

export type VisualThemeId =
  | 'moon-garden'
  | 'classic-paper'
  | 'tech-mist'
  | 'forest-calm'
  | 'minimal-paper';

export type MotionLevel = 'calm' | 'standard' | 'immersive';

export interface ThemeTokenGroup {
  bg: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  accent: string;
  accent2: string;
  warm: string;
  green: string;
  paper: string;
  paperLine: string;
  moon: string;
  tech: string;
  jade: string;
  gold: string;
  atmosphereOpacity: string;
  gridOpacity: string;
  cardBlur: string;
  cardShadow: string;
  heroPattern: string;
  introSymbol: string;
}

export interface ThemePack {
  id: VisualThemeId;
  label: string;
  shortLabel: string;
  description: string;
  recommendedMotion: MotionLevel;
  tags: string[];
  cssSelector: `[data-theme='${VisualThemeId}']`;
  darkCssSelector: `.dark[data-theme='${VisualThemeId}']`;
  tokens: {
    light: ThemeTokenGroup;
    dark: ThemeTokenGroup;
  };
}

export const requiredThemeTokenKeys: (keyof ThemeTokenGroup)[] = [
  'bg',
  'surface',
  'surfaceMuted',
  'text',
  'textMuted',
  'accent',
  'accent2',
  'warm',
  'green',
  'paper',
  'paperLine',
  'moon',
  'tech',
  'jade',
  'gold',
  'atmosphereOpacity',
  'gridOpacity',
  'cardBlur',
  'cardShadow',
  'heroPattern',
  'introSymbol',
];

export function defineThemePack<T extends ThemePack>(pack: T) {
  return pack;
}
