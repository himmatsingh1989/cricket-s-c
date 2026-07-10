import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../../components/Card';
import { PressableScale } from '../../../components/PressableScale';
import { LoadingState } from '../../../components/ScreenState';
import { MonoText, UIText } from '../../../components/Text';
import { ToggleSwitch } from '../../../components/ToggleSwitch';
import type { AthleteRootStackParamList } from '../../../navigation/types';
import { useSettings, useUpdateSettings } from '../../../queries';
import { useAuthStore } from '../../../state/authStore';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import type { SettingsState, Units } from '../../../types';

type Props = NativeStackScreenProps<AthleteRootStackParamList, 'Settings'>;

const NOTIF_META: { key: keyof SettingsState['notifications']; label: string; hint: string }[] = [
  { key: 'sessionReminders', label: 'Session reminders', hint: 'Nudge before scheduled training' },
  { key: 'loadAlerts', label: 'Load & readiness alerts', hint: 'ACWR spikes, low readiness days' },
  { key: 'coachMessages', label: 'Coach messages', hint: 'Direct messages from your S&C coach' },
  { key: 'achievements', label: 'Achievements', hint: 'PBs and streak milestones' },
];

export function SettingsScreen({ navigation }: Props) {
  const athleteId = useAuthStore((s) => s.athleteId);
  const logout = useAuthStore((s) => s.logout);
  const switchToCoachView = useAuthStore((s) => s.switchToCoachView);
  const { data: settings, isLoading } = useSettings(athleteId);
  const updateSettings = useUpdateSettings(athleteId);

  if (isLoading || !settings) return <LoadingState />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: spacing.screenH, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.borderStrong }}>
        <PressableScale onPress={() => navigation.goBack()}>
          <UIText size={18} color={colors.textSecondary}>←</UIText>
        </PressableScale>
        <UIText weight="semibold" size={16}>Settings</UIText>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.screenH, paddingTop: 16, paddingBottom: 24 }}>
        <MonoText weight="semibold" size={11} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginBottom: 10 }}>NOTIFICATIONS</MonoText>
        <Card style={{ paddingVertical: 2, paddingHorizontal: 18, marginBottom: 20 }}>
          {NOTIF_META.map((n, i) => (
            <View key={n.key} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: i < NOTIF_META.length - 1 ? 1 : 0, borderBottomColor: colors.border }}>
              <View>
                <UIText weight="medium" size={13.5}>{n.label}</UIText>
                <MonoText size={10} color={colors.textSecondaryLight} style={{ marginTop: 2 }}>{n.hint}</MonoText>
              </View>
              <ToggleSwitch
                value={settings.notifications[n.key]}
                onValueChange={(value) => updateSettings.mutate({ notifications: { ...settings.notifications, [n.key]: value } })}
              />
            </View>
          ))}
        </Card>

        <MonoText weight="semibold" size={11} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginBottom: 10 }}>UNITS</MonoText>
        <View style={{ flexDirection: 'row', gap: 9, marginBottom: 20 }}>
          {(['metric', 'imperial'] as Units[]).map((u) => {
            const selected = settings.units === u;
            return (
              <PressableScale key={u} style={{ flex: 1 }} onPress={() => updateSettings.mutate({ units: u })}>
                <View style={{ backgroundColor: selected ? colors.dark : colors.cardBg, borderWidth: 1.5, borderColor: selected ? colors.dark : colors.borderStrong, borderRadius: 14, padding: 13, alignItems: 'center' }}>
                  <UIText weight="semibold" size={13.5} color={selected ? colors.white : colors.textPrimary}>{u === 'metric' ? 'Metric' : 'Imperial'}</UIText>
                  <MonoText size={9.5} color={selected ? 'rgba(255,255,255,0.55)' : colors.textSecondaryLight} style={{ marginTop: 2 }}>
                    {u === 'metric' ? 'KG · CM · KM/H' : 'LB · IN · MPH'}
                  </MonoText>
                </View>
              </PressableScale>
            );
          })}
        </View>

        <MonoText weight="semibold" size={11} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginBottom: 10 }}>CONNECTED DEVICES</MonoText>
        <Card style={{ paddingVertical: 2, paddingHorizontal: 18, marginBottom: 20 }}>
          {(['whoop', 'garmin'] as const).map((d, i, arr) => {
            const on = settings.devices[d];
            return (
              <View key={d} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 14, borderBottomWidth: i < arr.length - 1 ? 1 : 0, borderBottomColor: colors.border }}>
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: on ? colors.dark : colors.neutralFill3, alignItems: 'center', justifyContent: 'center' }}>
                  <UIText size={14} color={on ? colors.white : colors.textPrimary}>{d === 'whoop' ? 'W' : 'G'}</UIText>
                </View>
                <View style={{ flex: 1 }}>
                  <UIText weight="medium" size={13.5}>{d === 'whoop' ? 'Whoop' : 'Garmin'}</UIText>
                  <MonoText size={10} color={on ? colors.success : colors.textSecondaryLight} style={{ marginTop: 2 }}>
                    {on ? 'Connected · syncing HRV & sleep' : 'Not connected'}
                  </MonoText>
                </View>
                <PressableScale onPress={() => updateSettings.mutate({ devices: { ...settings.devices, [d]: !on } })}>
                  <MonoText size={11} color={on ? colors.textSecondaryLight : colors.accent}>{on ? 'Disconnect' : 'Connect'}</MonoText>
                </PressableScale>
              </View>
            );
          })}
        </Card>

        <MonoText weight="semibold" size={11} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginBottom: 10 }}>ACCOUNT</MonoText>
        <Card style={{ paddingVertical: 2, paddingHorizontal: 18 }}>
          <Row label="Email" value="arjun.kohli@email.com" />
          <Row label="Squad" value="State · First-class" last />
          <PressableScale onPress={logout}>
            <View style={{ paddingVertical: 14 }}>
              <UIText weight="medium" size={13.5} color={colors.accent}>Log out</UIText>
            </View>
          </PressableScale>
        </Card>

        {/* No coach login flow exists yet in the design — this is a dev-only way to preview
            the coach app until that's designed. See src/state/authStore.ts. */}
        <MonoText weight="semibold" size={11} color={colors.textSecondaryLight} letterSpacing={0.05} style={{ marginTop: 20, marginBottom: 10 }}>DEMO</MonoText>
        <Card style={{ paddingVertical: 2, paddingHorizontal: 18 }}>
          <PressableScale onPress={switchToCoachView}>
            <View style={{ paddingVertical: 14 }}>
              <UIText weight="medium" size={13.5}>View as Coach →</UIText>
            </View>
          </PressableScale>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
      <UIText size={13.5}>{label}</UIText>
      <MonoText size={12} color={colors.textSecondaryLight}>{value}</MonoText>
    </View>
  );
}
