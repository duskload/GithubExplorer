import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';

import { darkColors, lightColors } from '../styles/colors';
import { useThemeStore } from './theme.store';
import type { ThemeMode } from './theme.store';

import type { AppColors } from '../styles/colors';

type ThemeContextValue = {
  colors: AppColors;
  isDark: boolean;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
};

const ThemeType = {
  light: 'light',
  dark: 'dark',
} as const;

const ThemeContext = createContext<ThemeContextValue | null>(null);

type Props = { children: React.ReactNode }

export function ThemeProvider({ children }: Props) {
  const systemScheme = useColorScheme();

  const mode = useThemeStore(state => state.mode);
  const setMode = useThemeStore(state => state.setMode);
  const [hydrated, setHydrated] = useState(() => useThemeStore.persist.hasHydrated());

  useEffect(() => {
    if (hydrated) {
      return;
    }
    let active = true;
    // A failed read still lets the app start, without writing over the saved choice.
    Promise.resolve(useThemeStore.persist.rehydrate())
      .catch(() => undefined)
      .then(() => {
        if (active) {
          setHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, [hydrated]);

  const isDark = (mode ?? systemScheme ?? ThemeType.light) === ThemeType.dark;

  const value = useMemo<ThemeContextValue>(
    () => ({
      colors: isDark ? darkColors : lightColors,
      isDark,
      mode,
      setMode,
      toggleMode: () => setMode(isDark ? ThemeType.light : ThemeType.dark),
    }),
    [isDark, mode, setMode],
  );

  if (!hydrated) {
    return <View style={isDark ? styles.darkSplash : styles.lightSplash} />;
  }

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }
  return theme;
}

const styles = StyleSheet.create({
  darkSplash: { flex: 1, backgroundColor: darkColors.background },
  lightSplash: { flex: 1, backgroundColor: lightColors.background },
});
