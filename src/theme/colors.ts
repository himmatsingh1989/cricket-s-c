// Design tokens straight from design/README.md "Design System" section (Clean Light direction).
// Treat every value here as final — not a placeholder.
export const colors = {
  screenBg: '#f6f5f2',
  screenBgSecondary: '#e9e7e1',

  cardBg: '#ffffff',

  textPrimary: '#1a1a1a',
  textSecondary: 'rgba(0,0,0,0.5)',
  textSecondaryLight: 'rgba(0,0,0,0.45)',
  textSecondaryDark: 'rgba(0,0,0,0.55)',

  accent: '#d64530',
  accentTintBg: '#fdf3f1',

  success: '#1f9d55',
  successTintBg: '#e8f5ee',

  warning: '#c58a1a',
  warningChart: '#eab04a',
  warningTintBg: '#f7efe0',

  dangerTintBg: '#fbeeeb',

  neutralFill1: '#e2ded5',
  neutralFill2: '#eceae6',
  neutralFill3: '#f0eee9',

  border: '#efedea',
  borderStrong: '#e7e3db',

  dark: '#1a1a1a',
  white: '#ffffff',

  // coach message-thread "system" bubble accent (blue-grey, used for auto load alert + inbox load icon)
  infoText: '#3a7d8c',
  infoTintBg: '#eef1f3',
} as const;

export const riskTierColors = {
  red: { text: colors.accent, bg: colors.dangerTintBg },
  amber: { text: colors.warning, bg: colors.warningTintBg },
  green: { text: colors.success, bg: colors.successTintBg },
} as const;

export type RiskTier = keyof typeof riskTierColors;
