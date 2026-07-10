import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { ProgressBar } from '../../../components/ProgressBar';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { CoachTabParamList } from '../../../navigation/types';
import { usePlannerWeek } from '../../../queries';
import { colors, riskTierColors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = BottomTabScreenProps<CoachTabParamList, 'Planner'>;

const DOW_FULL: Record<string, string> = { MON: 'Monday', TUE: 'Tuesday', WED: 'Wednesday', THU: 'Thursday', FRI: 'Friday', SAT: 'Saturday', SUN: 'Sunday' };

function loadColorFor(loadAU: number, ceiling: number) {
  if (loadAU === 0) return colors.neutralFill1;
  const pct = loadAU / ceiling;
  if (pct >= 0.85) return colors.accent;
  if (pct >= 0.6) return colors.warningChart;
  return colors.success;
}

export function WeekPlannerScreen(_props: Props) {
  const { data: planner, isLoading } = usePlannerWeek();
  const [daySel, setDaySel] = useState(5);

  if (isLoading || !planner) return <LoadingState />;

  const avgLoad = Math.round(planner.reduce((n, d) => n + d.loadAU, 0) / planner.length);
  const selDay = planner[daySel];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 14 }}>
          <View>
            <MonoText size={12} color={colors.textSecondaryLight}>WEEK 27 · PRE-SEASON</MonoText>
            <UIText weight="semibold" size={23} style={{ marginTop: 3 }}>Squad plan</UIText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <MonoText weight="semibold" size={22}>{avgLoad}</MonoText>
            <UIText size={9.5} color={colors.textSecondaryLight}>AVG AU / ATHLETE</UIText>
          </View>
        </View>

        <View style={{ gap: 9 }}>
          {planner.map((d, i) => {
            const selected = daySel === i;
            const lc = loadColorFor(d.loadAU, d.loadCeilingAU);
            return (
              <PressableScale key={d.dow} onPress={() => setDaySel(i)}>
                <View
                  style={{
                    backgroundColor: selected ? colors.dark : colors.cardBg,
                    borderWidth: 1.5,
                    borderColor: selected ? colors.dark : d.isToday ? colors.accent : colors.borderStrong,
                    borderRadius: 16,
                    padding: 13,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <View style={{ width: 44, alignItems: 'center' }}>
                    <UIText size={10} weight="semibold" color={selected ? 'rgba(255,255,255,0.55)' : d.isToday ? colors.accent : colors.textSecondaryLight}>{d.dow}</UIText>
                    <MonoText weight="semibold" size={19} color={selected ? colors.white : d.isToday ? colors.accent : colors.textPrimary} style={{ marginTop: 1 }}>{d.dayNumber}</MonoText>
                  </View>
                  <View style={{ width: 1, alignSelf: 'stretch', backgroundColor: selected ? 'rgba(255,255,255,0.15)' : colors.border }} />
                  <View style={{ flex: 1 }}>
                    <UIText weight="semibold" size={14} color={selected ? colors.white : colors.textPrimary}>{d.sessionName}</UIText>
                    <MonoText size={10} color={selected ? 'rgba(255,255,255,0.55)' : colors.textSecondaryLight} style={{ marginTop: 2, marginBottom: 8 }}>{d.subLabel}</MonoText>
                    <ProgressBar
                      pct={(d.loadAU / d.loadCeilingAU) * 100}
                      color={selected && d.loadAU > 0 ? colors.white : lc}
                      trackColor={selected ? 'rgba(255,255,255,0.15)' : colors.neutralFill2}
                    />
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <MonoText weight="semibold" size={13} color={selected && d.loadAU > 0 ? colors.white : lc}>{d.loadAU > 0 ? d.loadAU : '—'}</MonoText>
                    <MonoText size={9} color={colors.textSecondaryLight} style={{ marginTop: 1 }}>
                      {d.flaggedCount > 0 ? `${d.flaggedCount} flagged` : d.isRest ? 'rest' : 'all clear'}
                    </MonoText>
                  </View>
                </View>
              </PressableScale>
            );
          })}
        </View>

        <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06} style={{ marginTop: 18, marginBottom: 10 }}>
          {DOW_FULL[selDay.dow]} {selDay.dayNumber} · WHO'S IN
        </UIText>
        <View style={{ backgroundColor: colors.cardBg, borderRadius: 18, paddingHorizontal: 18, paddingVertical: 2 }}>
          {selDay.roster.map((r, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: i < selDay.roster.length - 1 ? 1 : 0, borderBottomColor: colors.border }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: riskTierColors[r.riskTier].text }} />
              <UIText weight="medium" size={13.5} style={{ flex: 1 }}>{r.name}</UIText>
              <MonoText size={11} color={r.riskTier === 'green' ? colors.textSecondaryLight : riskTierColors[r.riskTier].text}>{r.plan}</MonoText>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
