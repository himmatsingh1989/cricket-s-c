import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../../components/Avatar';
import { Card } from '../../../components/Card';
import { MiniBarChart } from '../../../components/MiniBarChart';
import { PressableScale } from '../../../components/PressableScale';
import { ProgressBar } from '../../../components/ProgressBar';
import { LoadingState } from '../../../components/ScreenState';
import { StatRow } from '../../../components/StatRow';
import { StatusPill } from '../../../components/StatusPill';
import { MonoText, UIText } from '../../../components/Text';
import { readinessStatus } from '../../../domain';
import type { AthleteRootStackParamList, AthleteTabParamList } from '../../../navigation/types';
import { useAuthStore } from '../../../state/authStore';
import { useLoadSummary, useReadinessState, useTodaySession } from '../../../queries';
import { colors, riskTierColors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = BottomTabScreenProps<AthleteTabParamList, 'Home'>;

export function HomeScreen(_props: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const rootNav = useNavigation<NativeStackNavigationProp<AthleteRootStackParamList>>();

  const readinessQuery = useReadinessState(athleteId);
  const sessionQuery = useTodaySession(athleteId);
  const loadQuery = useLoadSummary(athleteId);

  if (readinessQuery.isLoading || sessionQuery.isLoading || loadQuery.isLoading) return <LoadingState />;
  if (!readinessQuery.data || !sessionQuery.data || !loadQuery.data) return null;

  const { readiness, checkedIn, sorenessOutOf10 } = readinessQuery.data;
  const status = readinessStatus(readiness);
  const statusColors = riskTierColors[status.tier];
  const { plan, exercises } = sessionQuery.data;
  const load = loadQuery.data;
  const acwrPct = Math.round(Math.min(100, (load.acwr / 2) * 100));

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 14 }}>
          <View>
            <MonoText size={12} color={colors.textSecondaryLight}>SAT · 6 JUL</MonoText>
            <UIText weight="semibold" size={23} style={{ marginTop: 3 }}>Morning, Arjun</UIText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <PressableScale onPress={() => rootNav.navigate('Inbox')}>
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.cardBg, alignItems: 'center', justifyContent: 'center' }}>
                <UIText size={17}>🔔</UIText>
                <View style={{ position: 'absolute', top: 8, right: 9, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent, borderWidth: 2, borderColor: colors.cardBg }} />
              </View>
            </PressableScale>
            <PressableScale onPress={() => rootNav.navigate('Profile')}>
              <Avatar initials="AK" bg={colors.dark} color={colors.white} />
            </PressableScale>
          </View>
        </View>

        <PressableScale onPress={() => rootNav.navigate('WellnessCheckin')}>
          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06}>
                READINESS <UIText size={12} color="rgba(0,0,0,0.3)">· {checkedIn ? 'checked in' : 'tap to check in'}</UIText>
              </UIText>
              <StatusPill label={status.label} color={statusColors.text} backgroundColor={statusColors.bg} />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 14 }}>
              <MonoText weight="medium" size={62} color={statusColors.text} style={{ lineHeight: 58 }}>{readiness}</MonoText>
              <UIText size={12} color={colors.textSecondary} style={{ paddingBottom: 8, lineHeight: 17 }}>{status.note}</UIText>
            </View>
            <StatRow
              withTopBorder
              items={[
                { value: '7.8', unit: 'h', label: 'Sleep' },
                { value: '48', unit: 'ms', label: 'HRV' },
                { value: String(sorenessOutOf10), unit: '/10', label: 'Soreness' },
              ]}
            />
          </Card>
        </PressableScale>

        <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06} style={{ marginTop: 20, marginBottom: 8 }}>
          TODAY'S SESSION
        </UIText>
        <PressableScale onPress={() => rootNav.navigate('SessionOverview')}>
          <Card tone="accent">
            <View pointerEvents="none" style={{ position: 'absolute', right: -24, top: -24, width: 110, height: 110, borderRadius: 55, backgroundColor: 'rgba(255,255,255,0.08)' }} />
            <MonoText weight="semibold" size={11} color="rgba(255,255,255,0.8)" letterSpacing={0.05}>{plan.typeLabel}</MonoText>
            <UIText weight="semibold" size={22} color={colors.white} style={{ marginTop: 6, marginBottom: 2 }}>{plan.title}</UIText>
            <UIText size={12.5} color="rgba(255,255,255,0.85)">{exercises.slice(0, 3).map((e) => e.name).join(' · ')}</UIText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 18 }}>
              <View style={{ backgroundColor: colors.white, borderRadius: 30, paddingVertical: 9, paddingHorizontal: 18 }}>
                <UIText weight="semibold" size={13} color={colors.accent}>Start →</UIText>
              </View>
              <UIText size={12} color="rgba(255,255,255,0.85)">{exercises.length} exercises</UIText>
            </View>
          </Card>
        </PressableScale>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10.5} color={colors.textSecondaryLight} letterSpacing={0.04}>WORKLOAD ACWR</MonoText>
            <MonoText weight="semibold" size={24} style={{ marginTop: 5 }}>{load.acwr.toFixed(2)}</MonoText>
            <View style={{ marginTop: 8 }}>
              <ProgressBar pct={acwrPct} color={riskTierColors[load.riskTier].text} />
            </View>
            <UIText size={10} color={riskTierColors[load.riskTier].text} style={{ marginTop: 6 }}>
              {load.riskTier === 'green' ? 'In the safe zone' : load.riskTier === 'amber' ? 'Approaching the ceiling' : 'Outside the safe zone'}
            </UIText>
          </Card>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10.5} color={colors.textSecondaryLight} letterSpacing={0.04}>BALLS · 7D</MonoText>
            <MonoText weight="semibold" size={24} style={{ marginTop: 5 }}>{load.ballsLast7d}</MonoText>
            <View style={{ marginTop: 8 }}>
              <MiniBarChart
                bars={load.weeklyBallsTrend.slice(-7).map((v, i, arr) => ({
                  pct: (v / Math.max(...arr)) * 100,
                  color: i === arr.length - 1 ? colors.accent : colors.neutralFill1,
                }))}
              />
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
