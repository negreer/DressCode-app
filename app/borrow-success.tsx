import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/theme';

export default function BorrowSuccessScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <View style={styles.pad}>
        <Text style={[styles.title, { color: c.text, fontFamily: fonts.displaySemibold }]}>You’re in the queue</Text>
        <Text style={[styles.body, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          They’ll get a ping. If they say yes, we’ll open a chat so you can plan pickup without the awkward IG DM
          chain.
        </Text>
        <PrimaryButton label="Back home" onPress={() => router.replace('/')} />
        <PrimaryButton
          label="Open chats"
          variant="accent"
          onPress={() => router.replace('/messages')}
          style={styles.second}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { flex: 1, paddingHorizontal: 24, paddingTop: 32 },
  title: { fontSize: 28, marginBottom: 16 },
  body: { fontSize: 16, lineHeight: 24, marginBottom: 32 },
  second: { marginTop: 12 },
});
