import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { AthleteNavigator } from './AthleteNavigator';
import { CoachNavigator } from './CoachNavigator';
import { OnboardingNavigator } from './OnboardingNavigator';
import { useAuthStore } from '../state/authStore';

export function RootNavigator() {
  const mode = useAuthStore((s) => s.mode);

  return (
    <NavigationContainer>
      {mode === 'onboarding' && <OnboardingNavigator />}
      {mode === 'athlete' && <AthleteNavigator />}
      {mode === 'coach' && <CoachNavigator />}
    </NavigationContainer>
  );
}
