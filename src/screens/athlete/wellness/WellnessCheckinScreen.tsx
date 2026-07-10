import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { MonoText, UIText } from '../../../components/Text';
import { computeReadiness, readinessStatus } from '../../../domain';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useSubmitWellness } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { useWellnessDraftStore } from '../../../state/wellnessDraftStore';
import { colors, riskTierColors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import type { WellnessAnswers } from '../../../types';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'WellnessCheckin'>;

const QUESTIONS: { key: keyof WellnessAnswers; label: string; hint: string }[] = [
  { key: 'sleep', label: 'Sleep quality', hint: 'poor → great' },
  { key: 'soreness', label: 'Muscle soreness', hint: 'sore → fresh' },
  { key: 'energy', label: 'Energy', hint: 'flat → firing' },
  { key: 'mood', label: 'Mood', hint: 'low → high' },
];

export function WellnessCheckinScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const answers = useWellnessDraftStore((s) => s.answers);
  const setAnswer = useWellnessDraftStore((s) => s.setAnswer);
  const resetDraft = useWellnessDraftStore((s) => s.reset);
  const submitWellness = useSubmitWellness(athleteId);

  const preview = computeReadiness(answers);
  const previewStatus = readinessStatus(preview);
  const previewColors = riskTierColors[previewStatus.tier];

  const previewNote =
    previewStatus.tier === 'green' ? 'Optimal — good to push' : previewStatus.tier === 'amber' ? 'Moderate — train smart' : 'Low — hold back today';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 16 }}>
          <PressableScale onPress={() => navigation.goBack()}>
            <MonoText size={13} color={colors.textSecondary}>← Home</MonoText>
          </PressableScale>
          <MonoText size={11} color={colors.textSecondaryLight}>SAT · 6 JUL</MonoText>
        </View>

        <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>MORNING CHECK-IN</MonoText>
        <UIText weight="bold" size={28} style={{ marginTop: 5, marginBottom: 4, letterSpacing: -0.5 }}>How's the body?</UIText>
        <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 20 }}>
          Four taps. We'll set your readiness and adjust today's load.
        </UIText>

        <View style={{ gap: 10 }}>
          {QUESTIONS.map((q) => (
            <Card key={q.key}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                <UIText weight="semibold" size={14}>{q.label}</UIText>
                <MonoText size={11} color={colors.textSecondaryLight}>{q.hint}</MonoText>
              </View>
              <View style={{ flexDirection: 'row', gap: 9 }}>
                {[1, 2, 3, 4, 5].map((n) => {
                  const filled = n <= answers[q.key];
                  return (
                    <PressableScale key={n} onPress={() => setAnswer(q.key, n)} style={{ flex: 1 }}>
                      <View
                        style={{
                          height: 34,
                          borderRadius: 11,
                          backgroundColor: filled ? colors.dark : colors.neutralFill3,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <MonoText weight="semibold" size={12} color={filled ? colors.white : 'rgba(0,0,0,0.35)'}>{n}</MonoText>
                      </View>
                    </PressableScale>
                  );
                })}
              </View>
            </Card>
          ))}
        </View>

        <Card style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05}>PROJECTED READINESS</MonoText>
            <UIText size={12.5} color={previewColors.text} style={{ marginTop: 3 }}>{previewNote}</UIText>
          </View>
          <MonoText weight="medium" size={40} color={previewColors.text}>{preview}</MonoText>
        </Card>

        <View style={{ marginTop: 14 }}>
          <PrimaryButton
            label="Set readiness →"
            loading={submitWellness.isPending}
            onPress={async () => {
              await submitWellness.mutateAsync(answers);
              resetDraft();
              navigation.goBack();
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
