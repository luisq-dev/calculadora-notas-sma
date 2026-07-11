import { View, StyleSheet } from 'react-native';
import { TextInput, Text, useTheme } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { Controller, type FieldError } from 'react-hook-form';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BORDER_RADIUS, BORDER_RADIUS_SM, SPACING, SPACING_SM, FONT_XL } from '../constants/layout';
import { neuInset } from '../utils/neumorphism';

interface InputFieldProps {
  name: string;
  label: string;
  subtitle?: string;
  control: any;
  error?: FieldError;
  index?: number;
  keyboardType?: 'decimal-pad' | 'default';
  placeholder?: string;
}

export function InputField({ name, label, subtitle, control, error, index = 0, keyboardType = 'decimal-pad', placeholder = '0.0' }: InputFieldProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const styles = makeStyles(theme, isDark);

  return (
    <Animated.View entering={FadeInDown.delay(index * 80).springify()} style={styles.container}>
      <View style={styles.labelRow}>
        <Text variant="titleMedium" style={styles.label}>
          {label}
        </Text>
        {subtitle && (
          <Text variant="labelMedium" style={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </View>
      <View style={[styles.inputWrapper, neuInset(isDark, { borderRadius: BORDER_RADIUS_SM, distance: 4 })]}>
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              mode="outlined"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              keyboardType={keyboardType}
              placeholder={placeholder}
              placeholderTextColor={theme.colors.outline}
              error={!!error}
              outlineStyle={styles.inputOutline}
              contentStyle={styles.inputContent}
              style={styles.input}
              theme={{
                roundness: BORDER_RADIUS_SM,
              }}
            />
          )}
        />
      </View>
      {error && (
        <Text variant="bodySmall" style={styles.error}>
          {error.message}
        </Text>
      )}
    </Animated.View>
  );
}

const makeStyles = (theme: MD3Theme, isDark: boolean) =>
  StyleSheet.create({
    container: {
      marginBottom: SPACING,
    },
    labelRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING_SM,
    },
    label: {
      fontWeight: '600',
      color: theme.colors.onSurface,
    },
    subtitle: {
      color: theme.colors.primary,
      fontWeight: '600',
    },
    inputWrapper: {
      backgroundColor: theme.colors.surface,
    },
    input: {
      backgroundColor: 'transparent',
      fontSize: FONT_XL,
    },
    inputOutline: {
      borderWidth: 0,
    },
    inputContent: {
      paddingVertical: 8,
    },
    error: {
      color: theme.colors.error,
      marginTop: 4,
      marginLeft: 4,
    },
  });
