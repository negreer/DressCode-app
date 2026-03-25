import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ItemCard } from '@/components/ItemCard';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockItems } from '@/constants/mockData';
import { fonts } from '@/constants/theme';

export default function MyClosetScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const listed = mockItems.filter((_, i) => i % 2 === 0);
  const rows: (typeof mockItems)[] = [];
  for (let i = 0; i < listed.length; i += 2) {
    rows.push(listed.slice(i, i + 2));
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.sub, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          Tap an item to edit or delete.
        </Text>
        {rows.map((pair, row) => (
          <View key={row} style={styles.gridRow}>
            {pair.map((item) => (
              <View key={item.id} style={styles.gridCell}>
                <ItemCard item={item} href={`/edit-item/${item.id}`} />
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  sub: { fontSize: 14, marginBottom: 16, marginTop: 8 },
  gridRow: { flexDirection: 'row', gap: 12 },
  gridCell: { flex: 1 },
});
