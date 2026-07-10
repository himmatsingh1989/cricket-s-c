import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { MiniBarChart } from '../../../components/MiniBarChart';
import { LoadingState } from '../../../components/ScreenState';
import { StatusPill } from '../../../components/StatusPill';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteTabParamList } from '../../../navigation/types';
import { useLoadSummary } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors, riskTierColors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = BottomTabScreenProps<AthleteTabParamList, 'Load'>;

export function LoadScreen(_props: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const { data: load, isLoading } = useLoadSummary(athleteId);

  if (isLoading || !load) return <LoadingState />;
  const statusColors = riskTierColors[load.riskTier];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 14 }}>
          <View>
            <MonoText size={12} color={colors.textSecondaryLight}>LAST 8 WEEKS</MonoText>
            <UIText weight="semibold" size={23} style={{ marginTop: 3 }}>Workload</UIText>
          </View>
          <StatusPill
            label={load.riskTier === 'green' ? '✓ well managed' : load.riskTier === 'amber' ? '● monitor' : '▼ over ceiling'}
            color={statusColors.text}
            backgroundColor={statusColors.bg}
          />
        </View>

        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <View>
              <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05}>ACWR</MonoText>
              <MonoText weight="semibold" size={40} style={{ marginTop: 4, lineHeight: 40 }}>{load.acwr.toFixed(2)}</MonoText>
            </View>
            <MonoText size={10} color={colors.textSecondaryLight} style={{ textAlign: 'right', lineHeight: 16 }}>
              SAFE 0.8–1.3{'\n'}<MonoText size={10} color={colors.success}>current week</MonoText>
            </MonoText>
          </View>
          <View style={{ marginTop: 16 }}>
            <MiniBarChart
              height={96}
              bars={load.weeklyAcwrTrend.map((v, i, arr) => ({
                pct: (v / 1.6) * 100,
                color: i === arr.length - 1 ? statusColors.text : v > 1.3 ? colors.warningChart : colors.neutralFill1,
              }))}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
            <MonoText size={9} color={colors.textSecondaryLight}>W20</MonoText>
            <MonoText size={9} color={colors.textSecondaryLight}>W27</MonoText>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10.5} color={colors.textSecondaryLight} letterSpacing={0.04}>ACUTE · 7D</MonoText>
            <MonoText weight="semibold" size={22} style={{ marginTop: 5 }}>
              {load.acute7dAU.toLocaleString()} <MonoText size={11} color={colors.textSecondaryLight}>AU</MonoText>
            </MonoText>
          </Card>
          <Card style={{ flex: 1 }}>
            <MonoText weight="semibold" size={10.5} color={colors.textSecondaryLight} letterSpacing={0.04}>CHRONIC · 28D</MonoText>
            <MonoText weight="semibold" size={22} style={{ marginTop: 5 }}>
              {load.chronic28dAU.toLocaleString()} <MonoText size={11} color={colors.textSecondaryLight}>AU</MonoText>
            </MonoText>
          </Card>
        </View>

        <Card style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05}>BOWLING LOAD · BALLS / WK</MonoText>
            <MonoText size={11} color={colors.textSecondaryLight}>{load.ballsLast7d} this wk</MonoText>
          </View>
          <View style={{ marginTop: 14 }}>
            <MiniBarChart
              height={60}
              bars={load.weeklyBallsTrend.map((v, i, arr) => ({
                pct: (v / Math.max(...arr)) * 100,
                color: i === arr.length - 1 ? colors.accent : colors.neutralFill1,
              }))}
            />
          </View>
        </Card>

        <Card style={{ marginTop: 14 }}>
          <MonoText weight="semibold" size={11} color={colors.textSecondary} letterSpacing={0.05} style={{ marginBottom: 14 }}>
            WELLNESS · 7 DAYS
          </MonoText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <WellnessStat value={`${load.wellness7d.avgSleepHours}h`} label="SLEEP" />
            <Divider />
            <WellnessStat value={String(load.wellness7d.avgHrv)} label="HRV avg" />
            <Divider />
            <WellnessStat value={String(load.wellness7d.avgSoreness)} label="SORENESS" />
            <Divider />
            <WellnessStat value={String(Math.round((load.acwr <= 1.3 ? 81 : 65)))} label="READINESS" color={colors.success} />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Divider() {
  return <View style={{ width: 1, backgroundColor: colors.border }} />;
}

function WellnessStat({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <MonoText weight="semibold" size={18} color={color}>{value}</MonoText>
      <UIText size={9.5} color={colors.textSecondaryLight} style={{ marginTop: 3 }}>{label}</UIText>
    </View>
  );
}
