import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import { messageTemplatesByTier, riskTierStatusLabel } from '../../../domain';
import type { CoachRootStackParamList } from '../../../navigation/types';
import { useSendMessage, useSquad } from '../../../queries';
import { colors, riskTierColors } from '../../../theme/colors';

type Props = NativeStackScreenProps<CoachRootStackParamList, 'MessageComposer'>;

export function MessageComposerScreen({ route, navigation }: Props) {
  const { athleteId } = route.params;
  const { data: squad, isLoading } = useSquad();
  const athlete = squad?.find((p) => p.athleteId === athleteId);
  const sendMessage = useSendMessage();

  const [input, setInput] = useState('');
  const [sent, setSent] = useState('');

  if (isLoading || !athlete) return <LoadingState />;
  const flagColor = riskTierColors[athlete.riskTier];
  const content = messageTemplatesByTier[athlete.riskTier];

  const handleSend = () => {
    if (!input) return;
    sendMessage.mutate({ athleteId, text: input });
    setSent(input);
    setInput('');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 22, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.borderStrong }}>
        <PressableScale onPress={() => navigation.goBack()}>
          <UIText size={18} color={colors.textSecondary}>←</UIText>
        </PressableScale>
        <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: flagColor.bg, alignItems: 'center', justifyContent: 'center' }}>
          <UIText weight="semibold" size={13} color={flagColor.text}>{athlete.initials}</UIText>
        </View>
        <View style={{ flex: 1 }}>
          <UIText weight="semibold" size={15}>{athlete.name}</UIText>
          <MonoText size={10} color={flagColor.text}>{riskTierStatusLabel(athlete.riskTier)} · {athlete.roleLabel}</MonoText>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 22, flexGrow: 1, justifyContent: 'flex-end' }}>
        <View style={{ alignSelf: 'center', backgroundColor: colors.neutralFill2, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 14, marginBottom: 16 }}>
          <MonoText size={10} color={colors.textSecondary}>TODAY · 9:41</MonoText>
        </View>
        <View style={{ backgroundColor: colors.infoTintBg, borderRadius: 16, borderBottomLeftRadius: 4, padding: 14, maxWidth: '82%', alignSelf: 'flex-start' }}>
          <MonoText weight="semibold" size={9.5} color={colors.infoText} letterSpacing={0.04} style={{ marginBottom: 4 }}>AUTO · LOAD ALERT</MonoText>
          <UIText size={13} style={{ lineHeight: 19 }}>{content.alert}</UIText>
        </View>

        {sent ? (
          <View style={{ backgroundColor: colors.accent, borderRadius: 16, borderBottomRightRadius: 4, padding: 14, maxWidth: '82%', alignSelf: 'flex-end', marginTop: 12 }}>
            <UIText size={13} color={colors.white} style={{ lineHeight: 19 }}>{sent}</UIText>
          </View>
        ) : null}
      </ScrollView>

      <View style={{ paddingHorizontal: 22 }}>
        <MonoText weight="semibold" size={9.5} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginBottom: 9 }}>QUICK REPLIES · TAP TO INSERT</MonoText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {content.templates.map((t) => {
            const selected = input === t;
            return (
              <PressableScale key={t} onPress={() => setInput(t)}>
                <View style={{ backgroundColor: selected ? colors.dark : colors.cardBg, borderWidth: 1.5, borderColor: selected ? colors.dark : '#d9d5cd', borderRadius: 22, paddingVertical: 9, paddingHorizontal: 14 }}>
                  <UIText weight="medium" size={12} color={selected ? colors.white : colors.textPrimary}>{t}</UIText>
                </View>
              </PressableScale>
            );
          })}
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, paddingVertical: 10, paddingBottom: 22, borderTopWidth: 1, borderTopColor: colors.borderStrong, backgroundColor: colors.cardBg }}>
        <View style={{ flex: 1, backgroundColor: colors.neutralFill3, borderRadius: 22, paddingVertical: 12, paddingHorizontal: 16 }}>
          <UIText size={13} color={input ? colors.textPrimary : colors.textSecondaryLight}>{input || 'Message…'}</UIText>
        </View>
        <PressableScale onPress={handleSend}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: input ? colors.accent : '#d9d5cd', alignItems: 'center', justifyContent: 'center' }}>
            <UIText size={17} color={colors.white}>↑</UIText>
          </View>
        </PressableScale>
      </View>
    </SafeAreaView>
  );
}
