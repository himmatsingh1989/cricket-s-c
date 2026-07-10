import React from 'react';
import { Text as RNText, type TextProps } from 'react-native';
import { colors } from '../theme/colors';
import { fontFamily } from '../theme/typography';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';

const displayWeightMap: Record<Weight, string> = {
  regular: fontFamily.display,
  medium: fontFamily.displayMedium,
  semibold: fontFamily.displaySemiBold,
  bold: fontFamily.displayBold,
};

const monoWeightMap: Record<Weight, string> = {
  regular: fontFamily.mono,
  medium: fontFamily.monoMedium,
  semibold: fontFamily.monoSemiBold,
  bold: fontFamily.monoSemiBold,
};

interface UITextProps extends TextProps {
  weight?: Weight;
  size?: number;
  color?: string;
  letterSpacing?: number;
}

export function UIText({ weight = 'regular', size = 15, color = colors.textPrimary, letterSpacing, style, ...rest }: UITextProps) {
  return (
    <RNText
      style={[{ fontFamily: displayWeightMap[weight], fontSize: size, color, letterSpacing }, style]}
      {...rest}
    />
  );
}

export function MonoText({ weight = 'regular', size = 13, color = colors.textPrimary, letterSpacing, style, ...rest }: UITextProps) {
  return (
    <RNText
      style={[{ fontFamily: monoWeightMap[weight], fontSize: size, color, letterSpacing }, style]}
      {...rest}
    />
  );
}

export function AllCapsLabel({ children, color = colors.textSecondary, size = 11, style, ...rest }: UITextProps) {
  return (
    <MonoText
      weight="medium"
      size={size}
      color={color}
      letterSpacing={0.06}
      style={[{ textTransform: 'uppercase' }, style]}
      {...rest}
    >
      {children}
    </MonoText>
  );
}
