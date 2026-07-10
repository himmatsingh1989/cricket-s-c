import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useInbox, useMarkAllRead, useMarkNotificationRead } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import type { NotificationKind } from '../../../types';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'Inbox'>;

const ICON_BG: Record<NotificationKind, string> = { coach: colors.dark, alert: colors.successTintBg, session: colors.accentTintBg, pb: colors.warningTintBg, load: colors.infoTintBg };
const ICON_COLOR: Record<NotificationKind, string> = { coach: colors.white, alert: colors.success, session: colors.accent, pb: colors.warning, load: colors.infoText };

export function InboxScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const { data: inbox, isLoading } = useInbox(athleteId);
  const markRead = useMarkNotificationRead(athleteId);
  const markAll = useMarkAllRead(athleteId);

  if (isLoading || !inbox) return <LoadingState />;
  const allRead = inbox.every((n) => n.read);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.screenH, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.borderStrong }}>
        <PressableScale onPress={() => navigation.goBack()}>
          <UIText size={18} color={colors.textSecondary} style={{ width: 24 }}>←</UIText>
        </PressableScale>
        <UIText weight="semibold" size={16}>Inbox</UIText>
        <PressableScale onPress={() => markAll.mutate()}>
          <MonoText size={11} color={colors.accent}>{allRead ? 'All read' : 'Mark all read'}</MonoText>
        </PressableScale>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.screenH, gap: 10 }}>
        {inbox.map((n) => (
          <PressableScale key={n.id} onPress={() => !n.read && markRead.mutate(n.id)}>
            <View style={{ backgroundColor: n.read ? colors.neutralFill3 : colors.cardBg, borderRadius: 16, padding: 14, flexDirection: 'row', gap: 13, alignItems: 'flex-start' }}>
              <View style={{ width: 36, height: 36, borderRadius: 11, backgroundColor: ICON_BG[n.kind], alignItems: 'center', justifyContent: 'center' }}>
                <UIText size={15} color={ICON_COLOR[n.kind]}>{n.icon}</UIText>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <UIText weight="semibold" size={13.5} style={{ flex: 1 }}>{n.title}</UIText>
                  <MonoText size={9.5} color={colors.textSecondaryLight}>{n.timeLabel}</MonoText>
                </View>
                <UIText size={12} color={colors.textSecondaryDark} style={{ marginTop: 3, lineHeight: 17 }}>{n.body}</UIText>
              </View>
              {!n.read ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent, marginTop: 5 }} /> : null}
            </View>
          </PressableScale>
        ))}
        <MonoText size={10} color={colors.textSecondaryLight} style={{ textAlign: 'center', marginTop: 6 }}>— that's everything —</MonoText>
      </ScrollView>
    </SafeAreaView>
  );
}
