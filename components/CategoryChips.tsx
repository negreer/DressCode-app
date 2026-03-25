import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { brand, fonts, radii } from '@/constants/theme';

type Props = {
  labels: readonly string[];
  selected?: string;
  onSelect?: (label: string) => void;
};

export function CategoryChips({ labels, selected, onSelect }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {labels.map((label) => {
        const active = selected === label;
        return (
          <Pressable
            key={label}
            onPress={() => onSelect?.(label)}
            style={[
              styles.chip,
              {
                backgroundColor: active ? brand.primary : c.backgroundSecondary,
                borderColor: active ? brand.primary : c.border,
                borderRadius: radii.chip,
              },
            ]}>
            <Text
              style={[
                styles.label,
                {
                  color: active ? brand.white : c.text,
                  fontFamily: fonts.sansMedium,
                },
              ]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderWidth: 1,
  },
  label: {
    fontSize: 14,
  },
});
