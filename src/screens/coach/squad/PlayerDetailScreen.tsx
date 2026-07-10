import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import { riskTierStatusLabel } from '../../../domain';
import type { CoachRootStackParamList } from '../../../navigation/types';
import { useSquad } from '../../../queries';
import { colors, riskTierColors } from '../../../theme/colors';

type Props = NativeStackScreenProps<CoachRootStackParamList, 'PlayerDetail'>;

export function PlayerDetailScreen({ route, navigation }: Props) {
  const { athleteId } = route.params;
  const { data: squad, isLoading } = useSquad();
  const athlete = squad?.find((p) => p.athleteId === athleteId);

  if (isLoading || !athlete) return <LoadingState />;
  const flagColor = riskTierColors[athlete.riskTier];

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(20,20,20,0.4)' }} onPress={() => navigation.goBack()} />
      <SafeAreaView edges={['bottom']} style={{ backgroundColor: colors.screenBg, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 24, paddingTop: 10 }}>
        <View style={{ width: 38, height: 4, borderRadius: 2, backgroundColor: '#d9d5cd', alignSelf: 'center', marginBottom: 16 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: flagColor.bg, alignItems: 'center', justifyContent: 'center' }}>
            <UIText weight="semibold" size={16} color={flagColor.text}>{athlete.initials}</UIText>
          </View>
          <View style={{ flex: 1 }}>
            <UIText weight="bold" size={19} style={{ letterSpacing: -0.3 }}>{athlete.name}</UIText>
            <MonoText size={11} color={colors.textSecondary} style={{ marginTop: 2 }}>{athlete.roleLabel}</MonoText>
          </View>
          <View style={{ backgroundColor: flagColor.bg, borderRadius: 20, paddingVertical: 5, paddingHorizontal: 11 }}>
            <MonoText weight="semibold" size={11} color={flagColor.text}>{riskTierStatusLabel(athlete.riskTier)}</MonoText>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
          <Stat label="READINESS" value={String(athlete.readiness)} color={flagColor.text} />
          <Stat label="ACWR" value={athlete.acwr.toFixed(2)} color={flagColor.text} />
          <Stat label="BALLS 7D" value={String(athlete.ballsLast7d)} />
        </View>

        <View style={{ backgroundColor: flagColor.bg, borderLeftWidth: 3, borderLeftColor: flagColor.text, borderRadius: 12, padding: 15, marginBottom: 18 }}>
          <MonoText weight="semibold" size={10} color={flagColor.text} letterSpacing={0.05} style={{ marginBottom: 4 }}>RECOMMENDATION</MonoText>
          <UIText size={12.5} color="rgba(0,0,0,0.72)" style={{ lineHeight: 18 }}>{athlete.recommendation}</UIText>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <PressableScale style={{ flex: 1 }} onPress={() => navigation.goBack()}>
            <View style={{ borderWidth: 1.5, borderColor: '#d9d5cd', borderRadius: 15, padding: 14, alignItems: 'center' }}>
              <UIText weight="medium" size={14}>Close</UIText>
            </View>
          </PressableScale>
          <PressableScale style={{ flex: 1 }} onPress={() => navigation.navigate('MessageComposer', { athleteId })}>
            <View style={{ backgroundColor: colors.dark, borderRadius: 15, padding: 14, alignItems: 'center' }}>
              <UIText weight="semibold" size={14} color={colors.white}>Message athlete</UIText>
            </View>
          </PressableScale>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.cardBg, borderRadius: 14, padding: 13 }}>
      <MonoText weight="semibold" size={9.5} color={colors.textSecondaryLight} letterSpacing={0.04}>{label}</MonoText>
      <MonoText weight="semibold" size={22} color={color} style={{ marginTop: 3 }}>{value}</MonoText>
    </View>
  );
}
