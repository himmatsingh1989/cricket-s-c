import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { SquadStatusScreen } from '../screens/coach/squad/SquadStatusScreen';
import { WeekPlannerScreen } from '../screens/coach/planner/WeekPlannerScreen';
import { colors } from '../theme/colors';
import { fontFamily } from '../theme/typography';
import type { CoachTabParamList } from './types';

const Tab = createBottomTabNavigator<CoachTabParamList>();

export function CoachTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.cardBg, borderTopColor: colors.border, height: 74, paddingTop: 10, paddingHorizontal: 10 },
        tabBarItemStyle: { marginHorizontal: 4, borderRadius: 14 },
        tabBarActiveBackgroundColor: colors.dark,
        tabBarLabelStyle: { fontFamily: fontFamily.displaySemiBold, fontSize: 13 },
        tabBarIconStyle: { width: 0, height: 0 },
      }}
    >
      <Tab.Screen name="Squad" component={SquadStatusScreen} />
      <Tab.Screen name="Planner" component={WeekPlannerScreen} />
    </Tab.Navigator>
  );
}
