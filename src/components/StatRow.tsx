import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme/colors';
import { MonoText, UIText } from './Text';

export interface StatItem {
  value: string;
  unit?: string;
  label: string;
  valueColor?: string;
}

interface StatRowProps {
  items: StatItem[];
  withTopBorder?: boolean;
  withDividers?: boolean;
}

export function StatRow({ items, withTopBorder, withDividers }: StatRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 14,
        marginTop: withTopBorder ? 20 : 0,
        paddingTop: withTopBorder ? 16 : 0,
        borderTopWidth: withTopBorder ? 1 : 0,
        borderTopColor: colors.border,
      }}
    >
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <View style={{ flex: 1, alignItems: withDividers ? 'center' : 'flex-start' }}>
            <MonoText weight="medium" size={17} color={item.valueColor ?? colors.textPrimary}>
              {item.value}
              {item.unit ? <MonoText size={11} color={colors.textSecondary}>{item.unit}</MonoText> : null}
            </MonoText>
            <UIText size={10.5} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>
              {item.label}
            </UIText>
          </View>
          {withDividers && i < items.length - 1 ? <View style={{ width: 1, backgroundColor: colors.border }} /> : null}
        </React.Fragment>
      ))}
    </View>
  );
}
