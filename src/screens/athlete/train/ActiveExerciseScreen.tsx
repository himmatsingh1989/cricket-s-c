import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import {
  elapsedSeconds,
  formatMmSs,
  REST_SECONDS,
  restRemainingSeconds,
  useSessionStore,
} from '../../../state/sessionStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'ActiveExercise'>;

export function ActiveExerciseScreen({ navigation }: Props) {
  const exercises = useSessionStore((s) => s.exercises);
  const exIndex = useSessionStore((s) => s.exIndex);
  const done = useSessionStore((s) => s.done);
  const startedAt = useSessionStore((s) => s.startedAt);
  const now = useSessionStore((s) => s.now);
  const restEndAt = useSessionStore((s) => s.restEndAt);
  const toggleSet = useSessionStore((s) => s.toggleSet);
  const startRest = useSessionStore((s) => s.startRest);
  const stopRest = useSessionStore((s) => s.stopRest);
  const goToExercise = useSessionStore((s) => s.goToExercise);

  const [pendingNav, setPendingNav] = useState<'detail' | 'complete' | null>(null);
  useEffect(() => {
    if (pendingNav === 'detail') {
      navigation.navigate('ExerciseDetail', { exerciseId: exercises[exIndex].id });
      setPendingNav(null);
    } else if (pendingNav === 'complete') {
      navigation.replace('SessionComplete');
      setPendingNav(null);
    }
  }, [pendingNav, navigation, exercises, exIndex]);

  if (exercises.length === 0) return null;
  const cur = exercises[exIndex];
  const curDone = done[exIndex] ?? [];
  const curDoneCount = curDone.filter(Boolean).length;
  const allCurDone = curDoneCount === cur.sets.length;
  const isLast = exIndex === exercises.length - 1;

  const elapsed = elapsedSeconds({ startedAt, now });
  const restLeft = restRemainingSeconds({ restEndAt, now });
  const resting = restLeft > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 12 }}>
          <PressableScale onPress={() => navigation.goBack()}>
            <MonoText size={13} color={colors.textSecondary}>← Exercises</MonoText>
          </PressableScale>
          <View style={{ backgroundColor: colors.neutralFill1, borderRadius: 20, paddingVertical: 4, paddingHorizontal: 10 }}>
            <MonoText size={12}>⏱ {formatMmSs(elapsed)}</MonoText>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 3, marginBottom: 16 }}>
          {exercises.map((e, i) => {
            const full = done[i]?.every(Boolean) ?? false;
            const color = full ? colors.success : i === exIndex ? colors.accent : colors.neutralFill1;
            return <View key={e.id} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: color }} />;
          })}
        </View>

        <MonoText size={12} color={colors.accent} letterSpacing={0.04}>
          EXERCISE {exIndex + 1} / {exercises.length} · {cur.tag}
        </MonoText>
        <UIText weight="bold" size={27} style={{ marginTop: 5, marginBottom: 2, letterSpacing: -0.5 }}>{cur.name}</UIText>
        <UIText size={12.5} color={colors.textSecondary} style={{ marginBottom: 14 }}>{cur.cue}</UIText>

        <PressableScale onPress={() => setPendingNav('detail')}>
          <View style={{ backgroundColor: colors.dark, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 14 }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' }}>
              <UIText size={15} color={colors.white}>▶</UIText>
            </View>
            <View style={{ flex: 1 }}>
              <UIText weight="semibold" size={13.5} color={colors.white}>How to · technique</UIText>
              <MonoText size={10} color="rgba(255,255,255,0.6)" style={{ marginTop: 2 }}>{cur.muscles} · TEMPO {cur.tempo}</MonoText>
            </View>
            <UIText size={16} color="rgba(255,255,255,0.55)">→</UIText>
          </View>
        </PressableScale>

        <View style={{ backgroundColor: colors.cardBg, borderRadius: 20, padding: 6 }}>
          <View style={{ flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8 }}>
            <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} style={{ width: 40 }}>SET</MonoText>
            <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} style={{ flex: 1 }}>TARGET</MonoText>
            <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} style={{ width: 64, textAlign: 'right' }}>LOAD</MonoText>
            <View style={{ width: 34 }} />
          </View>
          {cur.sets.map((s, si) => {
            const isDone = curDone[si];
            const isNext = !isDone && curDone.slice(0, si).every(Boolean);
            return (
              <PressableScale key={si} onPress={() => toggleSet(exIndex, si)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 13,
                    paddingHorizontal: 12,
                    borderRadius: 14,
                    backgroundColor: isDone ? '#f2f8f4' : isNext ? colors.accentTintBg : 'transparent',
                  }}
                >
                  <MonoText weight="semibold" size={15} color={isDone ? colors.success : isNext ? colors.accent : 'rgba(0,0,0,0.4)'} style={{ width: 40 }}>
                    {si + 1}
                  </MonoText>
                  <MonoText size={14} color={isDone ? 'rgba(0,0,0,0.4)' : colors.textPrimary} style={{ flex: 1 }}>{s.reps}</MonoText>
                  <MonoText size={14} color={isDone ? 'rgba(0,0,0,0.4)' : colors.textPrimary} style={{ width: 64, textAlign: 'right' }}>{s.load}</MonoText>
                  <View style={{ width: 34, alignItems: 'flex-end' }}>
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        borderWidth: 2,
                        borderColor: isDone ? colors.success : '#d9d5cd',
                        backgroundColor: isDone ? colors.success : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isDone ? <UIText size={13} color={colors.white}>✓</UIText> : null}
                    </View>
                  </View>
                </View>
              </PressableScale>
            );
          })}
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
          <View style={{ flex: 1, backgroundColor: colors.cardBg, borderRadius: 16, padding: 13 }}>
            <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} letterSpacing={0.04}>SETS DONE</MonoText>
            <MonoText weight="semibold" size={20} style={{ marginTop: 3 }}>
              {curDoneCount}<MonoText size={12} color={colors.textSecondaryLight}>/{cur.sets.length}</MonoText>
            </MonoText>
          </View>
          <PressableScale
            style={{ flex: 1 }}
            onPress={() => (resting ? stopRest() : startRest())}
          >
            <View style={{ backgroundColor: resting ? colors.accentTintBg : colors.cardBg, borderRadius: 16, padding: 13 }}>
              <MonoText weight="semibold" size={10} color={resting ? colors.accent : colors.textSecondaryLight} letterSpacing={0.04}>
                {resting ? 'RESTING' : 'REST'}
              </MonoText>
              <MonoText weight="semibold" size={20} color={resting ? colors.accent : colors.textPrimary} style={{ marginTop: 3 }}>
                {resting ? formatMmSs(restLeft) : formatMmSs(REST_SECONDS)}
              </MonoText>
            </View>
          </PressableScale>
        </View>

        <View style={{ marginTop: 14 }}>
          <PrimaryButton
            label={isLast ? (allCurDone ? 'Finish session ✓' : 'Finish session') : 'Next exercise →'}
            onPress={() => {
              if (isLast) setPendingNav('complete');
              else goToExercise(exIndex + 1);
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
