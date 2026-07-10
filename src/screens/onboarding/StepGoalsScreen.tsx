import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { PressableScale } from '../../components/PressableScale';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MonoText, UIText } from '../../components/Text';
import type { OnboardingStackParamList } from '../../navigation/types';
import { MAX_GOALS, useOnboardingStore } from '../../state/onboardingStore';
import { colors } from '../../theme/colors';
import { radius } from '../../theme/spacing';
import type { GoalKey } from '../../types';
import { OnboardingStepScaffold } from './OnboardingStepScaffold';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StepGoals'>;

const GOALS: { key: GoalKey; name: string }[] = [
  { key: 'power', name: 'Pace & power' },
  { key: 'speed', name: 'Sprint speed' },
  { key: 'endurance', name: 'Bowling endurance' },
  { key: 'cod', name: 'Change of direction' },
  { key: 'injury', name: 'Injury resilience' },
  { key: 'core', name: 'Core & trunk' },
];

export function StepGoalsScreen({ navigation }: Props) {
  const goals = useOnboardingStore((s) => s.goals);
  const toggleGoal = useOnboardingStore((s) => s.toggleGoal);
  const canContinue = goals.length >= 1;

  const countLabel =
    goals.length === 0 ? 'Choose at least one to continue.' : `${goals.length} selected${goals.length >= MAX_GOALS ? ' · max reached' : ''}`;

  return (
    <OnboardingStepScaffold
      stepNumber={3}
      onBack={() => navigation.goBack()}
      footer={
        <PrimaryButton
          label={canContinue ? 'Continue' : 'Pick a focus to continue'}
          variant={canContinue ? 'accent' : 'disabled'}
          onPress={canContinue ? () => navigation.navigate('StepBaseline') : undefined}
        />
      }
    >
      <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>FOCUS · PICK UP TO 3</MonoText>
      <UIText weight="bold" size={27} style={{ marginTop: 5, marginBottom: 4, letterSpacing: -0.5 }}>
        What are we{'\n'}building?
      </UIText>
      <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 18 }}>{countLabel}</UIText>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
        {GOALS.map((g) => {
          const selected = goals.includes(g.key);
          return (
            <PressableScale key={g.key} onPress={() => toggleGoal(g.key)}>
              <View
                style={{
                  backgroundColor: selected ? colors.accent : colors.cardBg,
                  borderWidth: 1.5,
                  borderColor: selected ? colors.accent : colors.borderStrong,
                  borderRadius: radius.pill,
                  paddingVertical: 12,
                  paddingHorizontal: 17,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <UIText weight="medium" size={13.5} color={selected ? colors.white : colors.textPrimary}>{g.name}</UIText>
                <UIText size={12} color={selected ? colors.white : colors.textPrimary}>{selected ? '✓' : '+'}</UIText>
              </View>
            </PressableScale>
          );
        })}
      </View>
    </OnboardingStepScaffold>
  );
}
