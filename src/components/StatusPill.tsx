import React from 'react';
import { View } from 'react-native';
import { radius } from '../theme/spacing';
import { MonoText } from './Text';

interface StatusPillProps {
  label: string;
  color: string;
  backgroundColor: string;
  size?: 'sm' | 'md';
}

export function StatusPill({ label, color, backgroundColor, size = 'md' }: StatusPillProps) {
  return (
    <View
      style={{
        backgroundColor,
        borderRadius: radius.pill,
        paddingHorizontal: size === 'md' ? 10 : 8,
        paddingVertical: size === 'md' ? 5 : 3,
        alignSelf: 'flex-start',
      }}
    >
      <MonoText weight="medium" size={size === 'md' ? 11 : 10} color={color}>
        {label}
      </MonoText>
    </View>
  );
}
