import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { AthleteTabNavigator } from './AthleteTabNavigator';
import { WellnessCheckinScreen } from '../screens/athlete/wellness/WellnessCheckinScreen';
import { SessionOverviewScreen } from '../screens/athlete/train/SessionOverviewScreen';
import { ActiveExerciseScreen } from '../screens/athlete/train/ActiveExerciseScreen';
import { ExerciseDetailScreen } from '../screens/athlete/train/ExerciseDetailScreen';
import { SessionCompleteScreen } from '../screens/athlete/train/SessionCompleteScreen';
import { ProfileScreen } from '../screens/athlete/profile/ProfileScreen';
import { SettingsScreen } from '../screens/athlete/settings/SettingsScreen';
import { InboxScreen } from '../screens/athlete/inbox/InboxScreen';
import type { AthleteRootStackParamList } from './types';

const Stack = createNativeStackNavigator<AthleteRootStackParamList>();

export function AthleteNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={AthleteTabNavigator} />
      {/* Full-screen takeovers — pushed above the tabs, so the tab bar is hidden while active. */}
      <Stack.Screen name="WellnessCheckin" component={WellnessCheckinScreen} options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="SessionOverview" component={SessionOverviewScreen} />
      <Stack.Screen name="ActiveExercise" component={ActiveExerciseScreen} />
      <Stack.Screen name="SessionComplete" component={SessionCompleteScreen} />
      {/* Modals */}
      <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Inbox" component={InboxScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
