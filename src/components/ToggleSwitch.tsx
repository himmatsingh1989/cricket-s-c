import React from 'react';
import { Switch } from 'react-native';
import { colors } from '../theme/colors';

interface ToggleSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function ToggleSwitch({ value, onValueChange }: ToggleSwitchProps) {
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: colors.neutralFill1, true: colors.accent }}
      thumbColor={colors.white}
      ios_backgroundColor={colors.neutralFill1}
    />
  );
}
