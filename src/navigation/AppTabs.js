import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/App/HomeScreen';
import HabitsStack from './HabitsStack';
import ProgressScreen from '../screens/App/ProgressScreen';
import ProfileScreen from '../screens/App/ProfileScreen';
import { colors } from '../theme/designSystem';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 12
        },
        tabBarStyle: {
          height: 56 + (insets.bottom || 0),
          paddingBottom: (insets.bottom || 0) + 4,
          paddingTop: 6,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB'
        }
      }}
    >
      <Tab.Screen name="Dashboard" component={HomeScreen} />
      <Tab.Screen name="Hábitos" component={HabitsStack} />
      <Tab.Screen name="Progresso" component={ProgressScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

