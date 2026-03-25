import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts, radii } from '@/constants/theme';

type Props = {
  onPress?: () => void;
  placeholder?: string;
};

export function SearchBar({ onPress, placeholder = 'Search outfits, colors, sizes…' }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.bar,
        {
          backgroundColor: c.backgroundSecondary,
          borderColor: c.border,
          borderRadius: radii.input,
        },
        pressed && { opacity: 0.88 },
      ]}>
      <Ionicons name="search-outline" size={18} color={c.textSecondary} style={styles.icon} />
      <Text style={[styles.placeholder, { color: c.textSecondary, fontFamily: fonts.sans }]}>{placeholder}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  icon: {
    marginRight: 10,
  },
  placeholder: {
    fontSize: 15,
    flex: 1,
  },
});
