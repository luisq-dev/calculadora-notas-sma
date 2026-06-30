import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useThemeMode } from '../hooks/useThemeMode';
import { lightTheme, darkTheme } from '../theme';

function RootLayoutInner() {
  const { isDark } = useThemeMode();

  return (
    <PaperProvider theme={isDark ? darkTheme : lightTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </PaperProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <RootLayoutInner />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
