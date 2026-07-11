import { useState, useCallback, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, useTheme, Snackbar, IconButton } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { InputField } from '../../components/InputField';
import { needsSchema, type NeedsFormData, parseFormNumber } from '../../utils/validation';
import { calculateNeededPartial, MAX_NOTE, MIN_PASS } from '../../utils/calculations';
import { addHistoryEntry } from '../../utils/storage';
import { shareText } from '../../utils/share';
import { BORDER_RADIUS, SPACING, SPACING_SM, SPACING_LG, SPACING_XL, BORDER_RADIUS_SM, FONT_MD, FONT_XL } from '../../constants/layout';
import { neuExtrude, neuInset } from '../../utils/neumorphism';

export default function NeedsScreen() {
  const theme = useTheme();
  const isDark = theme.dark;
  const styles = makeStyles(theme, isDark);

  const [result, setResult] = useState<{
    needed: number;
    target: number;
    cortesTotal: number;
  } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info' | 'warning'>('info');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<NeedsFormData>({
    resolver: zodResolver(needsSchema),
    defaultValues: { asignatura: '', corte1: '', corte2: '', corte3: '', target: '' },
  });

  const corte1 = watch('corte1');
  const corte2 = watch('corte2');
  const corte3 = watch('corte3');
  const targetVal = watch('target');
  const asignatura = watch('asignatura');

  const allCortesFilled =
    corte1 && corte2 && corte3 &&
    !isNaN(parseFloat(corte1.replace(',', '.'))) &&
    !isNaN(parseFloat(corte2.replace(',', '.'))) &&
    !isNaN(parseFloat(corte3.replace(',', '.')));

  useEffect(() => {
    if (allCortesFilled && (!targetVal || targetVal === '')) {
      setValue('target', '3.0');
    }
  }, [corte1, corte2, corte3]);

  useEffect(() => {
    const n1 = parseFloat(corte1?.replace(',', '.'));
    const n2 = parseFloat(corte2?.replace(',', '.'));
    const n3 = parseFloat(corte3?.replace(',', '.'));
    const t = parseFloat(targetVal?.replace(',', '.'));

    if (
      !isNaN(n1) && !isNaN(n2) && !isNaN(n3) && !isNaN(t) &&
      n1 >= 0 && n1 <= 5 && n2 >= 0 && n2 <= 5 && n3 >= 0 && n3 <= 5 && t >= 0 && t <= 5
    ) {
      runCalculation(corte1, corte2, corte3, targetVal);
    }
  }, [corte1, corte2, corte3, targetVal]);

  function runCalculation(c1s: string, c2s: string, c3s: string, ts: string) {
    const c1 = parseFormNumber(c1s);
    const c2 = parseFormNumber(c2s);
    const c3 = parseFormNumber(c3s);
    const target = parseFormNumber(ts);

    const cortesTotal = (c1 + c2 + c3) * 0.20;
    const needed = calculateNeededPartial(c1, c2, c3, target);

    if (needed <= 0) {
      setResult(null);
      setMessage('Ya tienes asegurada esa nota.');
      setMessageType('success');
    } else if (needed > MAX_NOTE) {
      setResult(null);
      setMessage('Con las notas actuales no es posible alcanzar esa nota.');
      setMessageType('error');
    } else {
      const msg =
        needed < MIN_PASS
          ? `Necesitas sacar ${needed.toFixed(2)} en el parcial. ¡Es alcanzable!`
          : `Necesitas sacar ${needed.toFixed(2)} en el parcial.`;
      setResult({ needed, target, cortesTotal });
      setMessage(msg);
      setMessageType(needed >= 4.0 ? 'warning' : 'info');
    }
  }

  const onSubmit = useCallback(
    async (data: NeedsFormData) => {
      Keyboard.dismiss();
      runCalculation(data.corte1, data.corte2, data.corte3, data.target);

      const c1 = parseFormNumber(data.corte1);
      const c2 = parseFormNumber(data.corte2);
      const c3 = parseFormNumber(data.corte3);
      const target = parseFormNumber(data.target);
      const needed = calculateNeededPartial(c1, c2, c3, target);

      const entry = {
        id: Date.now().toString(),
        type: 'needs' as const,
        date: new Date().toISOString(),
        timestamp: Date.now(),
        inputs: { corte1: c1, corte2: c2, corte3: c3, target },
        result:
          needed > MAX_NOTE
            ? 'No es posible'
            : needed <= 0
            ? 'Asegurada'
            : `${needed.toFixed(2)}`,
        asignatura: data.asignatura?.trim() || undefined,
      };
      await addHistoryEntry(entry);
    },
    []
  );

  const onError = useCallback(() => {
    Keyboard.dismiss();
    setSnackbarMessage('Por favor, completa todos los campos correctamente.');
    setSnackbarVisible(true);
  }, []);

  const handleClear = useCallback(() => {
    reset({ asignatura: '', corte1: '', corte2: '', corte3: '', target: '' });
    setResult(null);
    setMessage(null);
    Keyboard.dismiss();
  }, [reset]);

  const handleShare = useCallback(async () => {
    if (!result) return;
    const lines = [
      `📊 ¿Cuánto necesito? SMA 5.0`,
    ];
    if (asignatura?.trim()) {
      lines.push(`Asignatura: ${asignatura.trim()}`);
    }
    lines.push(
      ``,
      `Suma cortes: ${result.cortesTotal.toFixed(2)}`,
      `Nota objetivo: ${result.target.toFixed(2)}`,
      ``,
      `🎯 Necesitas en el parcial: ${result.needed.toFixed(2)}`,
    );
    const text = lines.join('\n');

    const res = await shareText(text);
    if (res.copied) {
      setSnackbarMessage('Copiado al portapapeles.');
      setSnackbarVisible(true);
    } else if (!res.ok) {
      setSnackbarMessage('Error al compartir.');
      setSnackbarVisible(true);
    }
  }, [result, asignatura]);

  const messageColors = {
    success: theme.colors.primary,
    error: theme.colors.error,
    info: theme.colors.primary,
    warning: '#F97316',
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={typeof navigator === 'undefined' ? Keyboard.dismiss : undefined}
      >
          <View style={styles.form}>
            <InputField
              name="asignatura"
              label="Asignatura"
              control={control}
              error={errors.asignatura}
              index={0}
              keyboardType="default"
              placeholder="Nombre de la materia"
            />
            <InputField
              name="corte1"
              label="Primer Corte"
              subtitle="20%"
              control={control}
              error={errors.corte1}
              index={1}
            />
            <InputField
              name="corte2"
              label="Segundo Corte"
              subtitle="20%"
              control={control}
              error={errors.corte2}
              index={2}
            />
            <InputField
              name="corte3"
              label="Tercer Corte"
              subtitle="20%"
              control={control}
              error={errors.corte3}
              index={3}
            />
            <InputField
              name="target"
              label="Nota Objetivo"
              subtitle="5.0"
              control={control}
              error={errors.target}
              index={4}
            />
          </View>

          <View style={styles.buttons}>
            <View style={[styles.neuButtonWrapper, neuExtrude(isDark, { borderRadius: BORDER_RADIUS_SM, distance: 5, intensity: 0.9 })]}>
              <Button
                mode="contained"
                onPress={handleSubmit(onSubmit, onError)}
                style={[styles.button, { backgroundColor: theme.colors.primary }]}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
                icon="target"
                textColor="#FFFFFF"
              >
                Calcular
              </Button>
            </View>
            <View style={[styles.neuButtonWrapper, neuExtrude(isDark, { borderRadius: BORDER_RADIUS_SM, distance: 4, intensity: 0.7 })]}>
              <Button
                mode="outlined"
                onPress={handleClear}
                style={[styles.button, { backgroundColor: theme.colors.surface }]}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
                icon="close-circle-outline"
                textColor={theme.colors.onSurface}
              >
                Limpiar
              </Button>
            </View>
          </View>

          {message && (
            <Animated.View entering={FadeInDown.delay(150).springify()}>
              <View style={[styles.messageCard, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 5 }), { borderLeftColor: messageColors[messageType] }]}>
                <MaterialCommunityIcons
                  name={
                    messageType === 'success'
                      ? 'check-circle'
                      : messageType === 'error'
                      ? 'close-circle'
                      : messageType === 'warning'
                      ? 'alert-circle'
                      : 'information'
                  }
                  size={24}
                  color={messageColors[messageType]}
                />
                <Text variant="bodyLarge" style={[styles.messageText, { color: theme.colors.onSurface }]}>
                  {message}
                </Text>
              </View>
            </Animated.View>
          )}

          {result && (
            <Animated.View entering={FadeInDown.delay(300).springify()}>
              <View style={[styles.detailCard, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 6 })]}>
                <View style={styles.detailHeader}>
                  <Text variant="titleMedium" style={styles.detailTitle}>
                    Desglose
                  </Text>
                  <IconButton
                    icon="share-variant"
                    size={20}
                    onPress={handleShare}
                    iconColor={theme.colors.primary}
                  />
                </View>
                <View style={styles.detailRow}>
                  <Text variant="bodyMedium" style={styles.detailLabel}>
                    Suma actual de cortes (60%)
                  </Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {result.cortesTotal.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text variant="bodyMedium" style={styles.detailLabel}>
                    Nota objetivo
                  </Text>
                  <Text variant="bodyMedium" style={styles.detailValue}>
                    {result.target.toFixed(2)}
                  </Text>
                </View>
                <View style={[styles.detailRow, styles.detailRowHighlight]}>
                  <Text variant="bodyLarge" style={styles.detailLabelHighlight}>
                    Necesitas en el parcial (40%)
                  </Text>
                  <Text variant="bodyLarge" style={[styles.detailValueHighlight, { color: messageColors[messageType] }]}>
                    {result.needed.toFixed(2)}
                  </Text>
                </View>
              </View>
            </Animated.View>
          )}
        </ScrollView>

        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={3000}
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
    scrollContent: {
      padding: SPACING_LG,
      paddingBottom: SPACING_XL * 3,
    },
    form: {
      marginBottom: SPACING,
    },
    buttons: {
      flexDirection: 'row',
      gap: 12,
    },
    neuButtonWrapper: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    button: {
      borderRadius: BORDER_RADIUS_SM,
    },
    buttonContent: {
      paddingVertical: 6,
    },
    buttonLabel: {
      fontSize: FONT_MD,
      fontWeight: '600',
    },
    messageCard: {
      borderRadius: BORDER_RADIUS,
      padding: SPACING_LG,
      marginTop: SPACING_LG,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      borderLeftWidth: 4,
      backgroundColor: theme.colors.surface,
    },
    messageText: {
      flex: 1,
      fontWeight: '500',
    },
    detailCard: {
      padding: SPACING_LG,
      marginTop: SPACING,
      backgroundColor: theme.colors.surface,
    },
    detailHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING_SM,
    },
    detailTitle: {
      fontWeight: '600',
      color: theme.colors.onSurfaceVariant,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 6,
    },
    detailLabel: {
      color: theme.colors.onSurfaceVariant,
    },
    detailValue: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
    detailRowHighlight: {
      borderTopWidth: 1,
      borderTopColor: theme.colors.outline,
      marginTop: 8,
      paddingTop: 12,
    },
    detailLabelHighlight: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
    detailValueHighlight: {
      fontWeight: '700',
      fontSize: FONT_XL,
    },
    snackbar: {
      borderRadius: BORDER_RADIUS_SM,
      marginBottom: 16,
    },
  });
