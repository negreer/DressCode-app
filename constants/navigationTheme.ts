import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { brand } from '@/constants/theme';

export const DressCodeLightTheme: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: brand.primary,
    background: brand.cream,
    card: brand.white,
    text: brand.ink,
    border: brand.border,
    notification: brand.accent,
  },
};

export const DressCodeDarkTheme: Theme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: '#C9D2FF',
    background: brand.night,
    card: brand.nightElevated,
    text: brand.nightInk,
    border: brand.nightElevated,
    notification: brand.accent,
  },
};
