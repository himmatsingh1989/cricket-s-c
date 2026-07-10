import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MonoText, UIText } from '../../components/Text';
import type { OnboardingStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../state/authStore';
import { useOnboardingStore } from '../../state/onboardingStore';
import { colors } from '../../theme/colors';
import { OnboardingStepScaffold } from './OnboardingStepScaffold';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StepSummary'>;

const ROLE_NAMES: Record<string, string> = { batter: 'Batter', seam: 'Seam bowler', spin: 'Spin bowler', allround: 'All-rounder', keeper: 'Wicket-keeper' };
const LEVEL_NAMES: Record<string, string> = { club: 'Club', state: 'State / First-class', intl: 'International' };
const FORMAT_NAMES: Record<string, string> = { t20: 'T20', odi: 'ODI', test: 'Multi-day' };
const GOAL_NAMES: Record<string, string> = {
  power: 'Pace & power', speed: 'Sprint speed', endurance: 'Bowling endurance',
  cod: 'Change of direction', injury: 'Injury resilience', core: 'Core & trunk',
};

export function StepSummaryScreen({ navigation }: Props) {
  const { role, level, format, goals, baseline } = useOnboardingStore();
  const enterAthleteApp = useAuthStore((s) => s.enterAthleteApp);

  const rows = [
    { k: 'Role', v: ROLE_NAMES[role] },
    { k: 'Level · Format', v: `${LEVEL_NAMES[level]} · ${FORMAT_NAMES[format]}` },
    { k: 'Focus', v: goals.map((g) => GOAL_NAMES[g]).join(', ') || '—' },
    { k: 'Baseline', v: `CMJ ${baseline.cmj}cm · ${baseline.sprint30m.toFixed(2)}s` },
  ];

  return (
    <OnboardingStepScaffold
      stepNumber={5}
      onBack={() => navigation.goBack()}
      footer={<PrimaryButton label="Enter the app →" variant="dark" onPress={enterAthleteApp} />}
    >
      <View style={{ alignItems: 'center', marginTop: 8, marginBottom: 4 }}>
        <View style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: colors.dark, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
          <UIText size={30} color={colors.white}>✓</UIText>
        </View>
        <UIText weight="bold" size={26} style={{ letterSpacing: -0.5 }}>You're all set</UIText>
        <UIText size={12.5} color={colors.textSecondary} style={{ marginTop: 4 }}>Your first block is ready to go.</UIText>
      </View>

      <Card style={{ marginTop: 20, paddingVertical: 4, paddingHorizontal: 20 }}>
        {rows.map((row, i) => (
          <View
            key={row.k}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 14,
              borderBottomWidth: i < rows.length - 1 ? 1 : 0,
              borderBottomColor: colors.border,
            }}
          >
            <UIText size={12.5} color={colors.textSecondary}>{row.k}</UIText>
            <MonoText weight="semibold" size={13} style={{ textAlign: 'right', maxWidth: 180 }}>{row.v}</MonoText>
          </View>
        ))}
      </Card>

      <View style={{ backgroundColor: colors.accent, borderRadius: 18, padding: 20, marginTop: 16 }}>
        <MonoText weight="semibold" size={11} color="rgba(255,255,255,0.85)" letterSpacing={0.05}>FIRST SESSION · TODAY</MonoText>
        <UIText weight="semibold" size={18} color={colors.white} style={{ marginTop: 3 }}>Lower-Body Power</UIText>
      </View>
    </OnboardingStepScaffold>
  );
}
