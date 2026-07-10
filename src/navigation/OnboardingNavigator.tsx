import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { WelcomeScreen } from '../screens/onboarding/WelcomeScreen';
import { SignInScreen } from '../screens/onboarding/SignInScreen';
import { StepRoleScreen } from '../screens/onboarding/StepRoleScreen';
import { StepFormatLevelScreen } from '../screens/onboarding/StepFormatLevelScreen';
import { StepGoalsScreen } from '../screens/onboarding/StepGoalsScreen';
import { StepBaselineScreen } from '../screens/onboarding/StepBaselineScreen';
import { StepSummaryScreen } from '../screens/onboarding/StepSummaryScreen';
import type { OnboardingStackParamList } from './types';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="StepRole" component={StepRoleScreen} />
      <Stack.Screen name="StepFormatLevel" component={StepFormatLevelScreen} />
      <Stack.Screen name="StepGoals" component={StepGoalsScreen} />
      <Stack.Screen name="StepBaseline" component={StepBaselineScreen} />
      <Stack.Screen name="StepSummary" component={StepSummaryScreen} />
    </Stack.Navigator>
  );
}
