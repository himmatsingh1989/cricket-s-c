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
import type { PlayingFormat, PlayingLevel } from '../../types';
import { OnboardingStepScaffold } from './OnboardingStepScaffold';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StepFormatLevel'>;

const LEVELS: { key: PlayingLevel; name: string; desc: string }[] = [
  { key: 'club', name: 'Club', desc: 'weekend cricket' },
  { key: 'state', name: 'State / First-class', desc: 'full domestic season' },
  { key: 'intl', name: 'International', desc: 'year-round' },
];

const FORMATS: { key: PlayingFormat; name: string; desc: string }[] = [
  { key: 't20', name: 'T20', desc: 'EXPLOSIVE' },
  { key: 'odi', name: 'ODI', desc: 'REPEAT EFFORT' },
  { key: 'test', name: 'Multi-day', desc: 'DURABILITY' },
];

export function StepFormatLevelScreen({ navigation }: Props) {
  const level = useOnboardingStore((s) => s.level);
  const format = useOnboardingStore((s) => s.format);
  const setLevel = useOnboardingStore((s) => s.setLevel);
  const setFormat = useOnboardingStore((s) => s.setFormat);

  return (
    <OnboardingStepScaffold
      stepNumber={2}
      onBack={() => navigation.goBack()}
      footer={<PrimaryButton label="Continue" onPress={() => navigation.navigate('StepGoals')} />}
    >
      <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>CONTEXT</MonoText>
      <UIText weight="bold" size={27} style={{ marginTop: 5, marginBottom: 4, letterSpacing: -0.5 }}>
        Where & what{'\n'}do you play?
      </UIText>
      <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 20 }}>
        Sets the volume ceiling and how aggressively we periodise.
      </UIText>

      <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05} style={{ marginBottom: 10 }}>LEVEL</MonoText>
      <View style={{ gap: 9, marginBottom: 22 }}>
        {LEVELS.map((l) => {
          const selected = level === l.key;
          return (
            <PressableScale key={l.key} onPress={() => setLevel(l.key)}>
              <View
                style={{
                  backgroundColor: selected ? colors.accentTintBg : colors.cardBg,
                  borderWidth: 1.5,
                  borderColor: selected ? colors.accent : colors.borderStrong,
                  borderRadius: radius.squircle + 2,
                  paddingVertical: 13,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <UIText weight="medium" size={14}>{l.name}</UIText>
                <MonoText size={11} color={selected ? 'rgba(214,69,48,0.75)' : colors.textSecondaryLight}>{l.desc}</MonoText>
              </View>
            </PressableScale>
          );
        })}
      </View>

      <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05} style={{ marginBottom: 10 }}>PRIMARY FORMAT</MonoText>
      <View style={{ flexDirection: 'row', gap: 9 }}>
        {FORMATS.map((f) => {
          const selected = format === f.key;
          return (
            <PressableScale key={f.key} onPress={() => setFormat(f.key)} style={{ flex: 1 }}>
              <View
                style={{
                  backgroundColor: selected ? colors.accentTintBg : colors.cardBg,
                  borderWidth: 1.5,
                  borderColor: selected ? colors.accent : colors.borderStrong,
                  borderRadius: radius.squircle + 2,
                  paddingVertical: 15,
                  paddingHorizontal: 8,
                  alignItems: 'center',
                }}
              >
                <UIText weight="semibold" size={15}>{f.name}</UIText>
                <MonoText size={9.5} color={selected ? 'rgba(214,69,48,0.75)' : colors.textSecondaryLight} style={{ marginTop: 3 }}>
                  {f.desc}
                </MonoText>
              </View>
            </PressableScale>
          );
        })}
      </View>
    </OnboardingStepScaffold>
  );
}
