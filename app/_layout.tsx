import React from 'react';
import { Stack } from 'expo-router';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { SubscriptionProvider } from '../context/SubscriptionContext';
import { StatusBar } from 'expo-status-bar';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6C63FF',
    secondary: '#FFB86C',
    background: '#F8F9FE',
  },
};

export default function RootLayout() {
  return (
    <SubscriptionProvider>
      <PaperProvider theme={theme}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="paywall" options={{ presentation: 'modal' }} />
          <Stack.Screen name="mood" options={{ presentation: 'modal' }} />
        </Stack>
      </PaperProvider>
    </SubscriptionProvider>
  );
}
