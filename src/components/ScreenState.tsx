import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../theme/colors';
import { UIText } from './Text';

export function LoadingState() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={colors.accent} />
    </View>
  );
}

export function ErrorState({ message = 'Something went wrong.' }: { message?: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <UIText color={colors.textSecondary} style={{ textAlign: 'center' }}>{message}</UIText>
    </View>
  );
}
