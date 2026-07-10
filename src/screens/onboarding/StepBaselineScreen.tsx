import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { Card } from '../../components/Card';
import { PressableScale } from '../../components/PressableScale';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MonoText, UIText } from '../../components/Text';
import type { OnboardingStackParamList } from '../../navigation/types';
import { useOnboardingStore } from '../../state/onboardingStore';
import { colors } from '../../theme/colors';
import type { Baseline } from '../../types';
import { OnboardingStepScaffold } from './OnboardingStepScaffold';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StepBaseline'>;

const BASELINE_META: { key: keyof Baseline; label: string; hint: string; unit: string; step: number; min: number; max: number; dp?: number }[] = [
  { key: 'cmj', label: 'Counter-movement jump', hint: 'vertical power', unit: 'cm', step: 0.5, min: 20, max: 60 },
  { key: 'sprint30m', label: '30m sprint', hint: 'linear speed', unit: 's', step: 0.01, min: 3.5, max: 6, dp: 2 },
  { key: 'yoyoIr1', label: 'Yo-Yo IR1', hint: 'aerobic capacity', unit: '', step: 0.1, min: 12, max: 23, dp: 1 },
];

function fmt(v: number, dp?: number) {
  return dp ? v.toFixed(dp) : (Math.round(v * 2) / 2).toString();
}

export function StepBaselineScreen({ navigation }: Props) {
  const baseline = useOnboardingStore((s) => s.baseline);
  const adjustBaseline = useOnboardingStore((s) => s.adjustBaseline);

  return (
    <OnboardingStepScaffold
      stepNumber={4}
      onBack={() => navigation.goBack()}
      footer={<PrimaryButton label="Review" onPress={() => navigation.navigate('StepSummary')} />}
    >
      <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>BASELINE · OPTIONAL</MonoText>
      <UIText weight="bold" size={27} style={{ marginTop: 5, marginBottom: 4, letterSpacing: -0.5 }}>
        Your starting{'\n'}numbers
      </UIText>
      <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 18 }}>
        We track progress against these. Adjust now or test later in the app.
      </UIText>

      <View style={{ gap: 10 }}>
        {BASELINE_META.map((b) => (
          <Card key={b.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <UIText weight="semibold" size={14}>{b.label}</UIText>
              <MonoText size={10.5} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>{b.hint}</MonoText>
            </View>
            <PressableScale onPress={() => adjustBaseline(b.key, -1, b.step, b.min, b.max)}>
              <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: colors.neutralFill3, alignItems: 'center', justifyContent: 'center' }}>
                <UIText weight="semibold" size={18} color="rgba(0,0,0,0.6)">−</UIText>
              </View>
            </PressableScale>
            <MonoText weight="semibold" size={17} style={{ width: 66, textAlign: 'center' }}>
              {fmt(baseline[b.key], b.dp)}
              <MonoText size={10} color={colors.textSecondaryLight}>{b.unit}</MonoText>
            </MonoText>
            <PressableScale onPress={() => adjustBaseline(b.key, 1, b.step, b.min, b.max)}>
              <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
                <UIText weight="semibold" size={18} color={colors.white}>+</UIText>
              </View>
            </PressableScale>
          </Card>
        ))}
      </View>
    </OnboardingStepScaffold>
  );
}
