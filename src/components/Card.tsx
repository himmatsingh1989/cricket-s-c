import React from 'react';
import { View, type ViewProps } from 'react-native';
import { colors } from '../theme/colors';
import { radius, shadow, spacing } from '../theme/spacing';

interface CardProps extends ViewProps {
  padded?: boolean;
  tone?: 'surface' | 'accent' | 'dark' | 'successTint' | 'warningTint' | 'dangerTint';
}

const toneBg: Record<NonNullable<CardProps['tone']>, string> = {
  surface: colors.cardBg,
  accent: colors.accent,
  dark: colors.dark,
  successTint: colors.successTintBg,
  warningTint: colors.warningTintBg,
  dangerTint: colors.dangerTintBg,
};

export function Card({ padded = true, tone = 'surface', style, children, ...rest }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: toneBg[tone],
          borderRadius: radius.card,
          padding: padded ? spacing.cardPadding : 0,
          overflow: 'hidden',
        },
        tone === 'surface' ? shadow.card : null,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
