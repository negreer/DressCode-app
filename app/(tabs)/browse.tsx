import { Ionicons } from '@expo/vector-icons';
import { useLayoutEffect } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { CategoryChips } from '@/components/CategoryChips';
import { ItemCard } from '@/components/ItemCard';
import { SearchBar } from '@/components/SearchBar';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { categories, mockItems } from '@/constants/mockData';
import { fonts } from '@/constants/theme';

export default function BrowseScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Browse',
      headerStyle: { backgroundColor: c.background },
      headerTintColor: c.text,
      headerShadowVisible: false,
      headerRight: () => (
        <Pressable
          onPress={() => Alert.alert('Filters', 'Size, category, color, and sort will open here.')}
          hitSlop={12}
          style={{ marginRight: 8 }}>
          <Ionicons name="options-outline" size={22} color={c.text} />
        </Pressable>
      ),
    });
  }, [navigation, c.background, c.text]);

  const gridPairs: (typeof mockItems)[] = [];
  for (let i = 0; i < mockItems.length; i += 2) {
    gridPairs.push(mockItems.slice(i, i + 2));
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <SearchBar placeholder="Search pieces, colors, sizes…" />
        <Text style={[styles.hint, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>
          Recent searches will show up here.
        </Text>
        <Text style={[styles.subheading, { color: c.text, fontFamily: fonts.displaySemibold }]}>Categories</Text>
        <CategoryChips labels={categories} />
        <Text style={[styles.subheading, { color: c.text, fontFamily: fonts.displaySemibold, marginTop: 20 }]}>
          Everything
        </Text>
        {gridPairs.map((pair, row) => (
          <View key={row} style={styles.gridRow}>
            {pair.map((item) => (
              <View key={item.id} style={styles.gridCell}>
                <ItemCard item={item} />
              </View>
            ))}
          </View>
        ))}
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
    paddingBottom: 24,
  },
  hint: {
    fontSize: 13,
    marginTop: 10,
    marginBottom: 8,
  },
  subheading: {
    fontSize: 18,
    marginBottom: 12,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCell: {
    flex: 1,
  },
});
