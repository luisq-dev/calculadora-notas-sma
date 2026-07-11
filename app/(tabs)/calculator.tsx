import { useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, useTheme, Snackbar } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { InputField } from '../../components/InputField';
import { ResultCard } from '../../components/ResultCard';
import { calculatorSchema, type CalculatorFormData, parseFormNumber } from '../../utils/validation';
import { calculateFinalNote } from '../../utils/calculations';
import { addHistoryEntry } from '../../utils/storage';
import { shareText } from '../../utils/share';
import { SPACING, SPACING_LG, SPACING_XL, BORDER_RADIUS_SM, FONT_MD } from '../../constants/layout';
import { neuExtrude } from '../../utils/neumorphism';

export default function CalculatorScreen() {
  const theme = useTheme();
  const isDark = theme.dark;
  const styles = makeStyles(theme, isDark);

  const [result, setResult] = useState<{
    finalNote: number;
    details: { corte1Aport: number; corte2Aport: number; corte3Aport: number; cortesSum: number; parcialAport: number };
  } | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CalculatorFormData>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: { asignatura: '', corte1: '', corte2: '', corte3: '', parcial: '' },
  });

  const asignatura = watch('asignatura');

  const onSubmit = useCallback(
    async (data: CalculatorFormData) => {
      Keyboard.dismiss();
      const c1 = parseFormNumber(data.corte1);
      const c2 = parseFormNumber(data.corte2);
      const c3 = parseFormNumber(data.corte3);
      const p = parseFormNumber(data.parcial);

      const { finalNote, details } = calculateFinalNote(c1, c2, c3, p);
      setResult({ finalNote, details });

      const entry = {
        id: Date.now().toString(),
        type: 'calculator' as const,
        date: new Date().toISOString(),
        timestamp: Date.now(),
        inputs: { corte1: c1, corte2: c2, corte3: c3, parcial: p },
        result: `${finalNote.toFixed(2)}`,
        asignatura: data.asignatura?.trim() || undefined,
        finalNote,
        details,
      };
      await addHistoryEntry(entry);
    },
    []
  );

  const onError = useCallback(() => {
    setSnackbarMessage('Por favor, completa todos los campos correctamente.');
    setSnackbarVisible(true);
  }, []);

  const handleClear = useCallback(() => {
    reset({ asignatura: '', corte1: '', corte2: '', corte3: '', parcial: '' });
    setResult(null);
    Keyboard.dismiss();
  }, [reset]);

  const handleShare = useCallback(async () => {
    if (!result) return;
    const lines = [
      `📊 Nota SMA 5.0`,
    ];
    if (asignatura?.trim()) {
      lines.push(`Asignatura: ${asignatura.trim()}`);
    }
    lines.push(
      ``,
      `Aporte Primer Corte: ${result.details.corte1Aport.toFixed(2)}`,
      `Aporte Segundo Corte: ${result.details.corte2Aport.toFixed(2)}`,
      `Aporte Tercer Corte: ${result.details.corte3Aport.toFixed(2)}`,
      `Suma cortes: ${result.details.cortesSum.toFixed(2)}`,
      `Aporte Parcial: ${result.details.parcialAport.toFixed(2)}`,
      ``,
      `🎯 Nota Final: ${result.finalNote.toFixed(2)}`,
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
            name="parcial"
            label="Parcial Final"
            subtitle="40%"
            control={control}
            error={errors.parcial}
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
              icon="calculator"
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

        {result && (
          <ResultCard
            finalNote={result.finalNote}
            details={result.details}
            onShare={handleShare}
          />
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
    snackbar: {
      borderRadius: BORDER_RADIUS_SM,
      marginBottom: 16,
    },
  });
