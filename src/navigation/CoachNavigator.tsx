import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { CoachTabNavigator } from './CoachTabNavigator';
import { PlayerDetailScreen } from '../screens/coach/squad/PlayerDetailScreen';
import { MessageComposerScreen } from '../screens/coach/composer/MessageComposerScreen';
import type { CoachRootStackParamList } from './types';

const Stack = createNativeStackNavigator<CoachRootStackParamList>();

export function CoachNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={CoachTabNavigator} />
      <Stack.Screen
        name="PlayerDetail"
        component={PlayerDetailScreen}
        options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="MessageComposer" component={MessageComposerScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
