import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { View } from 'react-native';
import { HomeScreen } from '../screens/athlete/home/HomeScreen';
import { LoadScreen } from '../screens/athlete/load/LoadScreen';
import { WeekScreen } from '../screens/athlete/week/WeekScreen';
import { colors } from '../theme/colors';
import { fontFamily } from '../theme/typography';
import type { AthleteRootStackParamList, AthleteTabParamList } from './types';

const Tab = createBottomTabNavigator<AthleteTabParamList>();

/** The Train tab is an action, not a place — it always launches the full-screen session
 * flow (which hides the tab bar), so it never actually shows a "Train" tab screen body. */
function TrainRedirectScreen() {
  return <View />;
}

function TabIcon({ color }: { color: string }) {
  return <View style={{ width: 22, height: 22, borderRadius: 7, backgroundColor: color }} />;
}

export function AthleteTabNavigator() {
  const rootNav = useNavigation<NativeStackNavigationProp<AthleteRootStackParamList>>();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: 'rgba(0,0,0,0.3)',
        tabBarStyle: { backgroundColor: colors.cardBg, borderTopColor: colors.border, height: 78, paddingTop: 8 },
        tabBarLabelStyle: { fontFamily: fontFamily.displayMedium, fontSize: 9 },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: TabIcon }} />
      <Tab.Screen
        name="Train"
        component={TrainRedirectScreen}
        options={{ tabBarIcon: TabIcon }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            rootNav.navigate('SessionOverview');
          },
        }}
      />
      <Tab.Screen name="Load" component={LoadScreen} options={{ tabBarIcon: TabIcon }} />
      <Tab.Screen name="Week" component={WeekScreen} options={{ tabBarIcon: TabIcon }} />
    </Tab.Navigator>
  );
}
