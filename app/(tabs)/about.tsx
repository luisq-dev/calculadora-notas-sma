import { View, Image, ScrollView, StyleSheet, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, useTheme, Divider, Button } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  BORDER_RADIUS, SPACING, SPACING_LG, SPACING_XL,
  LOGO_SIZE, scale,
} from '../../constants/layout';
import { neuExtrude } from '../../utils/neumorphism';

const VERSION = '1.3.0';

export default function AboutScreen() {
  const theme = useTheme();
  const isDark = theme.dark;
  const styles = makeStyles(theme, isDark);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.springify()} style={styles.header}>
          <Image
            source={require('../../assets/escudo.png')}
            style={{ width: LOGO_SIZE + 16, height: LOGO_SIZE + 16 }}
            resizeMode="contain"
          />
          <Text variant="headlineMedium" style={styles.appName}>
            SMA 5.0
          </Text>
          <Text variant="bodyLarge" style={styles.version}>
            Versión {VERSION}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <View style={[styles.card, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 6 })]}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Acerca de
            </Text>
            <Text variant="bodyMedium" style={styles.description}>
              SMA 5.0 es una calculadora de notas diseñada para estudiantes
              de la Universidad de Unicartagena. Permite calcular la nota definitiva de una
              asignatura según el sistema de evaluación basado en cortes.
            </Text>
            <Divider style={styles.divider} />
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Sistema de Evaluación
            </Text>
            <View style={styles.weightRow}>
              <WeightBar label="Primer Corte" weight="20%" index={0} isDark={isDark} />
              <WeightBar label="Segundo Corte" weight="20%" index={1} isDark={isDark} />
              <WeightBar label="Tercer Corte" weight="20%" index={2} isDark={isDark} />
              <WeightBar label="Parcial Final" weight="40%" index={3} isLast isDark={isDark} />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).springify()}>
          <View style={[styles.card, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 6 })]}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Tecnologías
            </Text>
            <TechBadge label="React Native" icon="react" theme={theme} />
            <TechBadge label="Expo" icon="rocket-launch" theme={theme} />
            <TechBadge label="TypeScript" icon="language-typescript" theme={theme} />
            <TechBadge label="React Native Paper" icon="material-design" theme={theme} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).springify()}>
          <View style={[styles.card, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 6 })]}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Desarrollado por
            </Text>
            <Text variant="bodyMedium" style={styles.description}>
              Esta aplicación fue desarrollada con fines académicos para ayudar
              a los estudiantes a calcular sus notas de manera rápida y precisa.
            </Text>
            <Divider style={styles.divider} />
            <Text variant="bodySmall" style={styles.copyright}>
              © {new Date().getFullYear()} SMA 5.0. Todos los derechos reservados.
            </Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).springify()}>
          <View style={[styles.card, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 6 })]}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Versión Web
            </Text>
            <Text variant="bodyMedium" style={styles.description}>
              También puedes usar la calculadora desde tu navegador sin instalar nada.
            </Text>
            <View style={[styles.neuButtonWrapper, neuExtrude(isDark, { borderRadius: BORDER_RADIUS, distance: 5, intensity: 0.9 })]}>
              <Button
                mode="contained"
                icon="web"
                onPress={() => Linking.openURL('https://calculadora-notas-lzfquq5ui-luisq-devs-projects.vercel.app/')}
                style={[styles.webButton, { backgroundColor: theme.colors.primary }]}
                contentStyle={styles.webButtonContent}
                textColor="#FFFFFF"
              >
                Abrir en el navegador
              </Button>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

function WeightBar({
  label,
  weight,
  index,
  isLast,
  isDark,
}: {
  label: string;
  weight: string;
  index: number;
  isLast?: boolean;
  isDark: boolean;
}) {
  const theme = useTheme();
  const colors = ['#2563EB', '#6366F1', '#7C3AED', '#2563EB'];
  const bgColors = isDark
    ? ['#2A3A5A', '#353560', '#3D2D60', '#2A3A5A']
    : ['#BFC9E0', '#C7C8E0', '#D0C4E0', '#BFC9E0'];

  return (
    <View style={weightStyles.row}>
      <View style={weightStyles.labelRow}>
        <View
          style={[
            weightStyles.dot,
            { backgroundColor: colors[index] },
          ]}
        />
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {label}
        </Text>
      </View>
      <View style={weightStyles.barContainer}>
        <View
            style={[
              weightStyles.bar,
              {
                width: weight as any,
                backgroundColor: bgColors[index],
              },
            ]}
        />
      </View>
      <Text variant="bodyMedium" style={weightStyles.weightText}>
        {weight}
      </Text>
    </View>
  );
}

const weightStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    width: 150,
    flexShrink: 0,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  barContainer: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  bar: {
    height: 8,
    borderRadius: 4,
  },
  weightText: {
    fontWeight: '600',
    width: 44,
    textAlign: 'right',
    flexShrink: 0,
  },
});

function TechBadge({
  label,
  icon,
  theme,
}: {
  label: string;
  icon: string;
  theme: MD3Theme;
}) {
  return (
    <View style={techStyles(theme).badge}>
      <MaterialCommunityIcons
        name={icon as any}
        size={18}
        color={theme.colors.primary}
      />
      <Text variant="bodyMedium" style={techStyles(theme).label}>
        {label}
      </Text>
    </View>
  );
}

const techStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 6,
    },
    label: {
      color: theme.colors.onSurfaceVariant,
    },
  });

const makeStyles = (theme: MD3Theme, isDark: boolean) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: SPACING_LG,
      paddingBottom: SPACING_XL * 2,
    },
    header: {
      alignItems: 'center',
      marginBottom: SPACING_LG,
      marginTop: SPACING,
    },
    appName: {
      fontWeight: '700',
      letterSpacing: -0.5,
      color: theme.colors.onSurface,
    },
    version: {
      color: theme.colors.onSurfaceVariant,
      marginTop: 4,
    },
    card: {
      borderRadius: BORDER_RADIUS,
      padding: SPACING_LG,
      marginBottom: SPACING,
      backgroundColor: theme.colors.surface,
    },
    sectionTitle: {
      fontWeight: '600',
      color: theme.colors.onSurface,
      marginBottom: SPACING,
    },
    description: {
      color: theme.colors.onSurfaceVariant,
      lineHeight: 22,
    },
    divider: {
      marginVertical: SPACING_LG,
      backgroundColor: theme.colors.outline,
      opacity: 0.5,
    },
    copyright: {
      color: theme.colors.outline,
      textAlign: 'center',
    },
    weightRow: {
      marginTop: 4,
    },
    neuButtonWrapper: {
      marginTop: SPACING,
      backgroundColor: theme.colors.surface,
    },
    webButton: {
      borderRadius: BORDER_RADIUS,
    },
    webButtonContent: {
      paddingVertical: 6,
    },
  });
