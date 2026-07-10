import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { PressableScale } from '../../components/PressableScale';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MonoText, UIText } from '../../components/Text';
import type { OnboardingStackParamList } from '../../navigation/types';
import { useOnboardingStore } from '../../state/onboardingStore';
import { colors } from '../../theme/colors';
import { radius } from '../../theme/spacing';
import type { PlayerRole } from '../../types';
import { OnboardingStepScaffold } from './OnboardingStepScaffold';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StepRole'>;

const ROLE_OPTIONS: { key: PlayerRole; name: string; desc: string }[] = [
  { key: 'batter', name: 'Batter', desc: 'Rotational power, repeat sprints' },
  { key: 'seam', name: 'Seam bowler', desc: 'High-force, high-impact loading' },
  { key: 'spin', name: 'Spin bowler', desc: 'Control, durability, volume' },
  { key: 'allround', name: 'All-rounder', desc: 'Both worlds — manage total load' },
  { key: 'keeper', name: 'Wicket-keeper', desc: 'Squats, reactions, endurance' },
];

export function StepRoleScreen({ navigation }: Props) {
  const role = useOnboardingStore((s) => s.role);
  const setRole = useOnboardingStore((s) => s.setRole);

  return (
    <OnboardingStepScaffold
      stepNumber={1}
      onBack={() => navigation.goBack()}
      footer={<PrimaryButton label="Continue" onPress={() => navigation.navigate('StepFormatLevel')} />}
    >
      <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>YOUR GAME</MonoText>
      <UIText weight="bold" size={27} style={{ marginTop: 5, marginBottom: 4, letterSpacing: -0.5 }}>What's your role?</UIText>
      <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 18 }}>
        We'll tailor the load model to your demands on the pitch.
      </UIText>

      <View style={{ gap: 10 }}>
        {ROLE_OPTIONS.map((r) => {
          const selected = role === r.key;
          return (
            <PressableScale key={r.key} onPress={() => setRole(r.key)}>
              <View
                style={{
                  backgroundColor: selected ? colors.accentTintBg : colors.cardBg,
                  borderWidth: 1.5,
                  borderColor: selected ? colors.accent : colors.borderStrong,
                  borderRadius: radius.card - 4,
                  padding: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <View style={{ flex: 1 }}>
                  <UIText weight="semibold" size={15}>{r.name}</UIText>
                  <UIText size={11.5} color={selected ? 'rgba(214,69,48,0.75)' : colors.textSecondaryLight} style={{ marginTop: 2 }}>
                    {r.desc}
                  </UIText>
                </View>
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    borderWidth: 2,
                    borderColor: selected ? colors.accent : '#d9d5cd',
                    backgroundColor: selected ? colors.accent : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {selected ? <UIText size={12} color={colors.white}>✓</UIText> : null}
                </View>
              </View>
            </PressableScale>
          );
        })}
      </View>
    </OnboardingStepScaffold>
  );
}
