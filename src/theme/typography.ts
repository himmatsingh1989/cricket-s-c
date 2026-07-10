import { colors } from './colors';

// Space Grotesk = UI/display font. IBM Plex Mono = data/mono font (numbers, timers, tags, labels).
export const fontFamily = {
  display: 'SpaceGrotesk_400Regular',
  displayMedium: 'SpaceGrotesk_500Medium',
  displaySemiBold: 'SpaceGrotesk_600SemiBold',
  displayBold: 'SpaceGrotesk_700Bold',
  mono: 'IBMPlexMono_400Regular',
  monoMedium: 'IBMPlexMono_500Medium',
  monoSemiBold: 'IBMPlexMono_600SemiBold',
} as const;

// Scale used across the prototypes, named by role rather than raw px so screens read intent, not magic numbers.
export const fontSize = {
  heroNumber: 62, // Home readiness hero number
  displayXl: 40, // Load tab ACWR big number
  displayLg: 34, // Editorial-scale headline size still referenced by summary/complete headlines
  headerLg: 30, // Session Overview title
  headerMd: 27, // Active Exercise / step headlines
  screenTitle: 23, // "Morning, Arjun", tab screen titles
  body: 15,
  bodySmall: 13,
  caption: 12,
  label: 11,
  microLabel: 10,
} as const;

export const allCapsLabel = {
  fontFamily: fontFamily.monoMedium,
  fontSize: fontSize.label,
  letterSpacing: 0.06,
  color: colors.textSecondary,
  textTransform: 'uppercase' as const,
};

export const buttonText = {
  fontFamily: fontFamily.displaySemiBold,
  fontSize: fontSize.body,
};
