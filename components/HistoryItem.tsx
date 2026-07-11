import { View, StyleSheet } from 'react-native';
import { Text, useTheme, IconButton } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import Animated, { FadeInRight, FadeOutLeft, Layout } from 'react-native-reanimated';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { BORDER_RADIUS, BORDER_RADIUS_SM, SPACING, SPACING_SM, scale } from '../constants/layout';
import { getNoteColor, getNoteColorDark } from '../utils/calculations';
import { neuExtrude } from '../utils/neumorphism';
import type { HistoryEntry } from '../utils/storage';

interface HistoryItemProps {
  item: HistoryEntry;
  onDelete?: (id: string) => void;
}

export function HistoryItem({ item, onDelete }: HistoryItemProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const noteColor =
    item.finalNote !== undefined
      ? isDark
        ? getNoteColorDark(item.finalNote)
        : getNoteColor(item.finalNote)
      : theme.colors.primary;
  const styles = makeStyles(theme, noteColor);
  const neuExt = neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 5, intensity: 0.8 });

  const date = new Date(item.timestamp);
  const formattedDate = format(date, "d 'de' MMM '·' HH:mm", { locale: es });

  return (
    <Animated.View
      entering={FadeInRight.springify()}
      exiting={FadeOutLeft.springify()}
      layout={Layout.springify()}
    >
      <View style={[styles.card, neuExt]}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text variant="labelSmall" style={styles.badge}>
              {item.type === 'calculator' ? 'Calculadora' : '¿Cuánto necesito?'}
            </Text>
            {item.asignatura && (
              <Text variant="labelSmall" style={styles.asignatura} numberOfLines={1}>
                {item.asignatura}
              </Text>
            )}
            <Text variant="bodySmall" style={styles.date}>
              {formattedDate}
            </Text>
          </View>
          {onDelete && (
            <IconButton
              icon="delete-outline"
              size={18}
              onPress={() => onDelete(item.id)}
              iconColor={theme.colors.error}
            />
          )}
        </View>

        <View style={styles.details}>
          {item.type === 'calculator' ? (
            <View style={styles.inputsRow}>
              <InputChip label="C1" value={item.inputs.corte1} theme={theme} isDark={isDark} />
              <InputChip label="C2" value={item.inputs.corte2} theme={theme} isDark={isDark} />
              <InputChip label="C3" value={item.inputs.corte3} theme={theme} isDark={isDark} />
              <InputChip label="P" value={item.inputs.parcial} theme={theme} isDark={isDark} />
            </View>
          ) : (
            <View style={styles.inputsRow}>
              <InputChip label="C1" value={item.inputs.corte1} theme={theme} isDark={isDark} />
              <InputChip label="C2" value={item.inputs.corte2} theme={theme} isDark={isDark} />
              <InputChip label="C3" value={item.inputs.corte3} theme={theme} isDark={isDark} />
              <InputChip label="Obj" value={item.inputs.target} theme={theme} isDark={isDark} />
            </View>
          )}
          <Text variant="titleMedium" style={styles.result}>
            {item.result}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

function InputChip({
  label,
  value,
  theme,
  isDark,
}: {
  label: string;
  value: number;
  theme: MD3Theme;
  isDark: boolean;
}) {
  return (
    <View style={[chipStyles(theme).chip, neuExtrude(isDark, { borderRadius: BORDER_RADIUS_SM, distance: 3, intensity: 0.5 })]}>
      <Text variant="labelSmall" style={chipStyles(theme).label}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={chipStyles(theme).value}>
        {value.toFixed(1)}
      </Text>
    </View>
  );
}

const chipStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    chip: {
      backgroundColor: theme.colors.surface,
      borderRadius: BORDER_RADIUS_SM,
      paddingHorizontal: scale(10),
      paddingVertical: scale(4),
      alignItems: 'center',
      minWidth: 48,
    },
    label: {
      color: theme.colors.onSurfaceVariant,
      marginBottom: 1,
    },
    value: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
  });

const makeStyles = (theme: MD3Theme, noteColor: string) =>
  StyleSheet.create({
    card: {
      padding: SPACING,
      marginBottom: SPACING_SM,
      backgroundColor: theme.colors.surface,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING_SM,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flex: 1,
      flexWrap: 'wrap',
    },
    badge: {
      backgroundColor: theme.colors.primaryContainer,
      color: theme.colors.onPrimaryContainer,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      overflow: 'hidden',
    },
    asignatura: {
      backgroundColor: theme.colors.secondaryContainer,
      color: theme.colors.onSecondaryContainer,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      overflow: 'hidden',
      fontWeight: '600',
      flexShrink: 1,
      maxWidth: 150,
    },
    date: {
      color: theme.colors.onSurfaceVariant,
    },
    details: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    inputsRow: {
      flexDirection: 'row',
      gap: 6,
    },
    result: {
      fontWeight: '700',
      color: noteColor,
    },
  });
