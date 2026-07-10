import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../components/PressableScale';
import { PrimaryButton } from '../../components/PrimaryButton';
import { MonoText, UIText } from '../../components/Text';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';
import { fontFamily } from '../../theme/typography';
import type { OnboardingStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../state/authStore';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'SignIn'>;

export function SignInScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);
  const enterAthleteApp = useAuthStore((s) => s.enterAthleteApp);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.screenBg }}>
      <View style={{ paddingHorizontal: spacing.xxl, paddingTop: 6 }}>
        <PressableScale onPress={() => navigation.goBack()}>
          <UIText size={18} color={colors.textSecondary}>←</UIText>
        </PressableScale>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: spacing.xxl, paddingBottom: 40 }}>
        <MonoText weight="semibold" size={12} color={colors.accent} letterSpacing={2}>WELCOME BACK</MonoText>
        <UIText weight="bold" size={32} style={{ marginTop: 12, marginBottom: 26, letterSpacing: -0.6, lineHeight: 34 }}>
          Log in to{'\n'}your training.
        </UIText>

        <View style={{ gap: 12 }}>
          <Field
            label="EMAIL"
            value={email}
            onChangeText={setEmail}
            focused={emailFocused}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            placeholder="you@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Field
            label="PASSWORD"
            value={password}
            onChangeText={setPassword}
            focused={passFocused}
            onFocus={() => setPassFocused(true)}
            onBlur={() => setPassFocused(false)}
            placeholder="••••••••"
            secureTextEntry
          />
        </View>

        <UIText size={12} color={colors.textSecondary} style={{ textAlign: 'right', marginTop: 12 }}>
          Forgot password?
        </UIText>

        <View style={{ marginTop: 22 }}>
          <PrimaryButton label="Log in →" variant="dark" onPress={enterAthleteApp} />
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 22 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.neutralFill1 }} />
          <MonoText size={10} color={colors.textSecondaryLight}>OR</MonoText>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.neutralFill1 }} />
        </View>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton label="Create a new account" variant="outline" onPress={() => navigation.navigate('Welcome')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
}

function Field({ label, value, onChangeText, focused, onFocus, onBlur, placeholder, secureTextEntry, keyboardType, autoCapitalize }: FieldProps) {
  return (
    <View
      style={{
        backgroundColor: colors.cardBg,
        borderWidth: 1.5,
        borderColor: focused ? colors.accent : colors.borderStrong,
        borderRadius: radius.button - 1,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
    >
      <MonoText weight="semibold" size={10} color={colors.textSecondaryLight} letterSpacing={0.04}>
        {label}
      </MonoText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor="rgba(0,0,0,0.35)"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={{ fontFamily: fontFamily.mono, fontSize: 14, marginTop: 4, padding: 0, color: colors.textPrimary }}
      />
    </View>
  );
}
