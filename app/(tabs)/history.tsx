import { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, useTheme, Snackbar } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HistoryItem } from '../../components/HistoryItem';
import { getHistory, clearHistory, removeHistoryEntry, type HistoryEntry } from '../../utils/storage';
import { SPACING, SPACING_SM, SPACING_LG, SPACING_XL, BORDER_RADIUS_SM } from '../../constants/layout';
import { neuExtrude } from '../../utils/neumorphism';

export default function HistoryScreen() {
  const theme = useTheme();
  const isDark = theme.dark;
  const styles = makeStyles(theme, isDark);

  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  async function loadHistory() {
    const data = await getHistory();
    setHistory(data);
  }

  const handleDelete = useCallback(async (id: string) => {
    await removeHistoryEntry(id);
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearAll = useCallback(async () => {
    await clearHistory();
    setHistory([]);
    setSnackbarMessage('Historial eliminado.');
    setSnackbarVisible(true);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Animated.View entering={FadeInDown.springify()} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text variant="headlineMedium" style={styles.title}>
              Historial
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              {history.length > 0
                ? `${history.length} cálculo${history.length !== 1 ? 's' : ''} guardado${history.length !== 1 ? 's' : ''}`
                : 'Sin cálculos aún'}
            </Text>
          </View>
          {history.length > 0 && (
            <Button
              mode="text"
              onPress={handleClearAll}
              textColor={theme.colors.error}
              icon="delete-sweep-outline"
              labelStyle={styles.clearLabel}
            >
              Limpiar
            </Button>
          )}
        </View>
      </Animated.View>

      {history.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="history" size={64} color={theme.colors.outline} />
          <Text variant="bodyLarge" style={styles.emptyText}>
            No hay cálculos en el historial
          </Text>
          <Text variant="bodyMedium" style={styles.emptySubtext}>
            Los resultados se guardarán automáticamente
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HistoryItem item={item} onDelete={handleDelete} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        style={styles.snackbar}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}

const makeStyles = (theme: MD3Theme, isDark: boolean) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: SPACING_LG,
      paddingBottom: SPACING_SM,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontWeight: '700',
      letterSpacing: -0.5,
      color: theme.colors.onSurface,
    },
    subtitle: {
      color: theme.colors.onSurfaceVariant,
      marginTop: 2,
    },
    clearLabel: {
      fontSize: 13,
    },
    list: {
      padding: SPACING_LG,
      paddingTop: SPACING_SM,
      paddingBottom: SPACING_XL * 2,
    },
    empty: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 80,
    },
    emptyText: {
      color: theme.colors.onSurfaceVariant,
      marginTop: SPACING,
      fontWeight: '500',
    },
    emptySubtext: {
      color: theme.colors.outline,
      marginTop: 4,
    },
    snackbar: {
      borderRadius: BORDER_RADIUS_SM,
      marginBottom: 16,
    },
  });
