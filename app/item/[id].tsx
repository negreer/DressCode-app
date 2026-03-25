import { Stack, useLocalSearchParams, router } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockItems } from '@/constants/mockData';
import { fonts } from '@/constants/theme';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const item = mockItems.find((x) => x.id === id) ?? mockItems[0];
  const slideW = Dimensions.get('window').width;

  return (
    <>
      <Stack.Screen options={{ title: item.title }} />
      <ScrollView style={[styles.screen, { backgroundColor: c.background }]} contentContainerStyle={styles.scroll}>
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={styles.carousel}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.slide,
                {
                  width: slideW,
                  backgroundColor: i === 1 ? c.backgroundSecondary : item.imageColor,
                },
              ]}
            />
          ))}
        </ScrollView>
        <View style={styles.pad}>
          <Text style={[styles.title, { color: c.text, fontFamily: fonts.displaySemibold }]}>{item.title}</Text>
          <Text style={[styles.line, { color: c.textSecondary, fontFamily: fonts.sans }]}>
            Size {item.size} · {item.condition}
          </Text>
          <Text style={[styles.price, { color: c.tint, fontFamily: fonts.sansMedium }]}>{item.priceLabel}</Text>
          <Text style={[styles.body, { color: c.text, fontFamily: fonts.sans }]}>{item.description}</Text>
          <Text style={[styles.section, { color: c.textSecondary, fontFamily: fonts.sansMedium }]}>Listed by</Text>
          <View style={styles.owner}>
            <View style={[styles.ownerPhoto, { backgroundColor: c.border }]} />
            <View>
              <Text style={[styles.ownerName, { color: c.text, fontFamily: fonts.sansMedium }]}>{item.ownerName}</Text>
              <Text style={[styles.ownerHint, { color: c.textSecondary, fontFamily: fonts.sans }]}>On campus · quick replies</Text>
            </View>
          </View>
          <PrimaryButton label="Ask to borrow" onPress={() => router.push(`/borrow/${item.id}`)} style={styles.borrow} />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { paddingBottom: 40 },
  carousel: { maxHeight: 420 },
  slide: { height: 420 },
  pad: { paddingHorizontal: 20, paddingTop: 24 },
  title: { fontSize: 26 },
  line: { fontSize: 15, marginTop: 8 },
  price: { fontSize: 17, marginTop: 12 },
  body: { fontSize: 16, lineHeight: 24, marginTop: 20 },
  section: { fontSize: 14, marginTop: 26 },
  owner: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 12 },
  ownerPhoto: { width: 48, height: 48, borderRadius: 24 },
  ownerName: { fontSize: 16 },
  ownerHint: { fontSize: 13, marginTop: 2 },
  borrow: { marginTop: 28 },
});
