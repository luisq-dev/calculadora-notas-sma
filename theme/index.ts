import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';

const font = configureFonts({
  config: {
    fontFamily: 'System',
  },
});

const shared = {
  roundness: 12,
  version: 3,
  fonts: font,
} as const;

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  ...shared,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2563EB',
    primaryContainer: '#DBEAFE',
    onPrimaryContainer: '#1E3A5F',
    secondary: '#6366F1',
    secondaryContainer: '#E0E7FF',
    onSecondaryContainer: '#1E1B4B',
    tertiary: '#7C3AED',
    tertiaryContainer: '#EDE9FE',
    surface: '#FFFFFF',
    surfaceVariant: '#F8FAFC',
    background: '#F1F5F9',
    error: '#DC2626',
    errorContainer: '#FEE2E2',
    onErrorContainer: '#7F1D1D',
    outline: '#CBD5E1',
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: '#FFFFFF',
      level1: '#F8FAFC',
      level2: '#F1F5F9',
    },
  },
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  ...shared,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#60A5FA',
    primaryContainer: '#1E3A5F',
    onPrimaryContainer: '#DBEAFE',
    secondary: '#A5B4FC',
    secondaryContainer: '#312E81',
    onSecondaryContainer: '#E0E7FF',
    tertiary: '#A78BFA',
    tertiaryContainer: '#4C1D95',
    surface: '#0F172A',
    surfaceVariant: '#1E293B',
    background: '#0A0A0F',
    error: '#EF4444',
    errorContainer: '#7F1D1D',
    onErrorContainer: '#FEE2E2',
    outline: '#334155',
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: '#0F172A',
      level1: '#1E293B',
      level2: '#1E293B',
    },
  },
};

export type AppTheme = typeof lightTheme;
