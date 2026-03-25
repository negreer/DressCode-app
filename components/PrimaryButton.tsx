import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

import { brand, fonts, radii } from '@/constants/theme';

type Variant = 'primary' | 'accent';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  style?: ViewStyle;
};

export function PrimaryButton({ label, onPress, variant = 'primary', style }: Props) {
  const bg = variant === 'accent' ? brand.accent : brand.primary;
  const fg = brand.white;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderRadius: radii.button, opacity: pressed ? 0.9 : 1 },
        style,
      ]}>
      <Text style={[styles.label, { color: fg, fontFamily: fonts.sansMedium }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 15,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
  },
});
