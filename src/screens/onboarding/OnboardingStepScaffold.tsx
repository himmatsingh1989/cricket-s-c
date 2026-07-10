import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../components/PressableScale';
import { SegmentedProgress } from '../../components/ProgressBar';
import { MonoText, UIText } from '../../components/Text';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

interface OnboardingStepScaffoldProps {
  stepNumber: number; // 1-5
  onBack: () => void;
  children: React.ReactNode;
  footer: React.ReactNode;
}

const TOTAL_STEPS = 5;

export function OnboardingStepScaffold({ stepNumber, onBack, children, footer }: OnboardingStepScaffoldProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ paddingHorizontal: spacing.xxl, paddingTop: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <PressableScale onPress={onBack}>
            <UIText size={18} color={colors.textSecondary} style={{ width: 20 }}>←</UIText>
          </PressableScale>
          <SegmentedProgress segments={TOTAL_STEPS} filled={stepNumber} />
          <MonoText size={11} color={colors.textSecondaryLight}>{stepNumber} / {TOTAL_STEPS}</MonoText>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.xxl, paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      <View style={{ paddingHorizontal: spacing.xxl, paddingBottom: 24, paddingTop: 12 }}>{footer}</View>
    </SafeAreaView>
  );
}
