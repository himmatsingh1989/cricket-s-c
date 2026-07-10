import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme/colors';

export interface MiniBar {
  pct: number; // 0-100 relative height
  color?: string;
}

interface MiniBarChartProps {
  bars: MiniBar[];
  height?: number;
  gap?: number;
  defaultColor?: string;
  barRadius?: number;
}

export function MiniBarChart({ bars, height = 20, gap = 3, defaultColor = colors.neutralFill1, barRadius = 2 }: MiniBarChartProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', height, gap }}>
      {bars.map((b, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: `${Math.max(4, Math.min(100, b.pct))}%`,
            backgroundColor: b.color ?? defaultColor,
            borderRadius: barRadius,
          }}
        />
      ))}
    </View>
  );
}
