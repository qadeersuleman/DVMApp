import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useAppStore } from '../../core/state/appStore';
import { createAppTheme, type AppTheme } from '../../core/theme/tokens';

const ThemeContext = createContext<AppTheme | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const themeMode = useAppStore(state => state.themeMode);

  const theme = useMemo(() => {
    const isDark =
      themeMode === 'system' ? systemScheme === 'dark' : themeMode === 'dark';
    return createAppTheme(isDark);
  }, [systemScheme, themeMode]);

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
