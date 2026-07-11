import { ViewStyle, Platform } from 'react-native';

export interface NeuOptions {
  borderRadius?: number;
  distance?: number;
  intensity?: number;
}

const LIGHT_SHADOW_DARK = '#A3B1C6';
const LIGHT_SHADOW_LIGHT = '#FFFFFF';
const DARK_SHADOW_DARK = '#1A1C23';
const DARK_SHADOW_LIGHT = '#3D414B';

function neuColors(isDark: boolean) {
  return isDark
    ? { shadowDark: DARK_SHADOW_DARK, shadowLight: DARK_SHADOW_LIGHT }
    : { shadowDark: LIGHT_SHADOW_DARK, shadowLight: LIGHT_SHADOW_LIGHT };
}

export function neuExtrude(isDark: boolean, options: NeuOptions = {}): ViewStyle {
  const { borderRadius = 16, distance = 6, intensity = 1 } = options;
  const { shadowDark, shadowLight } = neuColors(isDark);
  const d = Math.max(1, distance);
  const adj = Math.max(0, Math.min(1, intensity));

  return {
    borderRadius,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderTopColor: shadowLight,
    borderLeftColor: shadowLight,
    borderBottomWidth: d > 5 ? 2.5 : 1.5,
    borderRightWidth: d > 5 ? 2.5 : 1.5,
    borderBottomColor: shadowDark,
    borderRightColor: shadowDark,
    shadowColor: '#000',
    shadowOffset: { width: d * 0.5, height: d * 0.5 },
    shadowOpacity: 0.12 * adj,
    shadowRadius: d * 1.2,
    elevation: Platform.OS === 'android' ? d * 0.8 : 0,
  };
}

export function neuInset(isDark: boolean, options: NeuOptions = {}): ViewStyle {
  const { borderRadius = 16, distance = 4, intensity = 1 } = options;
  const { shadowDark, shadowLight } = neuColors(isDark);
  const adj = Math.max(0, Math.min(1, intensity));

  return {
    borderRadius,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderTopColor: shadowDark,
    borderLeftColor: shadowDark,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderBottomColor: shadowLight,
    borderRightColor: shadowLight,
    shadowColor: '#000',
    shadowOffset: { width: -distance * 0.4, height: -distance * 0.4 },
    shadowOpacity: 0.08 * adj,
    shadowRadius: distance,
    elevation: 0,
  };
}

export function neuConvex(isDark: boolean, options: NeuOptions = {}): ViewStyle {
  return neuExtrude(isDark, { ...options, distance: (options.distance ?? 5) * 0.5, intensity: (options.intensity ?? 1) * 0.6 });
}
