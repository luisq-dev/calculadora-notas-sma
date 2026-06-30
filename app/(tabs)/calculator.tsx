import { useState, useCallback, useEffect } from 'react';
import { View, ScrollView, Share, StyleSheet, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, useTheme, Snackbar } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { InputField } from '../../components/InputField';
import { ResultCard } from '../../components/ResultCard';
import { calculatorSchema, type CalculatorFormData, parseFormNumber } from '../../utils/validation';
import { calculateFinalNote } from '../../utils/calculations';
import { addHistoryEntry, saveLastCalculation, clearLastCalculation, getLastCalculation } from '../../utils/storage';
import { SPACING, SPACING_LG, SPACING_XL, BORDER_RADIUS_SM, FONT_MD } from '../../constants/layout';

export default function CalculatorScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);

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
    formState: { errors },
  } = useForm<CalculatorFormData>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: { corte1: '', corte2: '', corte3: '', parcial: '' },
  });

  useEffect(() => {
    getLastCalculation().then((entry) => {
      if (entry && entry.type === 'calculator' && entry.details && entry.finalNote !== undefined) {
        setResult({ finalNote: entry.finalNote, details: entry.details });
      }
    });
  }, []);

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
        finalNote,
        details,
      };
      await addHistoryEntry(entry);
      await saveLastCalculation(entry);
    },
    []
  );

  const onError = useCallback(() => {
    setSnackbarMessage('Por favor, completa todos los campos correctamente.');
    setSnackbarVisible(true);
  }, []);

  const handleClear = useCallback(() => {
    reset({ corte1: '', corte2: '', corte3: '', parcial: '' });
    setResult(null);
    clearLastCalculation();
    Keyboard.dismiss();
  }, [reset]);

  const handleShare = useCallback(async () => {
    if (!result) return;
    const text = [
      `📊 Nota SMA 5.0`,
      ``,
      `Aporte Primer Corte: ${result.details.corte1Aport.toFixed(2)}`,
      `Aporte Segundo Corte: ${result.details.corte2Aport.toFixed(2)}`,
      `Aporte Tercer Corte: ${result.details.corte3Aport.toFixed(2)}`,
      `Suma cortes: ${result.details.cortesSum.toFixed(2)}`,
      `Aporte Parcial: ${result.details.parcialAport.toFixed(2)}`,
      ``,
      `🎯 Nota Final: ${result.finalNote.toFixed(2)}`,
    ].join('\n');

    try {
      await Share.share({ message: text, title: 'SMA 5.0' });
    } catch {
      setSnackbarMessage('Error al compartir.');
      setSnackbarVisible(true);
    }
  }, [result]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form}>
            <InputField
              name="corte1"
              label="Primer Corte"
              subtitle="20%"
              control={control}
              error={errors.corte1}
              index={0}
            />
            <InputField
              name="corte2"
              label="Segundo Corte"
              subtitle="20%"
              control={control}
              error={errors.corte2}
              index={1}
            />
            <InputField
              name="corte3"
              label="Tercer Corte"
              subtitle="20%"
              control={control}
              error={errors.corte3}
              index={2}
            />
            <InputField
              name="parcial"
              label="Parcial Final"
              subtitle="40%"
              control={control}
              error={errors.parcial}
              index={3}
            />
          </View>

          <View style={styles.buttons}>
            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit, onError)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
              icon="calculator"
            >
              Calcular
            </Button>
            <Button
              mode="outlined"
              onPress={handleClear}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
              icon="close-circle-outline"
            >
              Limpiar
            </Button>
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
    </TouchableWithoutFeedback>
  );
}

const makeStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: SPACING_LG,
      paddingBottom: SPACING_XL * 2,
    },
    form: {
      marginBottom: SPACING,
    },
    buttons: {
      flexDirection: 'row',
      gap: 12,
    },
    button: {
      flex: 1,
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
