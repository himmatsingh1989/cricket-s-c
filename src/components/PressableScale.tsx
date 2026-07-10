import React, { useRef } from 'react';
import { Animated, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { motion } from '../theme/spacing';

interface PressableScaleProps extends Omit<PressableProps, 'children' | 'style'> {
  scaleTo?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

/** Generic press-scale wrapper matching README Motion: scale to .97-.98 on active, ~120ms. */
export function PressableScale({ scaleTo = motion.pressScale, style, children, ...rest }: PressableScaleProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) =>
    Animated.timing(scale, { toValue: value, duration: motion.pressDurationMs, useNativeDriver: true }).start();

  return (
    <Pressable
      onPressIn={(e) => {
        animateTo(scaleTo);
        rest.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        animateTo(1);
        rest.onPressOut?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[{ transform: [{ scale }] }, style]}>{children}</Animated.View>
    </Pressable>
  );
}
