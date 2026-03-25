import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryChips } from '@/components/CategoryChips';
import { ItemCard } from '@/components/ItemCard';
import { SearchBar } from '@/components/SearchBar';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { categories, mockItems } from '@/constants/mockData';
import { fonts } from '@/constants/theme';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const featured = mockItems.slice(0, 4);
  const gridPairs: (typeof mockItems)[] = [];
  for (let i = 0; i < mockItems.length; i += 2) {
    gridPairs.push(mockItems.slice(i, i + 2));
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.logo, { color: c.tint, fontFamily: fonts.display }]}>Dresscode</Text>
        <SearchBar onPress={() => router.push('/browse')} />
        <Text style={[styles.sectionTitle, { color: c.text, fontFamily: fonts.displaySemibold }]}>Trending</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {featured.map((item) => (
            <View key={item.id} style={styles.featuredCard}>
              <ItemCard item={item} />
            </View>
          ))}
        </ScrollView>
        <Text style={[styles.sectionTitle, { color: c.text, fontFamily: fonts.displaySemibold, marginTop: 8 }]}>
          Shop by vibe
        </Text>
        <CategoryChips labels={categories} />
        <Text style={[styles.sectionTitle, { color: c.text, fontFamily: fonts.displaySemibold }]}>Fresh drops</Text>
        {gridPairs.map((pair, row) => (
          <View key={row} style={styles.gridRow}>
            {pair.map((item) => (
              <View key={item.id} style={styles.gridCell}>
                <ItemCard item={item} />
              </View>
            ))}
          </View>
        ))}
        <Text style={[styles.sectionTitle, { color: c.text, fontFamily: fonts.displaySemibold }]}>For you</Text>
        <Text style={[styles.caption, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>
          We’ll suggest stuff here once you’ve saved a few things you like.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  logo: {
    fontSize: 32,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: 22,
    marginBottom: 12,
  },
  featuredRow: {
    gap: 12,
    paddingRight: 8,
  },
  featuredCard: {
    width: 160,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCell: {
    flex: 1,
  },
  caption: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 4,
  },
});
