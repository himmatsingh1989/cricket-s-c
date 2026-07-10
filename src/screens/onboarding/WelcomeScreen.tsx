import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PressableScale } from '../../components/PressableScale';
import { PrimaryButton } from '../../components/PrimaryButton';
import { UIText } from '../../components/Text';
import { colors } from '../../theme/colors';
import type { OnboardingStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.dark }}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          right: -70,
          top: -40,
          width: 260,
          height: 260,
          borderRadius: 130,
          backgroundColor: colors.accent,
          opacity: 0.9,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          right: 40,
          top: 220,
          width: 120,
          height: 120,
          borderRadius: 60,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.15)',
        }}
      />
      <SafeAreaView style={{ flex: 1, justifyContent: 'flex-end', paddingHorizontal: 30, paddingBottom: 30 }}>
        <MonoKicker />
        <UIText weight="bold" size={44} color="#f6f5f2" style={{ marginTop: 14, marginBottom: 16, letterSpacing: -1, lineHeight: 46 }}>
          Train for the{'\n'}long game.
        </UIText>
        <UIText size={14} color="rgba(246,245,242,0.7)" style={{ maxWidth: 270, lineHeight: 20 }}>
          Strength, power and workload management built around the cricket season — and your body.
        </UIText>
        <View style={{ marginTop: 30 }}>
          <PrimaryButton label="Get started" variant="accent" onPress={() => navigation.navigate('StepRole')} />
        </View>
        <PressableScale onPress={() => navigation.navigate('SignIn')}>
          <UIText size={12.5} color="rgba(246,245,242,0.55)" style={{ textAlign: 'center', marginTop: 16 }}>
            Already have an account? <UIText weight="medium" size={12.5} color="#f6f5f2" style={{ textDecorationLine: 'underline' }}>Log in</UIText>
          </UIText>
        </PressableScale>
      </SafeAreaView>
    </View>
  );
}

function MonoKicker() {
  return (
    <UIText weight="semibold" size={12} color={colors.accent} style={{ letterSpacing: 2, fontFamily: 'IBMPlexMono_600SemiBold' }}>
      CRICKET S&C
    </UIText>
  );
}
