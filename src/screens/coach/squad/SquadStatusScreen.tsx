import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import { compareTierThenReadinessAsc } from '../../../domain';
import type { CoachRootStackParamList, CoachTabParamList } from '../../../navigation/types';
import { useSquad } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors, riskTierColors, type RiskTier } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

type Props = BottomTabScreenProps<CoachTabParamList, 'Squad'>;
type Filter = 'all' | RiskTier;

export function SquadStatusScreen(_props: Props) {
  const rootNav = useNavigation<NativeStackNavigationProp<CoachRootStackParamList>>();
  const { data: squad, isLoading } = useSquad();
  const switchToAthleteView = useAuthStore((s) => s.switchToAthleteView);
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    if (!squad) return { total: 0, green: 0, amber: 0, red: 0 };
    return {
      total: squad.length,
      green: squad.filter((p) => p.riskTier === 'green').length,
      amber: squad.filter((p) => p.riskTier === 'amber').length,
      red: squad.filter((p) => p.riskTier === 'red').length,
    };
  }, [squad]);

  const visible = useMemo(() => {
    if (!squad) return [];
    const filtered = filter === 'all' ? squad : squad.filter((p) => p.riskTier === filter);
    return [...filtered].sort((a, b) => compareTierThenReadinessAsc(a, b));
  }, [squad, filter]);

  if (isLoading || !squad) return <LoadingState />;

  const listTitle = filter === 'all' ? 'ALL ATHLETES' : filter === 'green' ? 'READY TO TRAIN' : filter === 'amber' ? 'MONITOR' : 'FLAGGED — ACTION NEEDED';

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 14 }}>
          <View>
            <MonoText size={12} color={colors.textSecondaryLight}>SAT · 6 JUL · WK 27</MonoText>
            <UIText weight="semibold" size={23} style={{ marginTop: 3 }}>Squad status</UIText>
          </View>
          <PressableScale onPress={switchToAthleteView}>
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: colors.dark, alignItems: 'center', justifyContent: 'center' }}>
              <UIText weight="semibold" size={13} color={colors.white}>S&C</UIText>
            </View>
          </PressableScale>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 18 }}>
          <FilterChip label="SQUAD" count={counts.total} active={filter === 'all'} activeColor={colors.textPrimary} activeBg={colors.neutralFill3} onPress={() => setFilter('all')} />
          <FilterChip label="READY" count={counts.green} active={filter === 'green'} activeColor={colors.success} activeBg={riskTierColors.green.bg} onPress={() => setFilter('green')} />
          <FilterChip label="MONITOR" count={counts.amber} active={filter === 'amber'} activeColor={colors.warning} activeBg={riskTierColors.amber.bg} onPress={() => setFilter('amber')} />
          <FilterChip label="FLAGGED" count={counts.red} active={filter === 'red'} activeColor={colors.accent} activeBg={riskTierColors.red.bg} onPress={() => setFilter('red')} />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <UIText weight="semibold" size={12} color={colors.textSecondary} letterSpacing={0.06}>{listTitle}</UIText>
          <MonoText size={11} color={colors.textSecondaryLight}>SORTED BY RISK</MonoText>
        </View>

        <View style={{ gap: 9 }}>
          {visible.map((p) => {
            const flagColor = riskTierColors[p.riskTier].text;
            return (
              <PressableScale key={p.athleteId} onPress={() => rootNav.navigate('PlayerDetail', { athleteId: p.athleteId })}>
                <View style={{ backgroundColor: colors.cardBg, borderRadius: 16, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 13, borderLeftWidth: 4, borderLeftColor: flagColor }}>
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: riskTierColors[p.riskTier].bg, alignItems: 'center', justifyContent: 'center' }}>
                    <UIText weight="semibold" size={13} color={flagColor}>{p.initials}</UIText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                      <UIText weight="semibold" size={14.5}>{p.name}</UIText>
                      <MonoText size={9} color={colors.textSecondaryLight}>{p.roleShort}</MonoText>
                    </View>
                    <MonoText size={10.5} color={p.riskTier === 'green' ? colors.textSecondaryLight : flagColor} style={{ marginTop: 2 }}>{p.note}</MonoText>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <MonoText weight="semibold" size={18} color={flagColor}>{p.readiness}</MonoText>
                    <MonoText size={9} color={colors.textSecondaryLight} style={{ marginTop: 1 }}>ACWR {p.acwr.toFixed(2)}</MonoText>
                  </View>
                </View>
              </PressableScale>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FilterChip({
  label,
  count,
  active,
  activeColor,
  activeBg,
  onPress,
}: {
  label: string;
  count: number;
  active: boolean;
  activeColor: string;
  activeBg: string;
  onPress: () => void;
}) {
  return (
    <PressableScale onPress={onPress} style={{ flex: 1 }}>
      <View
        style={{
          backgroundColor: active ? activeBg : colors.cardBg,
          borderWidth: 1.5,
          borderColor: active ? activeColor : colors.borderStrong,
          borderRadius: 16,
          paddingVertical: 13,
          paddingHorizontal: 6,
          alignItems: 'center',
        }}
      >
        <MonoText weight="semibold" size={22} color={activeColor}>{count}</MonoText>
        <UIText size={9.5} color={colors.textSecondary} weight="semibold" letterSpacing={0.03} style={{ marginTop: 2 }}>{label}</UIText>
      </View>
    </PressableScale>
  );
}
