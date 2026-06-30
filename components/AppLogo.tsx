import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { LOGO_SIZE } from '../constants/layout';

interface AppLogoProps {
  size?: number;
}

export function AppLogo({ size = LOGO_SIZE }: AppLogoProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.colors.primaryContainer }]}>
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
