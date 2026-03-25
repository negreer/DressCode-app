import { Stack, useLocalSearchParams, Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockConversations, mockItems } from '@/constants/mockData';
import { brand, fonts } from '@/constants/theme';

type Msg = { id: string; text: string; mine: boolean; time: string };

const seedMessages: Msg[] = [
  { id: '1', text: "Yay — you're approved! Let's sort pickup in here.", mine: false, time: '10:02 AM' },
  { id: '2', text: 'Thank you! Are you free Saturday morning?', mine: true, time: '10:15 AM' },
  { id: '3', text: 'I can meet Saturday morning — does 10 work?', mine: false, time: '2:14 PM' },
];

export default function ChatScreen() {
  const { conversationId } = useLocalSearchParams<{ conversationId: string }>();
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const conv = mockConversations.find((x) => x.id === conversationId) ?? mockConversations[0];
  const item = mockItems[0];
  const [draft, setDraft] = useState('');
  const [list, setList] = useState(seedMessages);

  function send() {
    const t = draft.trim();
    if (!t) return;
    setList((m) => [...m, { id: String(Date.now()), text: t, mine: true, time: 'Now' }]);
    setDraft('');
  }

  return (
    <>
      <Stack.Screen options={{ title: conv.name }} />
      <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
        <View style={[styles.meta, { borderBottomColor: c.border }]}>
          <Link href={`/item/${item.id}`} asChild>
            <Pressable>
              <Text style={[styles.metaLink, { color: c.copper, fontFamily: fonts.sansMedium }]}>
                View item · {item.title}
              </Text>
            </Pressable>
          </Link>
              <Text style={[styles.metaLink, { color: c.textSecondary, fontFamily: fonts.sans, marginTop: 6 }]}>
            Borrow deets
          </Text>
        </View>
        <FlatList
          data={list}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.thread}
          renderItem={({ item: m }) => (
            <View style={[styles.bubbleWrap, m.mine && styles.bubbleWrapMine]}>
              <View
                style={[
                  styles.bubble,
                  m.mine
                    ? { backgroundColor: brand.primary, alignSelf: 'flex-end' }
                    : { backgroundColor: c.backgroundSecondary, alignSelf: 'flex-start' },
                ]}>
                <Text style={[styles.bubbleText, { color: m.mine ? brand.white : c.text, fontFamily: fonts.sans }]}>
                  {m.text}
                </Text>
              </View>
              <Text style={[styles.time, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>{m.time}</Text>
            </View>
          )}
        />
        <View style={[styles.inputRow, { borderTopColor: c.border, backgroundColor: c.backgroundSecondary }]}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message"
            placeholderTextColor={c.tabIconDefault}
            style={[styles.input, { color: c.text, fontFamily: fonts.sans }]}
            multiline
          />
          <Pressable onPress={send} style={[styles.send, { backgroundColor: brand.primary }]}>
            <Text style={[styles.sendLabel, { fontFamily: fonts.sansMedium }]}>Send</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  meta: { paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  metaLink: { fontSize: 14 },
  thread: { padding: 16, paddingBottom: 24, gap: 12 },
  bubbleWrap: { maxWidth: '100%' },
  bubbleWrapMine: { alignItems: 'flex-end' },
  bubble: { maxWidth: '85%', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18 },
  bubbleText: { fontSize: 16, lineHeight: 22 },
  time: { fontSize: 11, marginTop: 4, marginHorizontal: 4 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  input: { flex: 1, maxHeight: 100, fontSize: 16, paddingVertical: 10, paddingHorizontal: 12 },
  send: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 18 },
  sendLabel: { color: '#FFFFFF', fontSize: 14 },
});
