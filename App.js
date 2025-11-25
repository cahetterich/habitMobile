import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { HabitsProvider } from './src/context/HabitsContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <HabitsProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </HabitsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
