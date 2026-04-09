import { useEffect, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useGameSettings } from './useGameSettings';

export const useTheme = () => {
  const systemColorScheme = useColorScheme();
  const { settings } = useGameSettings();

  const getTheme = () => {
    if (settings.theme === 'auto') {
      return systemColorScheme || 'light';
    }
    return settings.theme;
  };

  const currentTheme = getTheme();
  const isDark = currentTheme === 'dark';

  // Memoize colors to prevent unnecessary recalculations
  const colors = useMemo(() => ({
    background: isDark ? '#1a1a1a' : '#eaf7ff',
    cardBackground: isDark ? '#2d2d2d' : '#ffffff',
    text: isDark ? '#ffffff' : '#2a6f97',
    textSecondary: isDark ? '#b0b0b0' : '#5a7f95',
    button: isDark ? '#4a90e2' : '#4a90e2',
    buttonText: isDark ? '#ffffff' : '#ffffff',
    border: isDark ? '#404040' : '#bde3ff',
    success: isDark ? '#2ecc71' : '#2ecc71',
    warning: isDark ? '#ffb703' : '#ffb703',
    error: isDark ? '#e74c3c' : '#e74c3c',
  }), [isDark]);

  // Debug logging - only log when theme actually changes
  useEffect(() => {
    console.log('THEME DEBUG - Current state:', {
      systemColorScheme,
      settingsTheme: settings.theme,
      currentTheme,
      isDark,
      background: colors.background,
      cardBackground: colors.cardBackground
    });
  }, [settings.theme, systemColorScheme, isDark, colors.background, colors.cardBackground]);

  return {
    colors,
    isDark,
    theme: getTheme(),
  };
};
