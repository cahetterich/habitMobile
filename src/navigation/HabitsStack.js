import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HabitsListScreen from '../screens/App/HabitsListScreen';
import NewHabitScreen from '../screens/App/NewHabitScreen';
import HabitDetailScreen from '../screens/App/HabitDetailScreen';

const Stack = createNativeStackNavigator();

export default function HabitsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HabitsList" component={HabitsListScreen} />
      <Stack.Screen name="NewHabit" component={NewHabitScreen} />
      <Stack.Screen name="HabitDetail" component={HabitDetailScreen} />
    </Stack.Navigator>
  );
}

