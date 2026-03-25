import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockConversations } from '@/constants/mockData';
import { fonts } from '@/constants/theme';

export default function MessagesScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['top']}>
      <Text style={[styles.title, { color: c.text, fontFamily: fonts.displaySemibold }]}>Chats</Text>
      <FlatList
        data={mockConversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Link href={`/chat/${item.id}`} asChild>
            <Pressable
              style={({ pressed }) => [
                styles.row,
                { borderBottomColor: c.border, backgroundColor: pressed ? c.backgroundSecondary : 'transparent' },
              ]}>
              <View style={[styles.avatar, { backgroundColor: '#C5CBF0' }]} />
              <View style={styles.body}>
                <View style={styles.rowTop}>
                  <Text style={[styles.name, { color: c.text, fontFamily: fonts.sansMedium }]}>{item.name}</Text>
                  <Text style={[styles.time, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>{item.time}</Text>
                </View>
                <Text style={[styles.itemRef, { color: c.copper, fontFamily: fonts.sans }]} numberOfLines={1}>
                  {item.itemTitle}
                </Text>
                <Text style={[styles.preview, { color: c.textSecondary, fontFamily: fonts.sans }]} numberOfLines={2}>
                  {item.preview}
                </Text>
              </View>
            </Pressable>
          </Link>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontSize: 28, paddingHorizontal: 20, marginBottom: 8, marginTop: 8 },
  list: { paddingBottom: 24 },
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 14,
  },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  body: { flex: 1 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  name: { fontSize: 16 },
  time: { fontSize: 12 },
  itemRef: { fontSize: 12, marginTop: 4 },
  preview: { fontSize: 14, marginTop: 6, lineHeight: 20 },
});
