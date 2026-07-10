import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';
import { UIText } from './Text';

interface AvatarProps {
  initials: string;
  size?: number;
  shape?: 'circle' | 'squircle';
  bg?: string;
  color?: string;
}

export function Avatar({ initials, size = 42, shape = 'circle', bg = colors.neutralFill1, color = colors.textPrimary }: AvatarProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: shape === 'circle' ? size / 2 : radius.squircle,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <UIText weight="semibold" size={size * 0.34} color={color}>
        {initials}
      </UIText>
    </View>
  );
}
