import { View, StyleSheet } from 'react-native';
import { Text, useTheme, IconButton } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BORDER_RADIUS, SPACING, SPACING_SM, SPACING_LG, FONT_HERO, scale } from '../constants/layout';
import { getNoteColor, getNoteColorDark, MAX_NOTE } from '../utils/calculations';
import { neuExtrude } from '../utils/neumorphism';

interface ResultCardProps {
  finalNote: number;
  details: {
    corte1Aport: number;
    corte2Aport: number;
    corte3Aport: number;
    cortesSum: number;
    parcialAport: number;
  };
  onShare?: () => void;
}

export function ResultCard({ finalNote, details, onShare }: ResultCardProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const noteColor = isDark ? getNoteColorDark(finalNote) : getNoteColor(finalNote);
  const styles = makeStyles(theme, isDark, noteColor);

  const maxWeight = MAX_NOTE;
  const bars = [
    { label: 'Corte 1', value: details.corte1Aport, color: '#2563EB' },
    { label: 'Corte 2', value: details.corte2Aport, color: '#6366F1' },
    { label: 'Corte 3', value: details.corte3Aport, color: '#7C3AED' },
    { label: 'Parcial', value: details.parcialAport, color: '#2563EB' },
  ];

  return (
    <Animated.View entering={FadeInDown.delay(200).springify()}>
      <View style={[styles.card, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 7 })]}>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.headerTitle}>
            Resultado
          </Text>
          {onShare && (
            <IconButton
              icon="share-variant"
              size={scale(20)}
              onPress={onShare}
              iconColor={theme.colors.primary}
            />
          )}
        </View>

        <View style={styles.noteContainer}>
          <Text variant="headlineLarge" style={styles.noteValue}>
            {finalNote.toFixed(2)}
          </Text>
          <Text variant="bodyMedium" style={styles.noteLabel}>
            Nota Final
          </Text>
        </View>

        <View style={styles.progressSection}>
          {bars.map((bar) => (
            <View key={bar.label} style={styles.progressRow}>
              <Text variant="bodySmall" style={styles.progressLabel}>
                {bar.label}
              </Text>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.min((bar.value / maxWeight) * 100, 100)}%`,
                      backgroundColor: bar.color,
                    },
                  ]}
                />
              </View>
              <Text variant="bodySmall" style={styles.progressValue}>
                {bar.value.toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        <View style={styles.detailsContainer}>
          <DetailRow label="Aporte Primer Corte" value={details.corte1Aport} theme={theme} />
          <DetailRow label="Aporte Segundo Corte" value={details.corte2Aport} theme={theme} />
          <DetailRow label="Aporte Tercer Corte" value={details.corte3Aport} theme={theme} />
          <View style={styles.sumRow}>
            <Text variant="bodyLarge" style={styles.sumLabel}>
              Suma de los tres cortes
            </Text>
            <Text variant="bodyLarge" style={styles.sumValue}>
              {details.cortesSum.toFixed(2)}
            </Text>
          </View>
          <DetailRow label="Aporte Parcial Final" value={details.parcialAport} theme={theme} />
        </View>
      </View>
    </Animated.View>
  );
}

function DetailRow({
  label,
  value,
  theme,
}: {
  label: string;
  value: number;
  theme: MD3Theme;
}) {
  return (
    <View style={detailStyles(theme).row}>
      <Text variant="bodyMedium" style={detailStyles(theme).label}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={detailStyles(theme).value}>
        {value.toFixed(2)}
      </Text>
    </View>
  );
}

const detailStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 6,
    },
    label: {
      color: theme.colors.onSurfaceVariant,
    },
    value: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
  });

const makeStyles = (theme: MD3Theme, isDark: boolean, noteColor: string) =>
  StyleSheet.create({
    card: {
      padding: SPACING_LG,
      marginTop: SPACING_LG,
      backgroundColor: theme.colors.surface,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING_SM,
    },
    headerTitle: {
      fontWeight: '600',
      color: theme.colors.onSurfaceVariant,
    },
    noteContainer: {
      alignItems: 'center',
      paddingVertical: SPACING,
    },
    noteValue: {
      fontWeight: '800',
      color: noteColor,
      fontSize: FONT_HERO,
      lineHeight: FONT_HERO * 1.1,
      letterSpacing: -1,
    },
    noteLabel: {
      color: theme.colors.onSurfaceVariant,
      marginTop: 2,
    },
    progressSection: {
      marginBottom: SPACING,
      gap: 8,
    },
    progressRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    progressLabel: {
      width: 48,
      color: theme.colors.onSurfaceVariant,
      fontWeight: '500',
    },
    progressTrack: {
      flex: 1,
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.colors.surfaceVariant,
      overflow: 'hidden',
    },
    progressFill: {
      height: 8,
      borderRadius: 4,
    },
    progressValue: {
      width: 36,
      textAlign: 'right',
      color: theme.colors.onSurfaceVariant,
      fontWeight: '600',
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.outline,
      opacity: 0.5,
      marginVertical: SPACING_SM,
    },
    detailsContainer: {
      gap: 2,
    },
    sumRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 6,
      borderTopWidth: 1,
      borderTopColor: theme.colors.outline,
      marginTop: 4,
      paddingTop: 10,
    },
    sumLabel: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
    sumValue: {
      fontWeight: '700',
      color: theme.colors.onSurface,
    },
  });
