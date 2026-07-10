import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../../components/Avatar';
import { Card } from '../../../components/Card';
import { PressableScale } from '../../../components/PressableScale';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { ProgressBar } from '../../../components/ProgressBar';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useAthlete, usePersonalBests, useSeasonTotals } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const athleteQuery = useAthlete(athleteId);
  const pbsQuery = usePersonalBests(athleteId);
  const seasonQuery = useSeasonTotals(athleteId);

  if (athleteQuery.isLoading || pbsQuery.isLoading || seasonQuery.isLoading) return <LoadingState />;
  if (!athleteQuery.data || !pbsQuery.data || !seasonQuery.data) return null;
  const athlete = athleteQuery.data;
  const season = seasonQuery.data;

  return (
    <View style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ backgroundColor: colors.dark, paddingHorizontal: spacing.xxl, paddingBottom: 22, overflow: 'hidden' }}>
        <View pointerEvents="none" style={{ position: 'absolute', right: -50, top: -30, width: 180, height: 180, borderRadius: 90, backgroundColor: colors.accent, opacity: 0.85 }} />
        <SafeAreaView edges={['top']}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <PressableScale onPress={() => navigation.goBack()}>
              <UIText size={18} color="rgba(255,255,255,0.7)">✕</UIText>
            </PressableScale>
            <PressableScale onPress={() => navigation.navigate('Settings')}>
              <MonoText size={11} color="rgba(255,255,255,0.7)">⚙ Settings</MonoText>
            </PressableScale>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 14 }}>
            <Avatar initials={athlete.initials} size={64} shape="squircle" bg={colors.screenBg} color={colors.textPrimary} />
            <View>
              <UIText weight="bold" size={22} color={colors.white} style={{ letterSpacing: -0.4 }}>{athlete.name}</UIText>
              <MonoText size={11} color="rgba(255,255,255,0.65)" style={{ marginTop: 3 }}>
                {athlete.roleLabel.toUpperCase()} · {athlete.squadLabel.toUpperCase()}
              </MonoText>
            </View>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingTop: 18, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} letterSpacing={0.04}>CURRENT PHASE</MonoText>
            <UIText weight="semibold" size={16} style={{ marginTop: 5 }}>{athlete.currentPhase}</UIText>
            <MonoText size={10} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>{athlete.currentBlock}</MonoText>
          </Card>
          <Card tone="dark" style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10} color="rgba(255,255,255,0.55)" letterSpacing={0.04}>INJURY-FREE</MonoText>
            <MonoText weight="semibold" size={24} color={colors.white} style={{ marginTop: 3 }}>
              {athlete.injuryFreeStreakDays}<MonoText size={12} color="rgba(255,255,255,0.5)"> days</MonoText>
            </MonoText>
            <MonoText size={10} color="#c6f24e" style={{ marginTop: 1 }}>▲ personal best</MonoText>
          </Card>
        </View>

        <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06} style={{ marginTop: 20, marginBottom: 10 }}>
          PERSONAL BESTS
        </UIText>
        <View style={{ gap: 10 }}>
          {pbsQuery.data.map((pb) => (
            <Card key={pb.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ flex: 1 }}>
                <UIText weight="semibold" size={14}>{pb.label}</UIText>
                <MonoText size={10} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>{pb.dateLabel}</MonoText>
                <View style={{ marginTop: 9 }}>
                  <ProgressBar pct={pb.progressPct} />
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <MonoText weight="semibold" size={20}>
                  {pb.value}<MonoText size={11} color={colors.textSecondaryLight}>{pb.unit}</MonoText>
                </MonoText>
                <MonoText size={10} color={colors.success} style={{ marginTop: 1 }}>{pb.delta}</MonoText>
              </View>
            </Card>
          ))}
        </View>

        <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06} style={{ marginTop: 20, marginBottom: 10 }}>
          THIS SEASON
        </UIText>
        <Card style={{ paddingVertical: 4, paddingHorizontal: 18 }}>
          <Row label="Sessions completed" value={String(season.sessionsCompleted)} />
          <Row label="Total load logged" value={`${season.totalLoadAU.toLocaleString()} AU`} />
          <Row label="Avg weekly ACWR" value={season.avgWeeklyAcwr.toFixed(2)} valueColor={colors.success} last />
        </Card>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton label="Back to home" variant="dark" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ label, value, valueColor, last }: { label: string; value: string; valueColor?: string; last?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
      <UIText size={13} color={colors.textSecondary}>{label}</UIText>
      <MonoText weight="semibold" size={15} color={valueColor}>{value}</MonoText>
    </View>
  );
}
