import { View, Image, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { useTheme, IconButton, Text } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeMode } from '../../hooks/useThemeMode';
import { neuExtrude, neuInset } from '../../utils/neumorphism';

export default function TabLayout() {
  const theme = useTheme();
  const { isDark, cycleMode, mode } = useThemeMode();
  const styles = makeStyles(theme);

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        header: () => (
          <View style={[styles.header, neuExtrude(isDark, { borderRadius: 0, distance: 4, intensity: 0.6 })]}>
            <View style={styles.headerLeft}>
              <Image
                source={require('../../assets/Escudo_Unicartagena.png')}
                style={styles.headerLogo}
                resizeMode="contain"
              />
              <Text variant="titleMedium" style={styles.headerTitle}>
                SMA 5.0
              </Text>
            </View>
            <IconButton
              icon={() => (
                <MaterialCommunityIcons
                  name={
                    mode === 'dark'
                      ? 'weather-night'
                      : mode === 'light'
                      ? 'weather-sunny'
                      : 'theme-light-dark'
                  }
                  size={22}
                  color={theme.colors.onSurfaceVariant}
                />
              )}
              onPress={cycleMode}
              accessibilityLabel="Cambiar tema"
            />
          </View>
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 0,
          paddingTop: 4,
          paddingBottom: 8,
          height: 60,
          elevation: 0,
          shadowOpacity: 0,
          borderTopColor: 'transparent',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Necesito',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="help-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="calculator"
        options={{
          title: 'Calculadora',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="calculator-variant" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Historial',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="history" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'Acerca de',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="information-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const makeStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      paddingTop: 48,
      paddingBottom: 8,
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 0,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    headerLogo: {
      width: 28,
      height: 28,
    },
    headerTitle: {
      fontWeight: '700',
      color: theme.colors.onSurface,
      letterSpacing: -0.3,
    },
  });
