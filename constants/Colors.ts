import { brand } from '@/constants/theme';

const light = {
  text: brand.ink,
  textSecondary: brand.inkMuted,
  textInverse: brand.white,
  background: brand.cream,
  backgroundSecondary: brand.white,
  tint: brand.primary,
  tabIconDefault: brand.inkMuted,
  tabIconSelected: brand.primary,
  border: brand.border,
  borderDark: brand.primaryDark,
  accent: brand.accent,
  copper: brand.accent,
  accentText: brand.white,
};

const dark = {
  text: brand.nightInk,
  textSecondary: '#C4C0D4',
  textInverse: brand.ink,
  background: brand.night,
  backgroundSecondary: brand.nightElevated,
  tint: '#C9D2FF',
  tabIconDefault: '#9E99B8',
  tabIconSelected: '#C9D2FF',
  border: brand.nightElevated,
  borderDark: '#6B6888',
  accent: brand.accent,
  copper: brand.accent,
  accentText: brand.white,
};

export default {
  light,
  dark,
};
