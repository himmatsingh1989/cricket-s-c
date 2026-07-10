import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useExercise } from '../../../queries';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'ExerciseDetail'>;

export function ExerciseDetailScreen({ route, navigation }: Props) {
  const { exerciseId } = route.params;
  const { data: exercise, isLoading } = useExercise(exerciseId);

  if (isLoading || !exercise) return <LoadingState />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ height: 236, backgroundColor: colors.dark, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
        <View pointerEvents="none" style={{ position: 'absolute', right: -50, top: -40, width: 200, height: 200, borderRadius: 100, backgroundColor: colors.accent, opacity: 0.85 }} />
        <View pointerEvents="none" style={{ position: 'absolute', left: -40, bottom: -50, width: 150, height: 150, borderRadius: 75, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' }} />
        <SafeAreaView style={{ position: 'absolute', top: 0, left: 22 }}>
          <PressableScale onPress={() => navigation.goBack()}>
            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginTop: 10 }}>
              <UIText size={16} color={colors.white}>✕</UIText>
            </View>
          </PressableScale>
        </SafeAreaView>
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' }}>
            <UIText size={22} color={colors.white}>▶</UIText>
          </View>
          <MonoText size={10} color="rgba(255,255,255,0.7)" letterSpacing={0.1} style={{ marginTop: 12 }}>TECHNIQUE · 0:42</MonoText>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.xxl, paddingTop: 20, paddingBottom: 24 }}>
        <MonoText size={12} color={colors.accent} letterSpacing={0.04}>{exercise.tag}</MonoText>
        <UIText weight="bold" size={26} style={{ marginTop: 4, marginBottom: 12, letterSpacing: -0.5 }}>{exercise.name}</UIText>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={9.5} color={colors.textSecondaryLight} letterSpacing={0.04}>TARGET</MonoText>
            <UIText weight="semibold" size={12.5} style={{ marginTop: 3 }}>{exercise.muscles}</UIText>
          </Card>
          <Card style={{ width: 88 }}>
            <MonoText weight="semibold" size={9.5} color={colors.textSecondaryLight} letterSpacing={0.04}>TEMPO</MonoText>
            <MonoText weight="semibold" size={12.5} style={{ marginTop: 3 }}>{exercise.tempo}</MonoText>
          </Card>
        </View>

        <View style={{ backgroundColor: '#eef3ef', borderLeftWidth: 3, borderLeftColor: colors.success, borderRadius: 12, padding: 14, marginBottom: 22 }}>
          <MonoText weight="semibold" size={10} color={colors.success} letterSpacing={0.05} style={{ marginBottom: 4 }}>WHY IT MATTERS FOR CRICKET</MonoText>
          <UIText size={12.5} color="rgba(0,0,0,0.7)" style={{ lineHeight: 18 }}>{exercise.why}</UIText>
        </View>

        <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05} style={{ marginBottom: 12 }}>HOW TO PERFORM</MonoText>
        <View style={{ gap: 12, marginBottom: 22 }}>
          {exercise.steps.map((step, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start' }}>
              <View style={{ width: 24, height: 24, borderRadius: 8, backgroundColor: colors.dark, alignItems: 'center', justifyContent: 'center' }}>
                <MonoText weight="semibold" size={11} color={colors.white}>{i + 1}</MonoText>
              </View>
              <UIText size={13} style={{ flex: 1, lineHeight: 19, paddingTop: 2 }}>{step}</UIText>
            </View>
          ))}
        </View>

        <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05} style={{ marginBottom: 12 }}>COMMON FAULTS</MonoText>
        <View style={{ gap: 9 }}>
          {exercise.faults.map((fault, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 11, alignItems: 'center', backgroundColor: colors.dangerTintBg, borderRadius: 12, padding: 13 }}>
              <UIText size={15} color={colors.accent}>✕</UIText>
              <UIText size={12.5} color="rgba(0,0,0,0.7)" style={{ flex: 1, lineHeight: 18 }}>{fault}</UIText>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={{ paddingHorizontal: spacing.xxl, paddingBottom: 24, paddingTop: 12 }}>
        <PrimaryButton label="Back to set" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}
