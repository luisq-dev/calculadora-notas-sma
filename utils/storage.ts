import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@sma_history';
const LAST_CALC_KEY = '@sma_last_calc';
const THEME_KEY = '@sma_theme';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface HistoryEntry {
  id: string;
  type: 'calculator' | 'needs';
  date: string;
  timestamp: number;
  inputs: Record<string, number>;
  result: string;
  asignatura?: string;
  finalNote?: number;
  details?: {
    corte1Aport: number;
    corte2Aport: number;
    corte3Aport: number;
    cortesSum: number;
    parcialAport: number;
  };
}

export async function getHistory(): Promise<HistoryEntry[]> {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function addHistoryEntry(entry: HistoryEntry): Promise<void> {
  try {
    const history = await getHistory();
    history.unshift(entry);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
  } catch {}
}

export async function removeHistoryEntry(id: string): Promise<void> {
  try {
    const history = await getHistory();
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history.filter((e) => e.id !== id)));
  } catch {}
}

export async function clearHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch {}
}

export async function getLastCalculation(): Promise<HistoryEntry | null> {
  try {
    const data = await AsyncStorage.getItem(LAST_CALC_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function saveLastCalculation(entry: HistoryEntry): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_CALC_KEY, JSON.stringify(entry));
  } catch {}
}

export async function clearLastCalculation(): Promise<void> {
  try {
    await AsyncStorage.removeItem(LAST_CALC_KEY);
  } catch {}
}

export async function getThemePreference(): Promise<ThemeMode> {
  try {
    const data = await AsyncStorage.getItem(THEME_KEY);
    return (data as ThemeMode) || 'system';
  } catch {
    return 'system';
  }
}

export async function saveThemePreference(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_KEY, mode);
  } catch {}
}
