import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { MiniBarChart } from '../../../components/MiniBarChart';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteTabParamList } from '../../../navigation/types';
import { usePerformanceTrends, useWeekSchedule } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = BottomTabScreenProps<AthleteTabParamList, 'Week'>;

const DAY_NAMES: Record<string, string> = { MON: 'Monday', TUE: 'Tuesday', WED: 'Wednesday', THU: 'Thursday', FRI: 'Friday', SAT: 'Saturday', SUN: 'Sunday' };

export function WeekScreen(_props: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const weekQuery = useWeekSchedule(athleteId);
  const trendsQuery = usePerformanceTrends(athleteId);
  const [selected, setSelected] = useState(5);

  if (weekQuery.isLoading || trendsQuery.isLoading || !weekQuery.data || !trendsQuery.data) return <LoadingState />;

  const week = weekQuery.data;
  const sel = week[selected];
  const maxLoad = Math.max(...week.map((d) => d.loadAU), 1);
  const weekTotal = week.reduce((n, d) => n + d.loadAU, 0).toLocaleString();

  const selCardBg = sel.state === 'today' ? colors.accent : sel.state === 'rest' ? colors.cardBg : colors.dark;
  const selCardFg = sel.state === 'rest' ? colors.textPrimary : colors.white;
  const selTagColor = sel.state === 'rest' ? colors.textSecondaryLight : 'rgba(255,255,255,0.7)';

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 14 }}>
          <View>
            <MonoText size={12} color={colors.textSecondaryLight}>WEEK 27 · PRE-SEASON</MonoText>
            <UIText weight="semibold" size={23} style={{ marginTop: 3 }}>This week</UIText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <MonoText weight="semibold" size={22}>{weekTotal}</MonoText>
            <UIText size={9.5} color={colors.textSecondaryLight}>AU LOAD</UIText>
          </View>
        </View>

        <Card>
          <MiniBarChart
            height={96}
            bars={week.map((d, i) => ({
              pct: d.state === 'today' ? 34 : d.loadAU > 0 ? Math.max(8, (d.loadAU / maxLoad) * 100) : 4,
              color: d.state === 'today' ? colors.cardBg : d.state === 'rest' ? colors.neutralFill3 : i === selected ? colors.accent : colors.neutralFill1,
            }))}
          />
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
            {week.map((d, i) => {
              const isSelected = selected === i;
              const isToday = d.state === 'today';
              return (
                <PressableScale key={i} onPress={() => setSelected(i)} style={{ flex: 1 }}>
                  <View style={{ alignItems: 'center' }}>
                    <UIText size={10} weight="semibold" color={isSelected ? colors.textPrimary : colors.textSecondaryLight}>{d.dow[0]}</UIText>
                    <View
                      style={{
                        marginTop: 3,
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isSelected ? colors.dark : isToday ? colors.accentTintBg : 'transparent',
                      }}
                    >
                      <MonoText size={12} weight="semibold" color={isSelected ? colors.white : isToday ? colors.accent : 'rgba(0,0,0,0.6)'}>
                        {d.dayNumber}
                      </MonoText>
                    </View>
                  </View>
                </PressableScale>
              );
            })}
          </View>
        </Card>

        <View style={{ backgroundColor: selCardBg, borderRadius: 20, padding: 18, marginTop: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <MonoText size={11} color={selTagColor} letterSpacing={0.05}>{DAY_NAMES[sel.dow]} {sel.dayNumber} Jul · {sel.tag}</MonoText>
            <MonoText size={11} color={selTagColor}>{sel.state === 'rest' ? 'REST' : sel.state === 'today' ? 'PLANNED' : `${sel.loadAU} AU`}</MonoText>
          </View>
          <UIText weight="semibold" size={20} color={selCardFg} style={{ marginTop: 7, marginBottom: 3 }}>{sel.sessionName}</UIText>
          <UIText size={12.5} color={sel.state === 'rest' ? colors.textSecondary : 'rgba(255,255,255,0.75)'} style={{ lineHeight: 18 }}>
            {sel.note}
          </UIText>
        </View>

        <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06} style={{ marginTop: 20, marginBottom: 10 }}>
          PERFORMANCE · 6 WEEKS
        </UIText>
        <View style={{ gap: 10 }}>
          {trendsQuery.data.map((t) => (
            <Card key={t.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ width: 96 }}>
                <MonoText weight="semibold" size={10.5} color={colors.textSecondaryLight} letterSpacing={0.03}>{t.label}</MonoText>
                <MonoText weight="semibold" size={19} style={{ marginTop: 3 }}>
                  {t.value}<MonoText size={10} color={colors.textSecondaryLight}>{t.unit}</MonoText>
                </MonoText>
                <MonoText size={10} color={t.deltaIsGood ? colors.success : colors.accent} style={{ marginTop: 1 }}>{t.delta}</MonoText>
              </View>
              <View style={{ flex: 1 }}>
                <MiniBarChart
                  height={38}
                  bars={t.weeklyBars.map((v, i, arr) => ({ pct: v, color: i === arr.length - 1 ? colors.accent : colors.neutralFill1 }))}
                />
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
