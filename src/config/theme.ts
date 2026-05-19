import { colorModes, defaultThemeSettings, motionLevels, themeStorageKeys, visualThemes } from '../themes';

export const themeConfig = {
  defaultTheme: defaultThemeSettings.mode,
  storageKey: themeStorageKeys.mode,
  visualStorageKey: themeStorageKeys.visual,
  motionStorageKey: themeStorageKeys.motion,
  modes: colorModes.map((mode) => mode.id),
  visualThemes,
  motionLevels,
  defaults: defaultThemeSettings,
  accent: {
    name: 'moon-blue',
    label: '古月蓝',
    primary: '#4A6FA5',
    secondary: '#8B7CF6',
    warm: '#C8A96A',
    green: '#7A8F63',
  },
  radius: {
    card: '2rem',
    pill: '999px',
  },
} as const;

export type ThemeMode = typeof colorModes[number]['id'];
export type VisualThemeMode = typeof visualThemes[number]['id'];
export type MotionMode = typeof motionLevels[number]['id'];
