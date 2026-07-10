import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useTodaySession } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { useSessionStore } from '../../../state/sessionStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'SessionOverview'>;

export function SessionOverviewScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const sessionQuery = useTodaySession(athleteId);
  const startSession = useSessionStore((s) => s.startSession);
  const goToExercise = useSessionStore((s) => s.goToExercise);
  const done = useSessionStore((s) => s.done);
  const storeExercises = useSessionStore((s) => s.exercises);

  useEffect(() => {
    if (sessionQuery.data) startSession(sessionQuery.data.exercises);
  }, [sessionQuery.data, startSession]);

  if (sessionQuery.isLoading || storeExercises.length === 0) return <LoadingState />;
  const { plan } = sessionQuery.data!;

  const doneSetsTotal = done.reduce((n, row) => n + row.filter(Boolean).length, 0);
  const anyProgress = doneSetsTotal > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 12 }}>
          <PressableScale onPress={() => navigation.goBack()}>
            <MonoText size={13} color={colors.textSecondary}>← Home</MonoText>
          </PressableScale>
          <MonoText size={11} color={colors.textSecondaryLight}>{plan.typeLabel}</MonoText>
        </View>

        <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={0.05}>{plan.blockLabel}</MonoText>
        <UIText weight="bold" size={30} style={{ marginTop: 6, marginBottom: 4, letterSpacing: -0.5, lineHeight: 32 }}>{plan.title}</UIText>
        <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 18 }}>{plan.intent}</UIText>

        <View style={{ gap: 10 }}>
          {storeExercises.map((ex, i) => {
            const setsDone = done[i]?.filter(Boolean).length ?? 0;
            const allDone = setsDone === ex.sets.length;
            const numBg = allDone ? colors.success : colors.neutralFill3;
            const numColor = allDone ? colors.white : 'rgba(0,0,0,0.55)';
            const statusText = allDone ? '✓ done' : setsDone > 0 ? `${setsDone}/${ex.sets.length}` : `${ex.scheme.split(' ')[0]} sets`;
            return (
              <PressableScale key={ex.id} onPress={() => { goToExercise(i); navigation.navigate('ActiveExercise'); }}>
                <View style={{ backgroundColor: colors.cardBg, borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <View style={{ width: 26, height: 26, borderRadius: 9, backgroundColor: numBg, alignItems: 'center', justifyContent: 'center' }}>
                    <MonoText weight="semibold" size={12} color={numColor}>{i + 1}</MonoText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <UIText weight="semibold" size={15}>{ex.name}</UIText>
                    <MonoText size={10.5} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>{ex.scheme} · {ex.tag}</MonoText>
                  </View>
                  <MonoText size={11} color={allDone ? colors.success : colors.textSecondaryLight}>{statusText}</MonoText>
                </View>
              </PressableScale>
            );
          })}
        </View>

        <View style={{ marginTop: 16 }}>
          <PrimaryButton
            label={anyProgress ? 'Resume session →' : 'Begin session →'}
            onPress={() => navigation.navigate('ActiveExercise')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
