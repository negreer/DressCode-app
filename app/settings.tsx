import { router } from 'expo-router';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/theme';

export default function SettingsScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [notifications, setNotifications] = useState(true);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <Pressable style={[styles.row, { borderBottomColor: c.border }]} onPress={() => router.push('/edit-profile')}>
        <Text style={[styles.rowLabel, { color: c.text, fontFamily: fonts.sans }]}>Edit profile</Text>
        <Text style={{ color: c.textSecondary }}>›</Text>
      </Pressable>
      <View style={[styles.row, { borderBottomColor: c.border }]}>
        <Text style={[styles.rowLabel, { color: c.text, fontFamily: fonts.sans }]}>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: c.copper }} />
      </View>
      <Pressable style={styles.row} onPress={() => router.replace('/welcome')}>
        <Text style={[styles.rowLabel, { color: c.text, fontFamily: fonts.sans }]}>Log out</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: { fontSize: 17 },
});
