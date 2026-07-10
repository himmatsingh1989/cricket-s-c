import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { MonoText, UIText } from '../../../components/Text';
import { computeSRpeLoad } from '../../../domain';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useCompleteSession } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { elapsedSeconds, formatMmSs, useSessionStore } from '../../../state/sessionStore';
import { colors, riskTierColors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'SessionComplete'>;

export function SessionCompleteScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const exercises = useSessionStore((s) => s.exercises);
  const done = useSessionStore((s) => s.done);
  const startedAt = useSessionStore((s) => s.startedAt);
  const now = useSessionStore((s) => s.now);
  const resetSession = useSessionStore((s) => s.reset);
  const completeSession = useCompleteSession();

  const [rpe, setRpe] = useState(8);

  const durationSeconds = elapsedSeconds({ startedAt, now });
  const durationMinutes = Math.max(1, Math.round(durationSeconds / 60));
  const doneSets = done.reduce((n, row) => n + row.filter(Boolean).length, 0);
  const totalSets = exercises.reduce((n, e) => n + e.sets.length, 0);
  const sRpeLoad = computeSRpeLoad(rpe, durationMinutes);

  const handleDone = async () => {
    const setLogs = exercises.flatMap((ex, exI) =>
      (done[exI] ?? []).map((completed, setIndex) => ({ exerciseId: ex.id, setIndex, completed })),
    );
    await completeSession.mutateAsync({
      athleteId,
      planId: 'plan-lower-body-power',
      setLogs,
      sessionRpe: rpe,
      durationMinutes,
    });
    resetSession();
    navigation.navigate('Tabs');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', marginTop: 26 }}>
          <View style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' }}>
            <UIText size={36} color={colors.white}>✓</UIText>
          </View>
          <UIText weight="bold" size={26} style={{ marginTop: 18, letterSpacing: -0.5 }}>Session complete</UIText>
          <UIText size={13} color={colors.textSecondary} style={{ marginTop: 4 }}>Lower-Body Power · logged to your week</UIText>
        </View>

        <Card style={{ marginTop: 22, paddingVertical: 4, paddingHorizontal: 20 }}>
          <Row label="Duration" value={formatMmSs(durationSeconds)} />
          <Row label="Sets completed" value={`${doneSets} / ${totalSets}`} />
          <Row label="Session RPE" value={`${rpe} / 10`} last />
          <View style={{ paddingVertical: 10 }}>
            <RpePicker rpe={rpe} onChange={setRpe} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderTopWidth: 1, borderTopColor: colors.border }}>
            <UIText size={13} color={colors.textSecondary}>sRPE training load</UIText>
            <MonoText weight="semibold" size={19} color={colors.accent}>
              {sRpeLoad} <MonoText size={11} color={colors.textSecondaryLight}>AU</MonoText>
            </MonoText>
          </View>
        </Card>

        <View style={{ backgroundColor: riskTierColors.green.bg, borderRadius: 18, padding: 16, marginTop: 14 }}>
          <MonoText weight="semibold" size={11} color={colors.success} letterSpacing={0.05}>ACWR WILL UPDATE</MonoText>
          <UIText size={12.5} color="rgba(0,0,0,0.6)" style={{ marginTop: 3, lineHeight: 18 }}>
            Today's load feeds straight into your acute:chronic ratio — check the Load tab afterwards to see the shift.
          </UIText>
        </View>

        <View style={{ marginTop: 16 }}>
          <PrimaryButton label="Done" variant="dark" loading={completeSession.isPending} onPress={handleDone} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
      <UIText size={13} color={colors.textSecondary}>{label}</UIText>
      <MonoText weight="semibold" size={15}>{value}</MonoText>
    </View>
  );
}

function RpePicker({ rpe, onChange }: { rpe: number; onChange: (v: number) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 5 }}>
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
        const selected = n === rpe;
        return (
          <PressableScale key={n} onPress={() => onChange(n)} style={{ flex: 1 }}>
            <View
              style={{
                height: 30,
                borderRadius: 8,
                backgroundColor: selected ? colors.accent : colors.neutralFill3,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MonoText weight="semibold" size={11} color={selected ? colors.white : 'rgba(0,0,0,0.5)'}>{n}</MonoText>
            </View>
          </PressableScale>
        );
      })}
    </View>
  );
}
