import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { PressableScale } from './PressableScale';
import { UIText } from './Text';

type Variant = 'accent' | 'dark' | 'outline' | 'disabled';

interface PrimaryButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantStyle: Record<Variant, { bg: string; fg: string; border?: string }> = {
  accent: { bg: colors.accent, fg: colors.white },
  dark: { bg: colors.dark, fg: colors.white },
  outline: { bg: 'transparent', fg: colors.textPrimary, border: colors.borderStrong },
  disabled: { bg: colors.neutralFill1, fg: colors.textSecondary },
};

export function PrimaryButton({ label, onPress, variant = 'accent', loading, fullWidth = true }: PrimaryButtonProps) {
  const v = variantStyle[variant];
  const disabled = variant === 'disabled' || loading;
  return (
    <PressableScale onPress={disabled ? undefined : onPress} disabled={disabled}>
      <View
        style={{
          backgroundColor: v.bg,
          borderWidth: v.border ? 1.5 : 0,
          borderColor: v.border,
          borderRadius: radius.button,
          paddingVertical: 17,
          paddingHorizontal: spacing.xl,
          alignItems: 'center',
          justifyContent: 'center',
          width: fullWidth ? '100%' : undefined,
          flexDirection: 'row',
          gap: spacing.sm,
        }}
      >
        {loading ? <ActivityIndicator color={v.fg} /> : <UIText weight="semibold" size={15} color={v.fg}>{label}</UIText>}
      </View>
    </PressableScale>
  );
}
