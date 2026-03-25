import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, type Href } from 'expo-router';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts, radii } from '@/constants/theme';
import type { Item } from '@/constants/mockData';

type Props = { item: Item; href?: string };

export function ItemCard({ item, href }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const to = href ?? `/item/${item.id}`;

  return (
    <Link href={to as Href} asChild>
      <Pressable style={({ pressed }) => [styles.wrap, pressed && { opacity: 0.92 }]}>
        <View style={[styles.image, { backgroundColor: item.imageColor, borderRadius: radii.card }]} />
        <Text style={[styles.title, { color: c.text, fontFamily: fonts.sansMedium }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.meta, { color: c.textSecondary, fontFamily: fonts.sans }]}>{item.size}</Text>
        <Text style={[styles.price, { color: c.tint, fontFamily: fonts.sansMedium }]}>{item.priceLabel}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 16,
  },
  image: {
    width: '100%',
    aspectRatio: 3 / 4,
    marginBottom: 8,
  },
  title: {
    fontSize: 15,
    marginTop: 2,
  },
  meta: {
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    fontSize: 13,
    marginTop: 4,
  },
});
