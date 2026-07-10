import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme/colors';

interface ProgressBarProps {
  pct: number; // 0-100
  color?: string;
  trackColor?: string;
  height?: number;
}

export function ProgressBar({ pct, color = colors.accent, trackColor = colors.neutralFill2, height = 5 }: ProgressBarProps) {
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: trackColor, overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', backgroundColor: color, borderRadius: height / 2 }} />
    </View>
  );
}

interface SegmentedProgressProps {
  segments: number;
  filled: number;
  color?: string;
  trackColor?: string;
}

/** The 5-segment onboarding progress bar. */
export function SegmentedProgress({ segments, filled, color = colors.accent, trackColor = colors.neutralFill1 }: SegmentedProgressProps) {
  return (
    <View style={{ flex: 1, flexDirection: 'row', gap: 6 }}>
      {Array.from({ length: segments }).map((_, i) => (
        <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i < filled ? color : trackColor }} />
      ))}
    </View>
  );
}
