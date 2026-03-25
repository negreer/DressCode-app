import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';

import { ItemCard } from '@/components/ItemCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockItems } from '@/constants/mockData';
import { brand, fonts } from '@/constants/theme';

export default function ProfileScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [tab, setTab] = useState<'closet' | 'borrowed'>('closet');
  const listed = mockItems.filter((_, i) => i % 2 === 0);
  const borrowed = mockItems.filter((_, i) => i % 2 === 1);
  const gridPairs = (items: typeof mockItems) => {
    const rows: (typeof mockItems)[] = [];
    for (let i = 0; i < items.length; i += 2) {
      rows.push(items.slice(i, i + 2));
    }
    return rows;
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.avatar, { backgroundColor: brand.border }]} />
        <Text style={[styles.name, { color: c.text, fontFamily: fonts.displaySemibold }]}>Your name</Text>
        <Text style={[styles.bio, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          Junior · love swapping event looks. DM me about pickup on campus!
        </Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={[styles.statNum, { color: c.text, fontFamily: fonts.displaySemibold }]}>12</Text>
            <Text style={[styles.statLabel, { color: c.textSecondary, fontFamily: fonts.sans }]}>Listed</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statNum, { color: c.text, fontFamily: fonts.displaySemibold }]}>5</Text>
            <Text style={[styles.statLabel, { color: c.textSecondary, fontFamily: fonts.sans }]}>Borrowed</Text>
          </View>
        </View>
        <View style={[styles.tabBar, { borderBottomColor: c.border }]}>
          <Pressable onPress={() => setTab('closet')} style={styles.tabHit}>
            <Text
              style={[
                styles.tabText,
                {
                  color: tab === 'closet' ? c.tint : c.textSecondary,
                  fontFamily: tab === 'closet' ? fonts.sansMedium : fonts.sans,
                },
              ]}>
              Closet
            </Text>
            {tab === 'closet' ? <View style={[styles.tabLine, { backgroundColor: c.tint }]} /> : null}
          </Pressable>
          <Pressable onPress={() => setTab('borrowed')} style={styles.tabHit}>
            <Text
              style={[
                styles.tabText,
                {
                  color: tab === 'borrowed' ? c.tint : c.textSecondary,
                  fontFamily: tab === 'borrowed' ? fonts.sansMedium : fonts.sans,
                },
              ]}>
              Borrowed
            </Text>
            {tab === 'borrowed' ? <View style={[styles.tabLine, { backgroundColor: c.tint }]} /> : null}
          </Pressable>
        </View>
        {tab === 'closet' ? (
          <>
            {gridPairs(listed).map((pair, row) => (
              <View key={row} style={styles.gridRow}>
                {pair.map((item) => (
                  <View key={item.id} style={styles.gridCell}>
                    <ItemCard item={item} />
                  </View>
                ))}
              </View>
            ))}
            <Link href="/my-closet" asChild>
              <Pressable style={styles.link}>
                <Text style={[styles.linkText, { color: c.copper, fontFamily: fonts.sansMedium }]}>My closet</Text>
              </Pressable>
            </Link>
          </>
        ) : (
          <View style={styles.borrowedList}>
            {borrowed.map((item) => (
              <Text key={item.id} style={[styles.borrowedLine, { color: c.text, fontFamily: fonts.sans }]}>
                {item.title} · {item.priceLabel}
              </Text>
            ))}
          </View>
        )}
        <PrimaryButton label="Edit profile" onPress={() => router.push('/edit-profile')} style={styles.btn} />
        <Pressable onPress={() => router.push('/settings')} style={styles.settingsTap}>
          <Text style={[styles.settingsText, { color: c.textSecondary, fontFamily: fonts.sans }]}>Settings</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  avatar: { width: 88, height: 88, borderRadius: 44, alignSelf: 'center', marginTop: 12 },
  name: { fontSize: 24, textAlign: 'center', marginTop: 16 },
  bio: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginTop: 10, paddingHorizontal: 12 },
  stats: { flexDirection: 'row', justifyContent: 'center', gap: 48, marginTop: 24 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 22 },
  statLabel: { fontSize: 13, marginTop: 4 },
  tabBar: { flexDirection: 'row', marginTop: 28, borderBottomWidth: StyleSheet.hairlineWidth },
  tabHit: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabText: { fontSize: 15 },
  tabLine: { height: 2, width: '40%', marginTop: 10, borderRadius: 1 },
  gridRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  gridCell: { flex: 1 },
  link: { marginTop: 16, alignItems: 'center' },
  linkText: { fontSize: 15 },
  borrowedList: { marginTop: 16, gap: 12 },
  borrowedLine: { fontSize: 15 },
  btn: { marginTop: 28 },
  settingsTap: { marginTop: 16, alignItems: 'center', paddingVertical: 8 },
  settingsText: { fontSize: 15 },
});
