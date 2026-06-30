import { Dimensions } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

export const scale = (size: number) => (W / BASE_WIDTH) * size;
export const verticalScale = (size: number) => (H / BASE_HEIGHT) * size;
export const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export const SCREEN_WIDTH = W;
export const SCREEN_HEIGHT = H;
export const IS_TABLET = W >= 768;
export const IS_SMALL = W < 360;

export const SPACING = moderateScale(16);
export const SPACING_SM = moderateScale(8);
export const SPACING_LG = moderateScale(24);
export const SPACING_XL = moderateScale(32);
export const SPACING_XXL = moderateScale(48);

export const BORDER_RADIUS = moderateScale(16);
export const BORDER_RADIUS_SM = moderateScale(8);
export const BORDER_RADIUS_LG = moderateScale(24);

export const FONT_SM = moderateScale(13);
export const FONT_MD = moderateScale(15);
export const FONT_LG = moderateScale(17);
export const FONT_XL = moderateScale(20);
export const FONT_XXL = moderateScale(24);
export const FONT_HERO = moderateScale(56, 0.3);

export const SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 3,
};

export const LOGO_SIZE = moderateScale(72);
export const LOGO_ICON_SIZE = moderateScale(40);
export const INPUT_HEIGHT = moderateScale(52);
