import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { SavedProvider } from './src/context/SavedContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </SavedProvider>
    </SafeAreaProvider>
  );
}
