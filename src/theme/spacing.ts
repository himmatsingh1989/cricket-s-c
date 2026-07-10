export const radius = {
  card: 20, // 16-22px range
  button: 16, // 14-18px, pill-ish
  pill: 999,
  squircle: 12, // icon tiles
} as const;

export const spacing = {
  screenH: 22, // screen horizontal padding, 22-24px
  cardPadding: 18, // card internal padding, ~15-22px
  stackGap: 12, // gaps between stacked cards, 10-14px
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
} as const;

// Motion constants from README "Motion" section.
export const motion = {
  pressScale: 0.97,
  pressDurationMs: 120,
  transitionDurationMs: 150,
} as const;
