import { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { getThemePreference, saveThemePreference, type ThemeMode } from '../utils/storage';

interface ThemeContextValue {
  mode: ThemeMode;
  effective: 'light' | 'dark';
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  cycleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'system',
  effective: 'light',
  isDark: false,
  setMode: () => {},
  cycleMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');

  useEffect(() => {
    getThemePreference().then(setModeState);
  }, []);

  const effective: 'light' | 'dark' =
    mode === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : mode;
  const isDark = effective === 'dark';

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    saveThemePreference(newMode);
  };

  const cycleMode = () => {
    const next: Record<ThemeMode, ThemeMode> = {
      system: 'light',
      light: 'dark',
      dark: 'system',
    };
    setMode(next[mode]);
  };

  return (
    <ThemeContext.Provider value={{ mode, effective, isDark, setMode, cycleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  return useContext(ThemeContext);
}
