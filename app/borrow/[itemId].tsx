import { useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockItems } from '@/constants/mockData';
import { fonts, radii } from '@/constants/theme';

export default function BorrowRequestScreen() {
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const item = mockItems.find((x) => x.id === itemId) ?? mockItems[0];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <View style={styles.pad}>
        <Text style={[styles.itemName, { color: c.text, fontFamily: fonts.displaySemibold }]}>{item.title}</Text>
        <Text style={[styles.owner, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          From {item.ownerName}
        </Text>
          <Text style={[styles.label, { color: c.textSecondary, fontFamily: fonts.sansMedium }]}>When do you need it?</Text>
        <View style={[styles.dateRow, { borderColor: c.border, borderRadius: radii.input }]}>
          <View style={styles.dateCol}>
            <Text style={[styles.dateLabel, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>Start</Text>
            <Text style={[styles.dateValue, { color: c.text, fontFamily: fonts.sans }]}>Wed, Mar 26</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: c.border }]} />
          <View style={styles.dateCol}>
            <Text style={[styles.dateLabel, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>End</Text>
            <Text style={[styles.dateValue, { color: c.text, fontFamily: fonts.sans }]}>Sat, Mar 29</Text>
          </View>
        </View>
        <Text style={[styles.note, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          (Real date picker + lender approve/deny hooks up later — for now this is a vibe check.)
        </Text>
        <PrimaryButton label="Send request" onPress={() => router.replace('/borrow-success')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  itemName: { fontSize: 24 },
  owner: { fontSize: 15, marginTop: 8 },
  label: { fontSize: 14, marginTop: 28, marginBottom: 10 },
  dateRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  dateCol: { flex: 1 },
  dateLabel: { fontSize: 12, marginBottom: 6 },
  dateValue: { fontSize: 16 },
  divider: { width: 1, marginHorizontal: 8 },
  note: { fontSize: 14, lineHeight: 20, marginTop: 20, marginBottom: 28 },
});
