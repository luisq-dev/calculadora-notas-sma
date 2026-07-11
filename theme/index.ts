import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';

const font = configureFonts({
  config: {
    fontFamily: 'System',
  },
});

const shared = {
  roundness: 16,
  version: 3,
  fonts: font,
} as const;

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  ...shared,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2563EB',
    primaryContainer: '#BFC9E0',
    onPrimaryContainer: '#1E3A5F',
    secondary: '#6366F1',
    secondaryContainer: '#C7C8E0',
    onSecondaryContainer: '#1E1B4B',
    tertiary: '#7C3AED',
    tertiaryContainer: '#D0C4E0',
    surface: '#E4EBF5',
    surfaceVariant: '#D5DEE8',
    background: '#E4EBF5',
    error: '#DC2626',
    errorContainer: '#E0C0C0',
    onErrorContainer: '#7F1D1D',
    outline: '#C4CDD8',
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: '#E4EBF5',
      level1: '#E4EBF5',
      level2: '#E4EBF5',
    },
  },
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  ...shared,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#60A5FA',
    primaryContainer: '#2A3A5A',
    onPrimaryContainer: '#DBEAFE',
    secondary: '#A5B4FC',
    secondaryContainer: '#353560',
    onSecondaryContainer: '#E0E7FF',
    tertiary: '#A78BFA',
    tertiaryContainer: '#3D2D60',
    surface: '#2D3039',
    surfaceVariant: '#383B45',
    background: '#2D3039',
    error: '#EF4444',
    errorContainer: '#5A3030',
    onErrorContainer: '#FEE2E2',
    outline: '#40434E',
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: '#2D3039',
      level1: '#2D3039',
      level2: '#2D3039',
    },
  },
};

export type AppTheme = typeof lightTheme;
