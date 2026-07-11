import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { LOGO_SIZE } from '../constants/layout';
import { neuExtrude } from '../utils/neumorphism';

interface AppLogoProps {
  size?: number;
}

export function AppLogo({ size = LOGO_SIZE }: AppLogoProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const neuStyle = neuExtrude(isDark, { borderRadius: size / 2, distance: 6 });

  return (
    <View style={[styles.container, neuStyle, { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.colors.surface }]}>
      <Image
        source={require('../assets/Escudo_Unicartagena.png')}
        style={{ width: size * 0.7, height: size * 0.7 }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
