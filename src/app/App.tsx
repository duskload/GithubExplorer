import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider, useAppTheme } from '../shared/theme/ThemeProvider.tsx';
import { configureOnlineManager } from '../shared/network/connectivity';
import { OfflineBanner } from '../shared/components/OfflineBanner';
import { NavigationRoot } from './navigation/NavigationRoot.tsx';

configureOnlineManager();

// Keep the cache outside render so navigation does not recreate in-flight queries.
const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: 5 * 60_000 } },
});

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <ThemedNavigation />
        </QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function ThemedNavigation() {
  const { colors, isDark } = useAppTheme();
  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
      primary: colors.accent,
    },
  };
  return (
    <View style={[styles.app, { backgroundColor: colors.background }]}>
      <SafeAreaProvider style={styles.navigation}>
        <NavigationContainer theme={navigationTheme}>
          <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
          <NavigationRoot />
        </NavigationContainer>
      </SafeAreaProvider>
      <OfflineBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  navigation: { flex: 1 },
});
